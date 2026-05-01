import mongoose from 'mongoose';

const dsaSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  problemsSolved: {
    type: Number,
    default: 0
  },
  totalProblems: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['CRITICAL', 'IMPROVING', 'MASTERED'],
    default: 'IMPROVING'
  }
}, { timestamps: true });

export default mongoose.model('DSA', dsaSchema);
