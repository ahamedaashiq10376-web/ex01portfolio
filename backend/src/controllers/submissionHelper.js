import { isDatabaseConnected } from '../config/db.js';

/**
 * Shared handler factory for persisting validated portfolio submissions to MongoDB
 * and dispatching Nodemailer notifications without duplicating controller logic.
 */
export const createSubmissionHandler = ({
  Model,
  sendNotification,
  successMessage,
  label,
  checkDb = isDatabaseConnected,
}) => async (req, res, next) => {
  try {
    if (!checkDb()) {
      return res.status(503).json({
        success: false,
        message: 'Database is currently unavailable. Please ensure MongoDB Atlas is connected.',
      });
    }

    const ipAddress =
      req.headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      '';

    const savedRecord = await Model.create({
      ...req.sanitizedBody,
      ipAddress,
    });

    let emailSent = false;
    try {
      const mailResult = await sendNotification(req.sanitizedBody);
      emailSent = Boolean(mailResult?.sent);
      if (mailResult?.skipped) {
        console.warn(`[Mailer] ${label} email skipped: ${mailResult.reason}`);
      }
    } catch (mailError) {
      console.error(`[Mailer] Failed to send ${label} notification:`, mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: successMessage,
      data: {
        id: savedRecord._id,
        createdAt: savedRecord.createdAt,
        emailSent,
      },
    });
  } catch (error) {
    if (error?.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return next(error);
  }
};
