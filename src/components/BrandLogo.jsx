import { motion } from 'framer-motion';
import { useId } from 'react';

export function BrandLogo({ size = 'md' }) {
  const uid = useId().replace(/:/g, '');
  const leftGradId = `kymorix-k-left-${uid}`;
  const armGradId = `kymorix-k-arm-${uid}`;

  const iconSize = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const textSize = size === 'sm' ? 'text-lg' : 'text-[22px]';

  return (
    <motion.div
      className="inline-flex items-center gap-3 select-none"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`relative ${iconSize} flex items-center justify-center`}>
        <div className="absolute inset-0 rounded-full bg-violet-500/35 blur-md" />
        <div className="relative flex h-full w-full items-center justify-center rounded-full border border-violet-400/50 bg-gradient-to-br from-[#2a125c] via-[#13092b] to-[#080416] shadow-[0_0_20px_rgba(139,92,246,0.4),inset_0_1px_1px_rgba(255,255,255,0.28)]">
          <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
            <defs>
              <linearGradient id={leftGradId} x1="8" y1="7" x2="17" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e879f9" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#5b21b6" />
              </linearGradient>
              <linearGradient id={armGradId} x1="15" y1="7" x2="29" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f5d0fe" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#6d28d9" />
              </linearGradient>
            </defs>
            <path d="M9 9.5L14.5 7V29L9 26.5V9.5Z" fill={`url(#${leftGradId})`} />
            <path d="M15 18L24.5 7.5H28.5L19.5 18H15Z" fill={`url(#${armGradId})`} />
            <path d="M15 18H19.5L28.5 28.5H24.5L15 18Z" fill={`url(#${leftGradId})`} />
          </svg>
        </div>
      </div>

      <div className="flex flex-col">
        <span className={`font-display ${textSize} font-bold tracking-tight text-white leading-none`}>
          Kymorix
        </span>
        <span className="mt-1 text-[11px] font-medium tracking-[0.06em] text-violet-400">
          Identity Cloud
        </span>
      </div>
    </motion.div>
  );
}
