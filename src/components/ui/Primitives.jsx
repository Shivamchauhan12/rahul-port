import { motion } from 'framer-motion';

export function FloatingBadge({ label, color = 'accent' }) {
  const colorMap = {
    primary: 'border-primary/50 text-primary bg-primary/5 shadow-[0_0_15px_rgba(143,16,183,0.15)]',
    secondary: 'border-secondary/50 text-secondary bg-secondary/5 shadow-[0_0_15px_rgba(3,163,165,0.15)]',
    accent: 'border-accent/50 text-accent bg-accent/5 shadow-[0_0_15px_rgba(12,251,255,0.15)]',
  };

  const dotMap = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    accent: 'bg-accent',
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-wider select-none ${colorMap[color]}`}
    >
      <span>{label}</span>
      <span className={`w-1.5 h-1.5 rounded-full animate-ping ${dotMap[color]}`} />
    </div>
  );
}

export function TechPill({ label }) {
  return (
    <span className="px-2.5 py-1 rounded bg-bg-sub/70 border border-border-base/30 text-[10px] font-mono text-text-muted hover:text-accent hover:border-accent/40 transition duration-300 uppercase tracking-wide">
      {label}
    </span>
  );
}

export function ActionButton({
  children,
  onClick,
  href,
  download,
  target,
  rel,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition duration-300 select-none cursor-pointer';

  const variants = {
    primary:
      'text-[#0c0f15] bg-accent font-bold hover:bg-accent/85 hover:shadow-[0_0_20px_rgba(12,251,255,0.45)] disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'text-text-base glass-premium border border-[var(--edge-2)] hover:border-primary/60 hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(143,16,183,0.2)] disabled:opacity-50 disabled:cursor-not-allowed',
    text: 'text-text-muted hover:text-accent font-semibold px-2 py-1 disabled:opacity-50 disabled:cursor-not-allowed',
  };

  const Tag = href ? 'a' : 'button';

  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`inline-flex ${className.includes('w-full') ? 'w-full' : 'w-full sm:w-auto'}`}
    >
      <Tag
        className={`${base} ${variants[variant]} ${className}`}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        type={href ? undefined : type}
        disabled={href ? undefined : disabled}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
