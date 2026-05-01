import express from 'express';
import Application from '../models/Application.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

// Get all applications for the current user
router.get('/', async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Add a new application
router.post('/', async (req, res) => {
  try {
    const { companyName, role, status, deadline, logoUrl } = req.body;
    
    const newApp = new Application({
      userId: req.user.userId,
      companyName,
      role,
      status,
      deadline,
      logoUrl
    });

    const savedApp = await newApp.save();
    res.status(201).json(savedApp);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update application status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    const app = await Application.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      { status },
      { new: true }
    );

    if (!app) return res.status(404).json({ message: 'Application not found' });
    
    res.json(app);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
