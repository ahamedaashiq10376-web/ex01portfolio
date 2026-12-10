import express from 'express';
import { submitHireEnquiry } from '../controllers/hireController.js';
import { validateHirePayload } from '../middleware/validateRequest.js';
import { formRateLimiter } from '../middleware/rateLimiter.js';

export const createHireRouter = ({
  controller = { submitHireEnquiry },
  rateLimiter = formRateLimiter,
} = {}) => {
  const router = express.Router();
  router.post('/', rateLimiter, validateHirePayload, controller.submitHireEnquiry);
  return router;
};

export default createHireRouter();
