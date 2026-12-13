import React, { useId } from 'react';
import { BrainCircuit, Cpu, Eye, Server } from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  size?: number;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, size = 22 }) => {
  const uid = useId().replace(/:/g, '');

  switch (iconKey) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.6 2 8 3.9 8 3.9V6h4v1H6.2C4.1 7 2 8.7 2 12s2.1 5 4.2 5H8v-2.4c0-1.9 1.6-3.6 3.6-3.6h4.8c1.5 0 2.6-1.2 2.6-2.7V4.6C19 3.1 17.5 2 11.9 2Zm-1.7 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.3 0 3.9-1.9 3.9-1.9V18h-4v-1h5.8c2.1 0 4.2-1.7 4.2-5s-2.1-5-4.2-5H16v2.4c0 1.9-1.6 3.6-3.6 3.6H7.6C6.1 13 5 14.2 5 15.7v3.7C5 20.9 6.5 22 12.1 22Zm1.7-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0-1.8Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path
            d="M12.6 11.4H10.5V19H8.6V11.4H6.5V9.8H12.6V11.4ZM13.5 18.5V16.6C14.3 17.1 15.2 17.4 16 17.4C17 17.4 17.5 17 17.5 16.4C17.5 15.8 17 15.5 15.8 15C14.2 14.3 13.4 13.5 13.4 12.1C13.4 10.6 14.6 9.6 16.5 9.6C17.4 9.6 18.2 9.8 18.9 10.1V11.9C18.2 11.5 17.4 11.2 16.6 11.2C15.8 11.2 15.3 11.5 15.3 12C15.3 12.6 15.7 12.9 16.9 13.4C18.6 14.1 19.5 14.9 19.5 16.3C19.5 18 18.2 19 16.1 19C15.1 19 14.2 18.8 13.5 18.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path
            d="M11.6 16.4C11.6 18.2 10.5 19.1 8.8 19.1C7.8 19.1 7 18.7 6.5 18L7.9 16.9C8.2 17.3 8.5 17.5 8.9 17.5C9.5 17.5 9.8 17.1 9.8 16.2V10.2H11.6V16.4ZM13.1 18.2L14.5 17C15 17.5 15.6 17.8 16.4 17.8C17.2 17.8 17.6 17.4 17.6 16.9C17.6 16.3 17.2 16.1 16.1 15.6L15.6 15.4C14.1 14.8 13.3 14 13.3 12.5C13.3 11 14.4 9.9 16.3 9.9C17.5 9.9 18.5 10.3 19.2 11.2L17.8 12.3C17.4 11.8 16.9 11.5 16.3 11.5C15.6 11.5 15.2 11.8 15.2 12.3C15.2 12.8 15.6 13.1 16.6 13.5L17.1 13.7C18.8 14.4 19.6 15.2 19.6 16.8C19.6 18.5 18.2 19.4 16.3 19.4C14.8 19.4 13.8 18.9 13.1 18.2Z"
            fill="#141414"
          />
        </svg>
      );

    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9.6 16.5C8.1 17.1 10.6 17.8 13.6 17.5C14.9 17.3 16 17 16 17M8.5 14.5C7 15.1 9.5 15.9 14.1 15.4C15.6 15.2 16.8 14.8 16.8 14.8M12.7 9.8C11.4 8.5 14 7.2 13.2 4.5C14.9 6.3 12.8 7.8 14.2 9.4C15.1 10.5 13.5 11.5 13.5 11.5M10.4 11.2C9.2 10 11.2 8.7 10.6 6.4C12 7.8 10.4 9.2 11.4 10.5C12.2 11.5 11 12.2 11 12.2"
            stroke="#F89820"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M7.2 19.2C10.5 20.2 15.4 20 17.8 18.8M6.5 17.4C7.8 18.1 14.8 18.4 17.9 17.3C19 16.9 19.4 15.6 18.3 15.2"
            stroke="#5382A1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'vite': {
      const gradBg = `vite-bg-${uid}`;
      const gradBolt = `vite-bolt-${uid}`;
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradBg} x1="2" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#41D1FF" />
              <stop offset="1" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id={gradBolt} x1="11" y1="3" x2="14" y2="19" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFEA83" />
              <stop offset="1" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path
            d="M21.4 5.3 12.5 21.1a.6.6 0 0 1-1 0L2.6 5.3a.6.6 0 0 1 .6-.9l8.8 1.6a.6.6 0 0 0 .2 0l8.6-1.6a.6.6 0 0 1 .6.9Z"
            fill={`url(#${gradBg})`}
          />
          <path
            d="M15.7 3 9.7 4.2a.3.3 0 0 0-.2.3L9 11.4a.3.3 0 0 0 .4.3l1.7-.4c.2 0 .4.1.3.4l-.5 2.5c0 .2.2.4.4.3l1.1-.3c.2-.1.4.1.3.4l-.8 3.9c0 .3.4.4.5.1L16.8 9c.1-.2-.1-.5-.3-.4l-1.8.3c-.2.1-.4-.1-.3-.4l1.5-5.1a.3.3 0 0 0-.2-.4Z"
            fill={`url(#${gradBolt})`}
          />
        </svg>
      );
    }

    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.2l5.2-1.4L18.4 4.4H12Z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.2 2H9.7l.2 2h6.2l-.5 5.3L12 17.8l-3.6-1-.2-2.6h2l.1 1.3 1.7.5 1.7-.5.2-2.2H7.9l-.4-5.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.2l5.2-1.4L18.4 4.4H12Z" fill="#33A9DC" />
          <path
            d="M7.6 7.5h8.8l-.2 2h-6.4l.2 2h6l-.5 5.3L12 17.8l-3.5-1-.2-2.5h2l.1 1.2 1.6.5 1.7-.5.2-2.2H8l-.4-5.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'fastapi':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M12.8 5.5 7.7 13h4l-.6 5.5L16.3 11h-4l.5-5.5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'springboot':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z"
            fill="#6DB33F"
          />
          <path d="M12 7v5.5M12 16.2a4.2 4.2 0 1 1 3-7.1" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'api':
      return <Server size={size} strokeWidth={1.85} color="#38BDF8" aria-hidden="true" />;

    case 'mysql':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#4479A1" />
          <path
            d="M4.5 6.2v5.4c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.2"
            stroke="#4479A1"
            strokeWidth="1.7"
          />
          <path
            d="M4.5 11.6v5.4c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-5.4"
            stroke="#F29111"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'redis':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4 20 8l-8 4-8-4 8-4Z" fill="#DC382D" />
          <path d="m4 12 8 4 8-4" stroke="#DC382D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m4 16 8 4 8-4" stroke="#A41E11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'postgres':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#336791" />
          <path
            d="M4.5 6.2v10.8c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.2"
            stroke="#336791"
            strokeWidth="1.7"
          />
          <path
            d="M4.5 11.6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"
            stroke="#6BA5D6"
            strokeWidth="1.6"
          />
        </svg>
      );

    case 'ai':
      return <BrainCircuit size={size} strokeWidth={1.85} color="#A855F7" aria-hidden="true" />;

    case 'ml':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#F7931E" />
          <rect x="10.2" y="8" width="3.5" height="12" rx="1" fill="#3499CD" />
          <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill="#F7931E" />
        </svg>
      );

    case 'llm':
    case 'ollama':
      return <Cpu size={size} strokeWidth={1.85} color="#C4B5FD" aria-hidden="true" />;

    case 'gemini': {
      const geminiGrad = `gemini-${uid}`;
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={geminiGrad} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4" />
              <stop offset="0.5" stopColor="#9B72CB" />
              <stop offset="1" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.5C12.8 7.6 16.4 11.2 21.5 12C16.4 12.8 12.8 16.4 12 21.5C11.2 16.4 7.6 12.8 2.5 12C7.6 11.2 11.2 7.6 12 2.5Z"
            fill={`url(#${geminiGrad})`}
          />
        </svg>
      );
    }

    case 'vision':
      return <Eye size={size} strokeWidth={1.85} color="#22D3EE" aria-hidden="true" />;

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.8 11.3 12.7 3.2a1 1 0 0 0-1.4 0L9.6 4.9l2.1 2.1a1.2 1.2 0 0 1 1.5 1.5l2 2a1.2 1.2 0 1 1-.7.7l-1.9-1.9v5a1.2 1.2 0 1 1-1 0V9.1a1.2 1.2 0 0 1-.6-1.6L8.9 5.5 3.2 11.2a1 1 0 0 0 0 1.4l8.1 8.1a1 1 0 0 0 1.4 0l8.1-8.1a1 1 0 0 0 0-1.3Z"
            fill="#F05032"
          />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.47 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10.5 6.5h2.2v2.2h-2.2V6.5Zm-3 3h2.2v2.2H7.5V9.5Zm3 0h2.2v2.2h-2.2V9.5Zm3 0h2.2v2.2h-2.2V9.5Zm-9 3h2.2v2.2H4.5v-2.2Zm3 0h2.2v2.2H7.5v-2.2Zm3 0h2.2v2.2h-2.2v-2.2Zm3 0h2.2v2.2h-2.2v-2.2Zm5.7-.9c-.5-.4-1.6-.6-2.4-.3-.1-.9-.7-1.6-1.4-2.1l-.3-.2-.2.3c-.4.7-.5 1.7-.2 2.4.1.4.4.7.7 1-.5.2-1 .3-1.6.3H2.6l-.1.5c-.2 1.7.3 3.4 1.4 4.6 1.2 1.3 3 2 5.2 2 4.8 0 8.4-2.2 10.1-6.2.7 0 2.1 0 2.9-1.4l.1-.2-.2-.2c-.3-.2-.8-.3-1.2-.5Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 2.5A3 3 0 0 0 8.5 8.5H12V2.5H8.5Z" fill="#F24E1E" />
          <path d="M12 2.5V8.5H15.5A3 3 0 1 0 15.5 2.5H12Z" fill="#FF7262" />
          <path d="M8.5 8.5A3 3 0 0 0 8.5 14.5H12V8.5H8.5Z" fill="#A259FF" />
          <circle cx="15" cy="11.5" r="3" fill="#1ABCFE" />
          <path d="M8.5 14.5A3 3 0 1 0 12 17.5V14.5H8.5Z" fill="#0ACF83" />
        </svg>
      );

    case 'framer':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 3H19V9H12L5 3Z" fill="#0099FF" />
          <path d="M5 9H12L19 15H5V9Z" fill="#0066FF" />
          <path d="M5 15H12V21L5 15Z" fill="#0044CC" />
        </svg>
      );

    case 'vscode':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M17.5 2.6 8.8 10.5 4.9 7.6 3.2 8.5v7l1.7.9 3.9-2.9 8.7 7.9 3.3-1.6V4.2l-3.3-1.6Zm-.5 4.8v9.2L11.2 12 17 7.4Z"
            fill="#007ACC"
          />
        </svg>
      );
  }
};
