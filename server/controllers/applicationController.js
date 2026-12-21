import Application, {
  APPLICATION_STATUSES,
} from '../models/Application.js';

const writableFields = [
  'companyName',
  'jobRole',
  'location',
  'jobType',
  'status',
  'applicationDate',
  'interviewDate',
  'jobUrl',
  'notes',
];

function pickApplicationFields(body) {
  return Object.fromEntries(
    writableFields
      .filter((field) => Object.hasOwn(body ?? {}, field))
      .map((field) => [field, body[field]]),
  );
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function asPlain(application) {
  return application?.toObject ? application.toObject() : application;
}

export function createApplicationController(model = Application) {
  return {
    async list(request, response, next) {
      try {
        const filter = {};
        const status = request.query.status;
        const search = request.query.search;
        const sortBy = request.query.sortBy ?? 'applicationDate';
        const sortOrder = request.query.sortOrder ?? 'desc';
        const allowedSortFields = new Set([
          'applicationDate',
          'createdAt',
          'companyName',
          'jobRole',
        ]);

        if (status && status !== 'all') {
          if (!APPLICATION_STATUSES.includes(status)) {
            return response.status(400).json({
              success: false,
              error: { message: 'Unsupported application status filter.', details: [] },
            });
          }
          filter.status = status;
        }

        if (search) {
          const safeSearch = escapeRegex(String(search).slice(0, 100));
          filter.$or = [
            { companyName: { $regex: safeSearch, $options: 'i' } },
            { jobRole: { $regex: safeSearch, $options: 'i' } },
          ];
        }

        if (!allowedSortFields.has(sortBy) || !['asc', 'desc'].includes(sortOrder)) {
          return response.status(400).json({
            success: false,
            error: { message: 'Unsupported sorting option.', details: [] },
          });
        }

        const applications = await model
          .find(filter)
          .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
          .lean();
        return response.json({ success: true, data: applications });
      } catch (error) {
        return next(error);
      }
    },

    async stats(_request, response, next) {
      try {
        const statusCounts = await Promise.all(
          APPLICATION_STATUSES.map(async (status) => [
            status,
            await model.countDocuments({ status }),
          ]),
        );
        const upcomingInterviews = await model
          .find({
            interviewDate: { $gte: new Date() },
            status: { $in: ['Assessment', 'Interview'] },
          })
          .sort({ interviewDate: 1 })
          .limit(5)
          .lean();
        const counts = Object.fromEntries(statusCounts);
        const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

        return response.json({
          success: true,
          data: { total, statusCounts: counts, upcomingInterviews },
        });
      } catch (error) {
        return next(error);
      }
    },

    async getOne(request, response, next) {
      try {
        const application = await model.findById(request.params.id).lean();
        if (!application) {
          return response.status(404).json({
            success: false,
            error: { message: 'Application not found.', details: [] },
          });
        }
        return response.json({ success: true, data: application });
      } catch (error) {
        return next(error);
      }
    },

    async create(request, response, next) {
      try {
        const application = await model.create(pickApplicationFields(request.body));
        return response.status(201).json({ success: true, data: asPlain(application) });
      } catch (error) {
        return next(error);
      }
    },

    async update(request, response, next) {
      try {
        const application = await model
          .findByIdAndUpdate(
            request.params.id,
            pickApplicationFields(request.body),
            { new: true, runValidators: true },
          )
          .lean();
        if (!application) {
          return response.status(404).json({
            success: false,
            error: { message: 'Application not found.', details: [] },
          });
        }
        return response.json({ success: true, data: application });
      } catch (error) {
        return next(error);
      }
    },

    async remove(request, response, next) {
      try {
        const application = await model.findByIdAndDelete(request.params.id).lean();
        if (!application) {
          return response.status(404).json({
            success: false,
            error: { message: 'Application not found.', details: [] },
          });
        }
        return response.json({ success: true, data: application });
      } catch (error) {
        return next(error);
      }
    },
  };
}

export default createApplicationController();
