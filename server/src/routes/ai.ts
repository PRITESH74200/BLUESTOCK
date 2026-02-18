import { Router } from 'express';
import OpenAI from 'openai';
import { RateLimiterMemory } from 'rate-limiter-flexible';

const router = Router();
const apiKey = process.env.OPENAI_API_KEY || 'sk-placeholder-key';
const openai = new OpenAI({ apiKey });

const rateLimiter = new RateLimiterMemory({
  points: 5, // 5 requests
  duration: 60, // per 60 seconds
});

router.post('/completion', async (req, res) => {
  try {
    await rateLimiter.consume(req.ip!);
    
    const { prompt } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.json({ 
        content: "Bluestock AI (Offline Mode): Market sentiment remains cautious. Technical analysis suggests a potential breakout in the renewable energy sector. Since I'm in offline mode, please check your API key for live GPT-4 analysis." 
      });
    }

    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: "You are Bluestock AI, a helpful fintech assistant." },
        { role: "user", content: prompt }
      ],
      model: "gpt-3.5-turbo",
    });

    res.json({ content: completion.choices[0].message.content });
  } catch (error: any) {
    if (error.msBeforeNext) {
      res.status(429).json({ error: 'Too many requests' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

export default router;
