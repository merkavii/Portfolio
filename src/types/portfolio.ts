export type Language = "en" | "fa";

export type LocalizedText = {
  en: string;
  fa: string;
};

export type LocalizedList = {
  en: string[];
  fa: string[];
};

export interface SkillItem {
  id: string;
  name: string;
  iconKey: string;
  note?: LocalizedText;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  iconKey: string;
  items: SkillItem[];
}

export interface TechStackNode {
  id: string;
  name: string;
  iconKey: string;
  layer: "core" | "ml" | "vision-nlp" | "backend-tools";
  role: LocalizedText;
}

export type ProjectStatus = "completed" | "in-progress";

export interface ArchitectureStep {
  label: string;
  detail: LocalizedText;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  status: ProjectStatus;
  repoUrl: string;
  repoName: string;
  techStack: string[];
  modal: {
    problem: LocalizedText;
    solution: LocalizedText;
    architectureSummary: LocalizedText;
    architectureFlow: ArchitectureStep[];
    technologies: string[];
    challenges: LocalizedList;
    features: LocalizedList;
  };
}

export interface GitHubRepoItem {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
}

export interface GitHubDashboardData {
  source: "live" | "fallback";
  fetchedAt: string;
  profile: {
    login: string;
    htmlUrl: string;
    avatarUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
    totalStars: number;
    recentPublicEvents: number;
  };
  languages: LanguageStat[];
  latestRepos: GitHubRepoItem[];
}
