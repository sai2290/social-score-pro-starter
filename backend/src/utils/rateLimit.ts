import { RateLimiterMemory } from 'rate-limiter-flexible';
import type { Request, Response, NextFunction } from 'express';

const limiter = new RateLimiterMemory({
  points: 200, // requests
  duration: 60 // per 60 seconds
});

export async function rateLimiter(req: Request, res: Response, next: NextFunction) {
  try {
    await limiter.consume(req.ip || 'unknown');
    next();
  } catch {
    res.status(429).json({ error: 'Too many requests' });
  }
}
