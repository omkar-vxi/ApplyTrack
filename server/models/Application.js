import mongoose from 'mongoose';

export const APPLICATION_STATUSES = [
  'Applied',
  'Assessment',
  'Interview',
  'Offer',
  'Rejected',
];

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time', 'Contract'];

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required.'],
      trim: true,
      minlength: [1, 'Company name cannot be empty.'],
      maxlength: [120, 'Company name must be 120 characters or fewer.'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required.'],
      trim: true,
      minlength: [1, 'Job role cannot be empty.'],
      maxlength: [120, 'Job role must be 120 characters or fewer.'],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [120, 'Location must be 120 characters or fewer.'],
      default: '',
    },
    jobType: {
      type: String,
      enum: JOB_TYPES,
      default: 'Full-time',
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'Applied',
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    jobUrl: {
      type: String,
      trim: true,
      maxlength: [2048, 'Job URL must be 2048 characters or fewer.'],
      default: '',
      validate: {
        validator(value) {
          return !value || /^https?:\/\/\S+$/i.test(value);
        },
        message: 'Job URL must be a valid HTTP or HTTPS URL.',
      },
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Notes must be 2000 characters or fewer.'],
      default: '',
    },
  },
  { timestamps: true },
);

const Application =
  mongoose.models.Application ||
  mongoose.model('Application', applicationSchema);

export default Application;
