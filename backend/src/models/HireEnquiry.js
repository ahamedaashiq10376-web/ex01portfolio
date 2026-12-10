import mongoose from 'mongoose';

const hireEnquirySchema = new mongoose.Schema(
  {
    recruiterName: {
      type: String,
      required: [true, 'Recruiter name is required'],
      trim: true,
      minlength: [2, 'Recruiter name must be at least 2 characters'],
      maxlength: [100, 'Recruiter name cannot exceed 100 characters'],
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      minlength: [2, 'Company name must be at least 2 characters'],
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: [160, 'Email cannot exceed 160 characters'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      minlength: [2, 'Job role must be at least 2 characters'],
      maxlength: [120, 'Job role cannot exceed 120 characters'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [5, 'Message must be at least 5 characters'],
      maxlength: [3000, 'Message cannot exceed 3000 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'responded'],
      default: 'new',
    },
    ipAddress: {
      type: String,
      default: '',
    },
  },
  {
    collection: 'hire_enquiries',
    timestamps: true,
  }
);

const HireEnquiry = mongoose.model('HireEnquiry', hireEnquirySchema);

export default HireEnquiry;
