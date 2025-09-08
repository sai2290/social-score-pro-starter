import { Router } from 'express';
import { prisma } from '../db/prisma.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { z } from 'zod';

const router = Router();

router.use(requireAuth, requireRole('ADMIN'));

router.get('/users', async (_req, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true, role: true, verified: true, createdAt: true }
  });
  res.json({ users });
});

router.post('/popular', async (req, res) => {
  const schema = z.object({
    name: z.string().min(2),
    category: z.string().min(2),
    bio: z.string().optional(),
    avatarUrl: z.string().url().optional(),
    slug: z.string().min(2)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const person = await prisma.popularPerson.create({ data: parsed.data });
  res.json({ person });
});

router.get('/popular', async (_req, res) => {
  const people = await prisma.popularPerson.findMany();
  res.json({ people });
});

export default router;
