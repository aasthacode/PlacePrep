import mongoose from 'mongoose';

const aptitudeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  totalScore: {
    type: Number,
    required: true
  },
  topic: {
    type: String,
    required: true
  }
}, { timestamps: true });

export default mongoose.model('Aptitude', aptitudeSchema);
