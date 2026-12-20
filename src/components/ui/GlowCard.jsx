import { motion } from 'framer-motion';

export default function GlowCard({
  children,
  className = '',
  hover = true,
  glowColor = 'primary',
  variant = 'premium',
  onClick,
}) {
  const glowMap = {
    primary: 'hover:shadow-[0_0_30px_rgba(143,16,183,0.18)] hover:border-primary/45',
    secondary: 'hover:shadow-[0_0_30px_rgba(3,163,165,0.18)] hover:border-secondary/45',
    accent: 'hover:shadow-[0_0_30px_rgba(12,251,255,0.18)] hover:border-accent/45',
  };

  const variantMap = {
    premium: 'glass-premium',
    dark: 'glass-premium-dark',
    panel: 'glass-panel',
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className={`${variantMap[variant] || variantMap.premium} p-6 rounded-2xl relative overflow-hidden transition-colors duration-300 ${
        hover ? `${glowMap[glowColor] || glowMap.primary}` : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
}
