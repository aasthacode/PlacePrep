import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/generate-questions', auth, async (req, res) => {
  try {
    const { topic } = req.body;
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Generate a list of the 15 most frequently asked DSA interview questions for the topic: "${topic}". 
    Return the response ONLY as a JSON array of objects. 
    Each object must have: 
    - title (string)
    - difficulty (Easy, Medium, or Hard)
    - url (a real LeetCode or GeeksForGeeks link)
    - topic (the input topic)
    
    Example format:
    [{"title": "Two Sum", "difficulty": "Easy", "url": "https://leetcode.com/problems/two-sum/", "topic": "Arrays"}]`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response (sometimes AI wraps it in markdown)
    const jsonMatch = text.match(/\[.*\]/s);
    if (!jsonMatch) {
      throw new Error("No JSON found in AI response");
    }
    const questions = JSON.parse(jsonMatch[0]);

    res.json(questions);
  } catch (error) {
    console.error('AI Generation Error:', error);
    res.status(500).json({ message: 'Failed to generate questions using AI' });
  }
});

export default router;
