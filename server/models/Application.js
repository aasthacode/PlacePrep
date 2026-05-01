import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Applied', 'OA', 'Interview', 'Offer'],
    default: 'Applied'
  },
  deadline: {
    type: Date
  },
  logoUrl: {
    type: String
  }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
