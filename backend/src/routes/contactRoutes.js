import express from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { validateContactPayload } from '../middleware/validateRequest.js';
import { formRateLimiter } from '../middleware/rateLimiter.js';

export const createContactRouter = ({
  controller = { submitContactMessage },
  rateLimiter = formRateLimiter,
} = {}) => {
  const router = express.Router();
  router.post('/', rateLimiter, validateContactPayload, controller.submitContactMessage);
  return router;
};

export default createContactRouter();
