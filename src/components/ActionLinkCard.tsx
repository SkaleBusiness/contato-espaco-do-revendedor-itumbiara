import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export type ActionVariant = 'primary' | 'whatsapp' | 'location';

interface ActionLinkCardProps {
  href: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  variant: ActionVariant;
  delay?: number;
}

const variantStyles: Record<
  ActionVariant,
  {
    container: string;
    iconBox: string;
    arrowBox: string;
    subtitle: string;
    glow: string;
  }
> = {
  primary: {
    container:
      'bg-gradient-to-r from-[#D83292] via-[#B4245C] to-[#981B32] border-white/35 hover:border-white/55 shadow-[0_14px_34px_-8px_rgba(216,50,146,0.58)] hover:shadow-[0_18px_40px_-6px_rgba(216,50,146,0.72)]',
    iconBox:
      'bg-white/20 border-white/30 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]',
    arrowBox:
      'bg-white/15 border-white/25 text-white group-hover:bg-white/25',
    subtitle: 'text-white/92',
    glow: 'from-white/20 via-white/5 to-transparent',
  },
  whatsapp: {
    container:
      'bg-gradient-to-r from-[#006B63]/90 via-[#00866E]/85 to-[#00A878]/82 backdrop-blur-xl border-[#00A878]/50 hover:border-[#34D399]/75 shadow-[0_12px_30px_-8px_rgba(0,168,120,0.42)] hover:shadow-[0_16px_36px_-6px_rgba(0,168,120,0.56)]',
    iconBox:
      'bg-white/15 border-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]',
    arrowBox:
      'bg-white/12 border-white/20 text-white/95 group-hover:bg-white/22',
    subtitle: 'text-white/88',
    glow: 'from-[#00A878]/25 via-transparent to-transparent',
  },
  location: {
    container:
      'bg-white/[0.09] hover:bg-white/[0.14] backdrop-blur-xl border-white/22 hover:border-[#D83292]/60 shadow-[0_12px_30px_-10px_rgba(89,53,78,0.55)] hover:shadow-[0_16px_36px_-8px_rgba(216,50,146,0.35)]',
    iconBox:
      'bg-gradient-to-br from-[#D83292]/30 to-[#59354E]/55 border-white/22 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]',
    arrowBox:
      'bg-white/10 border-white/18 text-white/90 group-hover:bg-white/18 group-hover:text-white',
    subtitle: 'text-white/82',
    glow: 'from-[#D83292]/18 via-[#59354E]/10 to-transparent',
  },
};

export function ActionLinkCard({
  href,
  title,
  subtitle,
  icon,
  variant,
  delay = 0,
}: ActionLinkCardProps) {
  const styles = variantStyles[variant];

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative flex w-full min-h-[78px] items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-[border-color,box-shadow,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:ring-offset-2 focus-visible:ring-offset-[#261227] ${styles.container}`}
    >
      {/* Top specular inner highlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${styles.glow} opacity-80`}
      />

      {/* Discreet luminous sweep on primary CTA */}
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="animate-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      )}

      {/* Icon container */}
      <span
        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-[1.04] ${styles.iconBox}`}
      >
        {icon}
      </span>

      {/* Copy */}
      <span className="relative z-10 flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] sm:text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-white">
          {title}
        </span>
        <span
          className={`mt-0.5 text-[12.5px] font-normal leading-snug ${styles.subtitle}`}
        >
          {subtitle}
        </span>
      </span>

      {/* Discrete redirect indicator */}
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${styles.arrowBox}`}
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
      </span>
    </motion.a>
  );
}
