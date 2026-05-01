import express from 'express';
import DSA from '../models/DSA.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Apply auth middleware to all DSA routes
router.use(authMiddleware);

// Get all DSA progress for the current user
router.get('/', async (req, res) => {
  try {
    const dsaProgress = await DSA.find({ userId: req.user.userId });
    res.json(dsaProgress);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update or create DSA progress
router.post('/', async (req, res) => {
  try {
    const { topic, problemsSolved, totalProblems, status } = req.body;
    
    // Check if progress already exists for this topic
    let progress = await DSA.findOne({ userId: req.user.userId, topic });

    if (progress) {
      // Update existing
      progress.problemsSolved = problemsSolved;
      progress.totalProblems = totalProblems;
      progress.status = status;
      await progress.save();
    } else {
      // Create new
      progress = new DSA({
        userId: req.user.userId,
        topic,
        problemsSolved,
        totalProblems,
        status
      });
      await progress.save();
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
