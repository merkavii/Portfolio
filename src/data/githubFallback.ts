import type { GitHubDashboardData } from "@/types/portfolio";

// Verified snapshot from https://api.github.com/users/merkavii
// Used exclusively as a resilient fallback if live GitHub API calls are rate-limited or unreachable.
export const GITHUB_FALLBACK_DATA: GitHubDashboardData = {
  source: "fallback",
  fetchedAt: "2026-12-04T08:00:00.000Z",
  profile: {
    login: "merkavii",
    htmlUrl: "https://github.com/merkavii",
    avatarUrl: "https://avatars.githubusercontent.com/u/236245493?v=4",
    publicRepos: 13,
    followers: 6,
    following: 6,
    totalStars: 3,
    recentPublicEvents: 6,
  },
  languages: [
    { name: "Python", count: 9, percentage: 90 },
    { name: "Jupyter Notebook", count: 1, percentage: 10 },
  ],
  latestRepos: [
    {
      name: "IntelliInvoice",
      description: null,
      htmlUrl: "https://github.com/merkavii/IntelliInvoice",
      language: null,
      stars: 0,
      forks: 0,
      updatedAt: "2026-11-22T19:25:28Z",
    },
    {
      name: "nanoGPT",
      description:
        "The simplest, fastest repository for training/finetuning medium-sized GPTs.",
      htmlUrl: "https://github.com/merkavii/nanoGPT",
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-11-10T22:08:45Z",
    },
    {
      name: "AIResearchTeam",
      description: null,
      htmlUrl: "https://github.com/merkavii/AIResearchTeam",
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-11-07T21:21:36Z",
    },
    {
      name: "CompanyKnowledgeAssistant",
      description:
        "An enterprise-ready RAG system featuring Role-Based Access Control (RBAC), local persistent vector storage, and citation tracking, built with FastAPI and Streamlit.",
      htmlUrl: "https://github.com/merkavii/CompanyKnowledgeAssistant",
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-10-26T18:59:22Z",
    },
    {
      name: "VisualSearchSystem",
      description: "An AI-powered visual search and image retrieval system.",
      htmlUrl: "https://github.com/merkavii/VisualSearchSystem",
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-10-22T21:21:11Z",
    },
    {
      name: "SensorAnomalyDetection",
      description:
        "Industrial sensor anomaly detection using machine learning, with model evaluation and API integration.",
      htmlUrl: "https://github.com/merkavii/SensorAnomalyDetection",
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-10-22T20:27:23Z",
    },
  ],
};
