import React from 'react';
import {
  BrainCircuit,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Eye,
  Zap,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  size?: number;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, size = 20 }) => {
  switch (iconKey) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.6 2 8 3.9 8 3.9V6h4v1H6.2C4.1 7 2 8.7 2 12s2.1 5 4.2 5H8v-2.4c0-1.9 1.6-3.6 3.6-3.6h4.8c1.5 0 2.6-1.2 2.6-2.7V4.6C19 3.1 17.5 2 11.9 2Zm-1.7 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M12.1 22c4.3 0 3.9-1.9 3.9-1.9V18h-4v-1h5.8c2.1 0 4.2-1.7 4.2-5s-2.1-5-4.2-5H16v2.4c0 1.9-1.6 3.6-3.6 3.6H7.6C6.1 13 5 14.2 5 15.7v3.7C5 20.9 6.5 22 12.1 22Zm1.7-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
            fill="currentColor"
            opacity="0.55"
          />
        </svg>
      );
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'typescript':
      return <FileCode2 size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'javascript':
      return <Code2 size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'java':
      return <Terminal size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'vite':
      return <Zap size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'html':
    case 'css':
      return <Globe size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'fastapi':
      return <Zap size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'springboot':
      return <Layers size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'api':
      return <Server size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'mysql':
    case 'redis':
    case 'postgres':
      return <Database size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'ai':
    case 'ml':
      return <BrainCircuit size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'llm':
    case 'ollama':
      return <Cpu size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'gemini':
      return <Sparkles size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'vision':
      return <Eye size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'git':
      return <GitBranch size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'docker':
      return <Container size={size} strokeWidth={1.75} aria-hidden="true" />;
    case 'vscode':
    default:
      return <Code2 size={size} strokeWidth={1.75} aria-hidden="true" />;
  }
};
