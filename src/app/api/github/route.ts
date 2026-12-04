import { NextResponse } from "next/server";
import { GITHUB_FALLBACK_DATA } from "@/data/githubFallback";
import { SITE_CONFIG } from "@/data/site";
import type {
  GitHubDashboardData,
  GitHubRepoItem,
  LanguageStat,
} from "@/types/portfolio";

interface GitHubApiUser {
  login: string;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export async function GET() {
  const username = SITE_CONFIG.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "merkavii-portfolio-app",
  };

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=100`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(GITHUB_FALLBACK_DATA, { status: 200 });
    }

    const user: GitHubApiUser = await userRes.json();
    const repos: GitHubApiRepo[] = await reposRes.json();
    const events: unknown[] = eventsRes.ok ? await eventsRes.json() : [];

    const totalStars = repos.reduce(
      (sum, repo) => sum + (repo.stargazers_count ?? 0),
      0
    );

    // Compute real primary language breakdown across repositories that specify a language
    const langCounts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const totalWithLang = Array.from(langCounts.values()).reduce(
      (sum, count) => sum + count,
      0
    );

    const languages: LanguageStat[] = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percentage:
          totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
      }));

    const latestRepos: GitHubRepoItem[] = repos
      .filter((repo) => repo.name.toLowerCase() !== username.toLowerCase())
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
      }));

    const payload: GitHubDashboardData = {
      source: "live",
      fetchedAt: new Date().toISOString(),
      profile: {
        login: user.login,
        htmlUrl: user.html_url,
        avatarUrl: user.avatar_url,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        totalStars,
        recentPublicEvents: Array.isArray(events) ? events.length : 0,
      },
      languages:
        languages.length > 0 ? languages : GITHUB_FALLBACK_DATA.languages,
      latestRepos:
        latestRepos.length > 0
          ? latestRepos
          : GITHUB_FALLBACK_DATA.latestRepos,
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(GITHUB_FALLBACK_DATA, { status: 200 });
  }
}
