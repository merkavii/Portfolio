"use client";

import React from "react";
import {
  Activity,
  Binary,
  BookOpen,
  Boxes,
  Braces,
  ClipboardCheck,
  Code2,
  Cpu,
  Database,
  Eye,
  Flame,
  GitBranch,
  Globe,
  Layers,
  MessageSquareCode,
  Network,
  ScanSearch,
  Search,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechLogo({ iconKey, className = "w-5 h-5" }: TechIconProps) {
  switch (iconKey) {
    case "python":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V6.1h4v.7H6.3S3 6.4 3 10.6c0 4.2 2.9 4 2.9 4h1.7v-2s-.1-2.9 2.8-2.9h4.8s2.7 0 2.7-2.6V4.5S18.3 2 11.9 2Zm-2.1 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2.3h-4v-.7h5.8s3.3.4 3.3-3.8c0-4.2-2.9-4-2.9-4h-1.7v2s.1 2.9-2.8 2.9H8.8s-2.7 0-2.7 2.6v2.6S5.7 22 12.1 22Zm2.1-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            d="M11.4 17.7c0 1.6-.9 2.3-2.3 2.3-1 0-1.7-.5-2.1-1.2l1.2-.7c.2.4.5.7.9.7.5 0 .8-.2.8-1V11.8h1.5v5.9Zm4.5 2.3c-1.3 0-2.2-.6-2.6-1.5l1.2-.7c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.2.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.8c-.2-.4-.5-.6-1-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.3.6 2 1.1 2 2.4 0 1.4-1.1 2-2.5 2Z"
            fill="#080813"
          />
        </svg>
      );

    case "pytorch":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M16.9 7.1a7 7 0 1 1-9.9 0l4.2-4.2v2.7L8.4 8.4a5 5 0 1 0 7.1 0l1.4-1.3Z"
            fill="#EE4C2C"
          />
          <circle cx="14.6" cy="5.5" r="1.2" fill="#EE4C2C" />
        </svg>
      );

    case "tensorflow":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 2.5 4 7.1v3.3l5.5-3.2V21l2.5 1.4V2.5Zm.8 0v19.9l2.5-1.4v-5.7l2.5 1.4v-2.8l-2.5-1.4v-2.7l4.7 2.7V7.1l-7.2-4.6Z"
            fill="#FF6F00"
          />
        </svg>
      );

    case "scikit":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="9.5" cy="13.5" r="6" fill="#F89939" fillOpacity="0.9" />
          <circle cx="16.5" cy="9.5" r="4" fill="#3499CD" fillOpacity="0.9" />
          <circle cx="15.5" cy="16.5" r="2.2" fill="#F5F5F5" fillOpacity="0.8" />
        </svg>
      );

    case "numpy":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 2.5 4 7v10l8 4.5 8-4.5V7l-8-4.5Z"
            stroke="#4DABCF"
            strokeWidth="1.8"
            fill="#4DABCF"
            fillOpacity="0.16"
          />
          <path
            d="M8.5 15.5v-7l7 7v-7"
            stroke="#4DABCF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "pandas":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect x="6" y="3" width="2.4" height="6" rx="0.8" fill="#F5F5F5" />
          <rect x="6" y="11" width="2.4" height="10" rx="0.8" fill="#F5F5F5" />
          <rect x="10.8" y="6" width="2.4" height="3" rx="0.8" fill="#FFCA00" />
          <rect x="10.8" y="11" width="2.4" height="3" rx="0.8" fill="#E70488" />
          <rect x="15.6" y="3" width="2.4" height="10" rx="0.8" fill="#F5F5F5" />
          <rect x="15.6" y="15" width="2.4" height="6" rx="0.8" fill="#F5F5F5" />
        </svg>
      );

    case "matplotlib":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="8.5" stroke="#5389B7" strokeWidth="1.6" />
          <path d="M12 12 18 7.5" stroke="#1bd96a" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 12 7 15.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 12v7" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.6" fill="#F2F5FA" />
        </svg>
      );

    case "opencv":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 3.2a4.3 4.3 0 1 0 3.7 6.5L12 7.5l3.7-2.2A4.3 4.3 0 0 0 12 3.2Z"
            fill="#FF3B30"
          />
          <path
            d="M6.8 12.2a4.3 4.3 0 1 0 3.7 6.5L6.8 16.5l3.7-2.2a4.3 4.3 0 0 0-3.7-2.1Z"
            fill="#28CD41"
          />
          <path
            d="M17.2 12.2a4.3 4.3 0 1 0 3.7 6.5l-3.7-2.2 3.7-2.2a4.3 4.3 0 0 0-3.7-2.1Z"
            fill="#007AFF"
          />
        </svg>
      );

    case "clip":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3"
            y="4"
            width="10"
            height="10"
            rx="2.5"
            stroke="#1bd96a"
            strokeWidth="1.7"
          />
          <circle
            cx="15"
            cy="14"
            r="5.5"
            stroke="#38BDF8"
            strokeWidth="1.7"
            fill="#16181c"
            fillOpacity="0.6"
          />
          <path
            d="M13.2 14h3.6M15 12.2v3.6"
            stroke="#F2F5FA"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "faiss":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="6" cy="7" r="2" fill="#38BDF8" />
          <circle cx="18" cy="6" r="2" fill="#1bd96a" />
          <circle cx="12" cy="12" r="2.4" fill="#F2F5FA" />
          <circle cx="7" cy="18" r="2" fill="#38BDF8" />
          <circle cx="18" cy="17" r="2" fill="#1bd96a" />
          <path
            d="M7.7 8.3 10.3 10.6M16.3 7.3 13.7 10.4M8.6 16.5 10.5 13.8M16.4 15.8 13.8 13.5"
            stroke="#8F9BB0"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "fastapi":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path
            d="M13.2 6.5 8.5 13h3.3l-1 4.5 4.7-6.5h-3.3l1-4.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "flask":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M9.5 4h5M10.5 4v5.2l-4.2 7.3A2 2 0 0 0 8 19.5h8a2 2 0 0 0 1.7-3l-4.2-7.3V4"
            stroke="#F2F5FA"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 15h9" stroke="#1bd96a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "git":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M21.2 11.1 12.9 2.8a1.3 1.3 0 0 0-1.8 0L9.4 4.5l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.5 5.4 2.8 11.1a1.3 1.3 0 0 0 0 1.8l8.3 8.3a1.3 1.3 0 0 0 1.8 0l8.3-8.3a1.3 1.3 0 0 0 0-1.8Z"
            fill="#F05032"
          />
        </svg>
      );

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );

    case "jupyter":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="4.2"
            transform="rotate(-24 12 12)"
            stroke="#F37626"
            strokeWidth="1.8"
          />
          <circle cx="17.5" cy="5.5" r="1.6" fill="#767677" />
          <circle cx="6.2" cy="18.2" r="1.4" fill="#9E9E9E" />
          <circle cx="18.2" cy="18" r="1.2" fill="#F37626" />
        </svg>
      );

    case "vscode":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M17.5 3 9.2 10.7 5.2 7.7 3.5 8.6v6.8l1.7.9 4-3 8.3 7.7 3-1.4V4.4L17.5 3Zm0 4.2v9.6l-5.3-4.8 5.3-4.8Z"
            fill="#007ACC"
          />
        </svg>
      );

    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "ml":
      return <Cpu className={className} aria-hidden="true" />;
    case "dl":
      return <Flame className={className} aria-hidden="true" />;
    case "cv":
      return <Eye className={className} aria-hidden="true" />;
    case "nlp":
      return <MessageSquareCode className={className} aria-hidden="true" />;
    case "backend":
      return <Server className={className} aria-hidden="true" />;
    case "tools":
      return <Terminal className={className} aria-hidden="true" />;
    case "neural":
      return <Network className={className} aria-hidden="true" />;
    case "cnn":
      return <Layers className={className} aria-hidden="true" />;
    case "vit":
      return <Boxes className={className} aria-hidden="true" />;
    case "retrieval":
      return <ScanSearch className={className} aria-hidden="true" />;
    case "embeddings":
      return <Binary className={className} aria-hidden="true" />;
    case "rag":
      return <BookOpen className={className} aria-hidden="true" />;
    case "vector":
      return <Database className={className} aria-hidden="true" />;
    case "llm":
      return <Sparkles className={className} aria-hidden="true" />;
    case "api":
      return <Globe className={className} aria-hidden="true" />;
    default:
      return <Workflow className={className} aria-hidden="true" />;
  }
}

