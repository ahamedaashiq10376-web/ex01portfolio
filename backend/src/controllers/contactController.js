import ContactMessage from '../models/ContactMessage.js';
import { sendContactNotification } from '../config/mailer.js';
import { createSubmissionHandler } from './submissionHelper.js';

export const createContactController = (deps = {}) => ({
  submitContactMessage: createSubmissionHandler({
    Model: deps.ContactMessage || ContactMessage,
    sendNotification: deps.sendContactNotification || sendContactNotification,
    successMessage: 'Thank you! Your message has been received and saved successfully.',
    label: 'contact',
    checkDb: deps.isDatabaseConnected,
  }),
});

export const { submitContactMessage } = createContactController();
