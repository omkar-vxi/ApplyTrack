import { body, validationResult } from 'express-validator';
import { APPLICATION_STATUSES, JOB_TYPES } from '../models/Application.js';

const optionalText = (field, label, max) =>
  body(field)
    .optional({ checkFalsy: true })
    .isString()
    .withMessage(`${label} must be text.`)
    .bail()
    .trim()
    .isLength({ max })
    .withMessage(`${label} must be ${max} characters or fewer.`);

export const validateApplication = [
  body('companyName')
    .optional()
    .isString()
    .withMessage('Company name must be text.')
    .bail()
    .trim()
    .isLength({ min: 1, max: 120 })
    .withMessage('Company name is required and must be 120 characters or fewer.'),
  body('jobRole')
    .optional()
    .isString()
    .withMessage('Job role must be text.')
    .bail()
    .trim()
    .isLength({ min: 1, max: 120 })
    .withMessage('Job role is required and must be 120 characters or fewer.'),
  optionalText('location', 'Location', 120),
  body('jobType')
    .optional()
    .isIn(JOB_TYPES)
    .withMessage('Job type is not supported.'),
  body('status')
    .optional()
    .isIn(APPLICATION_STATUSES)
    .withMessage('Application status is not supported.'),
  body('applicationDate')
    .optional({ checkFalsy: true })
    .isISO8601({ strict: true })
    .withMessage('Application date must be a valid date.'),
  body('interviewDate')
    .optional({ checkFalsy: true })
    .isISO8601({ strict: true })
    .withMessage('Interview date must be a valid date.'),
  body('jobUrl')
    .optional({ checkFalsy: true })
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Job URL must be a valid HTTP or HTTPS URL.')
    .bail()
    .isLength({ max: 2048 })
    .withMessage('Job URL must be 2048 characters or fewer.'),
  optionalText('notes', 'Notes', 2000),
];

export function requireApplicationFields(request, response, next) {
  const { companyName, jobRole } = request.body ?? {};
  if (
    typeof companyName !== 'string' ||
    !companyName.trim() ||
    typeof jobRole !== 'string' ||
    !jobRole.trim()
  ) {
    return response.status(400).json({
      success: false,
      error: {
        message: 'Company name and job role are required.',
        details: [],
      },
    });
  }
  return next();
}

export function requireUpdateFields(request, response, next) {
  const allowedFields = new Set([
    'companyName',
    'jobRole',
    'location',
    'jobType',
    'status',
    'applicationDate',
    'interviewDate',
    'jobUrl',
    'notes',
  ]);
  if (!Object.keys(request.body ?? {}).some((field) => allowedFields.has(field))) {
    return response.status(400).json({
      success: false,
      error: { message: 'At least one application field is required.', details: [] },
    });
  }
  return next();
}

export function reportValidationErrors(request, response, next) {
  const result = validationResult(request);
  if (!result.isEmpty()) {
    return response.status(400).json({
      success: false,
      error: {
        message: 'Application validation failed.',
        details: result.array().map(({ path, msg }) => ({ field: path, message: msg })),
      },
    });
  }
  return next();
}
