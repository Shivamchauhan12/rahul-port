export function SectionHeader({
  subtitle,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
}) {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`mb-12 flex flex-col select-none md:mb-16 ${alignClasses[align]} ${className}`}>
      {subtitle && (
        <h5 className="text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-accent mb-2.5 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          {subtitle}
        </h5>
      )}
      <h2 className="text-3xl md:text-5xl font-black text-text-base tracking-tight font-sans">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="text-xs md:text-sm text-text-muted mt-3 max-w-2xl leading-relaxed font-sans">
          {description}
        </p>
      )}
      <div className="w-16 h-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full mt-4 shadow-[0_0_8px_rgba(12,251,255,0.4)]" />
    </div>
  );
}

export default function SectionWrapper({
  id,
  children,
  className = '',
  containerClassName = '',
  spacing = 'default',
  variant = 'default',
  showTicks = true,
  style,
}) {
  const variantClasses = {
    default: 'bg-transparent',
    sub: 'bg-bg-sub/25 border-y border-border-base/15',
    dark: 'bg-bg-base',
  };

  const spacingClasses = {
    default: 'py-16 md:py-24',
    compact: 'py-12 md:py-16',
    none: '',
  };

  return (
    <section
      id={id}
      style={style}
      className={`relative isolate w-full overflow-x-clip px-6 sm:px-8 md:px-12 lg:px-20 xl:px-24 ${spacingClasses[spacing]} ${variantClasses[variant]} ${className}`}
    >
      {showTicks && (
        <>
          <div className="absolute inset-x-4 md:inset-x-8 top-4 md:top-6 flex justify-between pointer-events-none select-none text-[10px] font-mono text-border-base/50">
            <span>+ [0x00]</span>
            <span>[0x7F] +</span>
          </div>
          <div className="absolute inset-x-4 md:inset-x-8 bottom-4 md:bottom-6 flex justify-between pointer-events-none select-none text-[10px] font-mono text-border-base/30">
            <span>+ [EOF]</span>
            <span>[SYS_OK] +</span>
          </div>
        </>
      )}
      <div className={`max-w-7xl mx-auto w-full ${containerClassName}`}>{children}</div>
    </section>
  );
}
