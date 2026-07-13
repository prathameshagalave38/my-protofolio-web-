import * as Icons from 'lucide-react';
import { socialLinks } from '../data/socialLinks';

export default function SocialIcons({ size = 18, className = "" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} role="list">
      {socialLinks.map((link) => {
        const IconComponent = Icons[link.iconName];

        return (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            aria-label={link.tooltip}
            title={link.tooltip}
            className="text-slate-400 hover:text-sky-400 transition-colors transform hover:scale-115 duration-200"
            role="listitem"
          >
            {IconComponent ? <IconComponent size={size} /> : null}
          </a>
        );
      })}
    </div>
  );
}
