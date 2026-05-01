import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import dsaRoutes from './routes/dsa.js';
import pipelineRoutes from './routes/pipeline.js';
import aptitudeRoutes from './routes/aptitude.js';
import aiRoutes from './routes/ai.js';
import aiDsaRoutes from './routes/aiDsa.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PlacePrep Backend is running!' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/dsa', dsaRoutes);
app.use('/api/pipeline', pipelineRoutes);
app.use('/api/aptitude', aptitudeRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/ai-dsa', aiDsaRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
