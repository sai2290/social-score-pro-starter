import { Router } from 'express';
import { prisma } from '../db/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { z } from 'zod';

const router = Router();

const linkSchema = z.object({
  platform: z.enum(['INSTAGRAM','X','YOUTUBE','FACEBOOK','LINKEDIN','OTHER']),
  handle: z.string().min(2)
});

// In production, replace with real OAuth handshakes and webhooks.
router.post('/link', requireAuth, async (req: any, res) => {
  const parsed = linkSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { platform, handle } = parsed.data;
  const account = await prisma.socialAccount.create({
    data: { userId: req.user.uid, platform, handle }
  });
  res.json({ account });
});

router.get('/', requireAuth, async (req: any, res) => {
  const accounts = await prisma.socialAccount.findMany({ where: { userId: req.user.uid } });
  res.json({ accounts });
});

export default router;
