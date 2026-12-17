import {
  Bot,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  NotebookPen,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';

export function GithubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export function LinkedinIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

/**
 * Renders crisp brand-inspired SVG icons or semantic Lucide icons for technologies.
 */
export function TechIcon({ iconKey, className = 'w-5 h-5' }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.2 3.8 8.2 3.8v2h3.9v.7H6.5S4 6.2 4 9.8s2.2 3.5 2.2 3.5h1.3v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2Zm-2.1 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#38BDF8"
          />
          <path
            d="M12.1 22c4.1 0 3.7-1.8 3.7-1.8v-2h-3.9v-.7h5.6s2.5.3 2.5-3.3-2.2-3.5-2.2-3.5h-1.3v1.7s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.3S8 22 12.1 22Zm2.1-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FACC15"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#22D3EE" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#22D3EE"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#22D3EE"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#FACC15" />
          <path
            d="M10.5 14.8c0 1.7-.9 2.6-2.4 2.6-.9 0-1.6-.4-2-1l1.2-.8c.2.4.5.6.8.6.5 0 .8-.2.8-1V10h1.6v4.8Zm5.9.8c0 1.2-1 2-2.6 2-1.4 0-2.3-.6-2.8-1.5l1.3-.8c.3.5.8.9 1.5.9.6 0 1-.2.9-.7 0-.4-.4-.6-1.2-.9l-.5-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.1.9-1.9 2.3-1.9 1.1 0 1.9.4 2.4 1.2l-1.2.8c-.3-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.6 0 .4.3.6 1.1.9l.5.2c1.3.5 2 1.1 2 2.1Z"
            fill="#0F172A"
          />
        </svg>
      );

    case 'mysql':
    case 'workbench':
      return <Database className={`${className} text-[#22D3EE]`} />;

    case 'sql':
      return <Table2 className={`${className} text-[#38BDF8]`} />;

    case 'html':
      return <FileCode2 className={`${className} text-[#FB923C]`} />;

    case 'css':
      return <Palette className={`${className} text-[#60A5FA]`} />;

    case 'flask':
      return <Flame className={`${className} text-[#E2E8F0]`} />;

    case 'django':
      return <Server className={`${className} text-[#34D399]`} />;

    case 'nodejs':
      return <Cpu className={`${className} text-[#4ADE80]`} />;

    case 'express':
      return <Terminal className={`${className} text-[#CBD5E1]`} />;

    case 'api':
      return <Globe className={`${className} text-[#22D3EE]`} />;

    case 'numpy':
      return <Braces className={`${className} text-[#38BDF8]`} />;

    case 'pandas':
      return <Layers className={`${className} text-[#A78BFA]`} />;

    case 'ai':
      return <Bot className={`${className} text-[#22D3EE]`} />;

    case 'vscode':
      return <Code2 className={`${className} text-[#3B82F6]`} />;

    case 'antigravity':
      return <Sparkles className={`${className} text-[#A78BFA]`} />;

    case 'github':
      return <GitBranch className={`${className} text-[#F8FAFC]`} />;

    case 'jupyter':
      return <NotebookPen className={`${className} text-[#FB923C]`} />;

    case 'colab':
      return <Code2 className={`${className} text-[#FACC15]`} />;

    case 'postman':
      return <Send className={`${className} text-[#F97316]`} />;

    case 'layers':
      return <Layers className={`${className} text-[#22D3EE]`} />;

    case 'database':
      return <Database className={`${className} text-[#8B5CF6]`} />;

    case 'shield':
      return <ShieldCheck className={`${className} text-[#34D399]`} />;

    default:
      return <Wrench className={`${className} text-[#94A3B8]`} />;
  }
}
