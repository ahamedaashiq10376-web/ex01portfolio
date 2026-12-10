import HireEnquiry from '../models/HireEnquiry.js';
import { sendHireNotification } from '../config/mailer.js';
import { createSubmissionHandler } from './submissionHelper.js';

export const createHireController = (deps = {}) => ({
  submitHireEnquiry: createSubmissionHandler({
    Model: deps.HireEnquiry || HireEnquiry,
    sendNotification: deps.sendHireNotification || sendHireNotification,
    successMessage: 'Thank you! Your hiring enquiry has been submitted successfully.',
    label: 'hire',
    checkDb: deps.isDatabaseConnected,
  }),
});

export const { submitHireEnquiry } = createHireController();
