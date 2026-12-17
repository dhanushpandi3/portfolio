import { Mail } from 'lucide-react';
import { toast } from 'react-toastify';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './TechIcon';

export function SocialLinks({ size = 'md', showLabels = false, className = '' }) {
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const padding = showLabels
    ? 'px-3.5 py-2 rounded-xl gap-2'
    : size === 'sm'
    ? 'p-2.5 rounded-xl'
    : 'p-3 rounded-xl';

  const items = [
    {
      key: 'github',
      label: 'GitHub',
      href: personalInfo.socialLinks.github,
      icon: GithubIcon,
      placeholderNote:
        'GitHub URL placeholder — add your profile URL in src/data/portfolioData.js or VITE_GITHUB_URL.',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: personalInfo.socialLinks.linkedin,
      icon: LinkedinIcon,
      placeholderNote:
        'LinkedIn URL placeholder — add your profile URL in src/data/portfolioData.js or VITE_LINKEDIN_URL.',
    },
    {
      key: 'email',
      label: 'Email',
      href: personalInfo.socialLinks.email,
      icon: Mail,
      placeholderNote: '',
    },
  ];

  const handleClick = (e, item) => {
    if (!item.href) {
      e.preventDefault();
      toast.info(item.placeholderNote, { toastId: `placeholder-${item.key}` });
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        const isConfigured = Boolean(item.href);
        const isMail = item.key === 'email';

        return (
          <a
            key={item.key}
            href={isConfigured ? item.href : `#${item.key}-placeholder`}
            target={isConfigured && !isMail ? '_blank' : undefined}
            rel={isConfigured && !isMail ? 'noopener noreferrer' : undefined}
            onClick={(e) => handleClick(e, item)}
            aria-label={
              isConfigured
                ? item.label
                : `${item.label} (configurable placeholder)`
            }
            title={
              isConfigured
                ? item.label
                : `${item.label} (Configurable placeholder)`
            }
            className={`group inline-flex items-center justify-center ${padding} glass-card text-[#94A3B8] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]`}
          >
            <Icon className={`${iconSize} transition-transform duration-200 group-hover:scale-110`} />
            {showLabels && <span className="text-sm font-medium">{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
