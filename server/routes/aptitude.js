import express from 'express';
import Aptitude from '../models/Aptitude.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

// Get all aptitude scores for the current user
router.get('/', async (req, res) => {
  try {
    const scores = await Aptitude.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(scores);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Add a new aptitude score
router.post('/', async (req, res) => {
  try {
    const { score, totalScore, topic } = req.body;
    
    const newScore = new Aptitude({
      userId: req.user.userId,
      score,
      totalScore,
      topic
    });

    const savedScore = await newScore.save();
    res.status(201).json(savedScore);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