export function SearchIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <Search className={className} aria-hidden="true" />;
}

export function BranchIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <GitBranch className={className} aria-hidden="true" />;
}

export function CodeBracketIcon({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return <Braces className={className} aria-hidden="true" />;
}

export function ProjectEmblem({
  emblemKey,
  size = "md",
}: {
  emblemKey: "sensor" | "knowledge" | "vision" | "exam";
  size?: "md" | "lg";
}) {
  const boxClass =
    size === "lg"
      ? "h-16 w-16 rounded-[16px]"
      : "h-14 w-14 rounded-[14px]";
  const iconClass = size === "lg" ? "h-7 w-7" : "h-6 w-6";

  const styles: Record<typeof emblemKey, string> = {
    sensor: "bg-[#192822] border-[#1bd96a]/30 text-[#1bd96a]",
    knowledge: "bg-[#1b2430] border-[#38bdf8]/30 text-[#38bdf8]",
    vision: "bg-[#1e262c] border-[#1bd96a]/30 text-[#1bd96a]",
    exam: "bg-[#1c262b] border-[#38bdf8]/30 text-[#38bdf8]",
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${boxClass} ${styles[emblemKey]}`}
    >
      {emblemKey === "sensor" && <Activity className={iconClass} aria-hidden="true" />}
      {emblemKey === "knowledge" && <BookOpen className={iconClass} aria-hidden="true" />}
      {emblemKey === "vision" && <ScanSearch className={iconClass} aria-hidden="true" />}
      {emblemKey === "exam" && <ClipboardCheck className={iconClass} aria-hidden="true" />}
    </div>
  );
}
