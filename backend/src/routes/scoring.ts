import { Router } from 'express';
import { prisma } from '../db/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { computePlatformScore, type RawMetrics } from '../services/scoring.js';
import { z } from 'zod';

const router = Router();

const metricsSchema = z.object({
  platform: z.enum(['INSTAGRAM','X','YOUTUBE','FACEBOOK','LINKEDIN','OTHER']),
  metrics: z.object({
    followers: z.number().nonnegative(),
    likes: z.number().nonnegative(),
    shares: z.number().nonnegative(),
    posts: z.number().nonnegative(),
    comments: z.number().nonnegative().optional(),
    views: z.number().nonnegative().optional(),
    avgEngagementRate: z.number().min(0).max(1).optional()
  })
});

// Accept raw metrics (from crawlers/APIs) and compute+store score
router.post('/compute', requireAuth, async (req: any, res) => {
  const parsed = metricsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { platform, metrics } = parsed.data;
  const breakdown = computePlatformScore(platform, metrics as RawMetrics);
  const score = await prisma.score.create({
    data: {
      userId: req.user.uid,
      platform,
      value: breakdown.value,
      details: breakdown.details as any
    }
  });
  res.json({ score, breakdown });
});

// Get latest scores and total (out of 10,000)
router.get('/me', requireAuth, async (req: any, res) => {
  const scores = await prisma.score.findMany({
    where: { userId: req.user.uid },
    orderBy: { computedAt: 'desc' }
  });
  // Keep most recent per platform
  const latest: Record<string, typeof scores[number]> = {};
  for (const s of scores) {
    if (!latest[s.platform]) latest[s.platform] = s;
  }
  const list = Object.values(latest);
  const total = Math.min(list.reduce((sum, s) => sum + s.value, 0), 10_000);
  res.json({ total, scores: list });
});

export default router;
