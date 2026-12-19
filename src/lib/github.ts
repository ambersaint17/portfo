import { SITE } from "./site";
/** Live star count for Tower. Cached for 30 minutes; returns null if GitHub is unreachable. */
export async function getTowerStats(): Promise<{ stars: number; forks: number } | null> {
  try {
    const r = await fetch(`https://api.github.com/repos/${SITE.towerRepo}`, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(6000), headers: { Accept: "application/vnd.github+json", "User-Agent": "ambersaint-portfolio", ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } });
    if (!r.ok) return null; const j = await r.json(); return { stars: j.stargazers_count, forks: j.forks_count };
  } catch { return null; }
}
