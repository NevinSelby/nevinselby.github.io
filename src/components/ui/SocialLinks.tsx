import { Github, Instagram, Linkedin } from 'lucide-react';
import { data } from '@/content/data';

// lucide has no X logo, so this is the X mark drawn inline.
export const XIcon = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
);

const { profile } = data;

const socialLinks = [
    { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
    { label: 'GitHub', href: profile.github, Icon: Github },
    { label: 'X (@nevin_selby)', href: profile.social.x, Icon: XIcon },
    { label: 'Instagram (@nevinselby)', href: profile.social.instagram, Icon: Instagram },
];

export const SocialLinks = ({ iconClassName = 'w-6 h-6', className = '' }: { iconClassName?: string; className?: string }) => (
    <div className={`flex items-center gap-5 ${className}`}>
        {socialLinks.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
                className="text-gray-400 hover:text-primary transition-colors">
                <Icon className={iconClassName} />
            </a>
        ))}
    </div>
);
