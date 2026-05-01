import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();
router.use(authMiddleware);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/generate-questions', async (req, res) => {
  try {
    const { jobDescription } = req.body;
    if (!jobDescription) return res.status(400).json({ message: 'Job description is required' });

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Based on this job description: "${jobDescription}", generate 10 interview questions categorized into Technical, System Design, and Behavioral. Return the response as a JSON array of objects with fields: category, question, and difficulty.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Attempt to parse JSON from response
    try {
      const cleanedText = text.replace(/```json|```/g, '').trim();
      const questions = JSON.parse(cleanedText);
      res.json(questions);
    } catch (parseError) {
      res.json({ raw: text });
    }
  } catch (error) {
    console.error('Gemini error:', error);
    res.status(500).json({ message: 'Failed to generate questions' });
  }
});

router.post('/generate-study-plan', async (req, res) => {
  try {
    const { goals } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Create a weekly study plan for a student aiming for: "${goals || 'Software Engineering placements'}". Break it down by day of the week. Return as a JSON object where keys are days.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
      const cleanedText = text.replace(/```json|```/g, '').trim();
      const plan = JSON.parse(cleanedText);
      res.json(plan);
    } catch (parseError) {
      res.json({ raw: text });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate study plan' });
  }
});

router.post('/review-answer', async (req, res) => {
  try {
    const { question, answer } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Question: "${question}"\nUser Answer: "${answer}"\nProvide a professional review, score out of 10, and suggestions for improvement.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    res.json({ feedback: response.text() });
  } catch (error) {
    res.status(500).json({ message: 'Failed to review answer' });
  }
});

export default router;
