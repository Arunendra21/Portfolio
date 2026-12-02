import { LEETCODE_FALLBACK } from "@/data/content";

const DAY = 60 * 60 * 24;

export type LeetCodeStats = {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  activeDays: number;
  live: boolean;
};

// Public LeetCode GraphQL; refreshed at most once a day. Falls back to a snapshot.
export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({
        query:
          "query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}} userCalendar{totalActiveDays}}}",
        variables: { u: "9arunendratripathi4826" },
      }),
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    const user = json?.data?.matchedUser;
    const nums: { difficulty: string; count: number }[] = user?.submitStatsGlobal?.acSubmissionNum ?? [];
    const get = (d: string) => nums.find((n) => n.difficulty === d)?.count;
    const total = get("All");
    if (!total) throw new Error("no data");
    return {
      total,
      easy: get("Easy") ?? 0,
      medium: get("Medium") ?? 0,
      hard: get("Hard") ?? 0,
      activeDays: user?.userCalendar?.totalActiveDays ?? LEETCODE_FALLBACK.activeDays,
      live: true,
    };
  } catch {
    return { ...LEETCODE_FALLBACK, live: false };
  }
}

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

// Real GitHub contribution calendar (last 12 months), refreshed daily.
export async function getGitHubContributions(): Promise<{ total: number; days: ContributionDay[] } | null> {
  try {
    const res = await fetch("https://github-contributions-api.jogruber.de/v4/Arunendra21?y=last", {
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    const days: ContributionDay[] = json?.contributions ?? [];
    if (!days.length) throw new Error("no data");
    return { total: json?.total?.lastYear ?? days.reduce((a, d) => a + d.count, 0), days };
  } catch {
    return null;
  }
}
