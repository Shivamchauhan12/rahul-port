import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();
  const { name, contact } = portfolioData;

  const links = [
    { icon: Github, href: contact.socialLinks.github, label: 'GitHub' },
    { icon: Linkedin, href: contact.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${contact.email}`, label: 'Email' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 mt-auto w-full border-t border-[var(--edge-2)] bg-bg-sub/70 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <p className="text-xs text-text-muted font-mono uppercase tracking-widest">
            Portfolio // <span className="text-text-base font-bold">{name}</span>
          </p>
          <p className="text-[11px] text-text-muted/80 font-mono">
            &copy; {year} {name}. Full-Stack, AI/GenAI, Agentic AI &amp; Cloud.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'Email' ? undefined : '_blank'}
                rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                className="p-2.5 rounded-xl surface-interactive text-text-muted hover:text-accent"
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-2.5 rounded-xl surface-interactive text-text-muted hover:text-accent cursor-pointer ml-1"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
