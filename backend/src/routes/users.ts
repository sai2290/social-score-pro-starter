import { Router } from 'express';
import { prisma } from '../db/prisma.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/me', requireAuth, async (req: any, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.uid },
    select: { id: true, email: true, name: true, role: true, verified: true }
  });
  res.json({ user });
});

export default router;
