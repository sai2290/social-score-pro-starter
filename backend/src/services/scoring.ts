export type RawMetrics = {
  followers: number;
  likes: number;
  shares: number;
  posts: number;
  comments?: number;
  views?: number;
  avgEngagementRate?: number; // 0..1
};

export type ScoreBreakdown = {
  platform: string;
  value: number; // 0..1000
  details: Record<string, number>;
};

// Tunable caps to keep score <= 1000 per platform
const CAPS = {
  followers: 300,
  likes: 300,
  shares: 150,
  posts: 150,
  comments: 50,
  views: 50
} as const;

// Benchmarks should be realistic but conservative to avoid frequent max-out.
// Adjust dynamically via admin in real deployment.
const BENCHMARKS = {
  followers: 700_000_000, // example for Instagram: global users baseline
  likes: 10_000_000,
  shares: 1_000_000,
  posts: 10_000,
  comments: 1_000_000,
  views: 100_000_000
} as const;

export function computePlatformScore(platform: string, m: RawMetrics): ScoreBreakdown {
  function part(value: number, benchmark: number, cap: number) {
    const raw = (value / benchmark) * cap;
    return Math.min(Math.round(raw), cap);
  }
  const details: Record<string, number> = {};
  const followers = part(m.followers || 0, BENCHMARKS.followers, CAPS.followers);
  const likes = part(m.likes || 0, BENCHMARKS.likes, CAPS.likes);
  const shares = part(m.shares || 0, BENCHMARKS.shares, CAPS.shares);
  const posts = part(m.posts || 0, BENCHMARKS.posts, CAPS.posts);
  const comments = part(m.comments || 0, BENCHMARKS.comments, CAPS.comments);
  const views = part(m.views || 0, BENCHMARKS.views, CAPS.views);

  let value = followers + likes + shares + posts + comments + views;

  // Optional micro-bonus bounded safely: up to +50 but still capped at 1000.
  const bonus = Math.min(Math.round((m.avgEngagementRate || 0) * 50), 50);
  value = Math.min(value + bonus, 1000);

  details.followers = followers;
  details.likes = likes;
  details.shares = shares;
  details.posts = posts;
  if (comments) details.comments = comments;
  if (views) details.views = views;
  if (bonus) details.bonus = bonus;

  return { platform, value, details };
}
