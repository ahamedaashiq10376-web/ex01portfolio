import express from 'express';
import { getHealthStatus } from '../controllers/healthController.js';

export const createHealthRouter = ({ controller = { getHealthStatus } } = {}) => {
  const router = express.Router();
  router.get('/', controller.getHealthStatus);
  return router;
};

export default createHealthRouter();
