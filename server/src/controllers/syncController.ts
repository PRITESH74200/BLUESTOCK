import { Request, Response } from 'express';
import { prisma } from '../index.js';
import { parseISO, isFuture } from 'date-fns';

export const syncDailyScores = async (req: Request, res: Response) => {
  const { activities, userId } = req.body; // In production, get userId from JWT

  if (!Array.isArray(activities)) {
    return res.status(400).json({ error: 'Invalid data format' });
  }

  try {
    const results = [];

    for (const activity of activities) {
      const { date, solved, score, timeTaken } = activity;

      // 1. Validate date
      if (isFuture(parseISO(date))) {
        console.warn(`Attempt to sync future date: ${date}`);
        continue;
      }

      // 2. Validate score & time (Security requirement)
      if (score > 1000 || timeTaken < 2) {
        console.warn(`Suspicious activity detected for user ${userId}: Score ${score}, Time ${timeTaken}`);
        continue;
      }

      // 3. Upsert via Prisma
      const entry = await prisma.dailyActivity.upsert({
        where: {
          userId_date: {
            userId,
            date,
          },
        },
        update: {
          solved,
          score,
          timeTaken,
          syncedAt: new Date(),
        },
        create: {
          userId,
          date,
          solved,
          score,
          timeTaken,
        },
      });

      results.push(entry);
    }

    res.json({ success: true, count: results.length });
  } catch (error) {
    console.error('Sync failed:', error);
    res.status(500).json({ error: 'Sync failed' });
  }
};
