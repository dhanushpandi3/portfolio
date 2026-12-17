export function BrandLogo({ showWordmark = true, size = 'md' }) {
  const iconDimension = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 group">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconDimension} shrink-0 drop-shadow-[0_4px_12px_rgba(37,99,235,0.35)] transition-transform duration-200 group-hover:scale-105`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brand-dp-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#111B30" />
            <stop offset="100%" stopColor="#080D1A" />
          </linearGradient>
          <linearGradient id="brand-dp-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="url(#brand-dp-bg)"
          stroke="url(#brand-dp-grad)"
          strokeWidth="2.5"
        />
        <path
          fill="#F8FAFC"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13 19h8.5c7.2 0 12 4.7 12 13s-4.8 13-12 13H13V19zm5.2 4.8v16.4h3.2c4.2 0 6.8-2.8 6.8-8.2s-2.6-8.2-6.8-8.2h-3.2z"
        />
        <path
          fill="#F8FAFC"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M36 19h9c5.1 0 8.5 3.1 8.5 7.9 0 4.8-3.4 7.9-8.5 7.9h-3.8V45H36V19zm5.2 4.7v6.5h3.5c2.2 0 3.6-1.2 3.6-3.25s-1.4-3.25-3.6-3.25h-3.5z"
        />
        <circle cx="49.5" cy="42.2" r="3" fill="#22D3EE" />
      </svg>

      {showWordmark && (
        <span className="font-heading text-xl font-bold tracking-tight text-[#F8FAFC]">
          DP<span className="text-[#22D3EE]">.</span>
        </span>
      )}
    </span>
  );
}
