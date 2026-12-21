import { Router } from 'express';
import { createApplicationController } from '../controllers/applicationController.js';
import validateId from '../middleware/validateId.js';
import {
  reportValidationErrors,
  requireApplicationFields,
  requireUpdateFields,
  validateApplication,
} from '../middleware/validateApplication.js';

export default function createApplicationRoutes(model) {
  const router = Router();
  const controller = createApplicationController(model);

  router.get('/', controller.list);
  router.get('/stats', controller.stats);
  router.get('/:id', validateId, controller.getOne);
  router.post(
    '/',
    requireApplicationFields,
    validateApplication,
    reportValidationErrors,
    controller.create,
  );
  router.put(
    '/:id',
    validateId,
    requireUpdateFields,
    validateApplication,
    reportValidationErrors,
    controller.update,
  );
  router.delete('/:id', validateId, controller.remove);

  return router;
}
