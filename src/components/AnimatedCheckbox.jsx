import { motion } from 'framer-motion';
import { useId } from 'react';

export function AnimatedCheckbox({ checked, onChange, label }) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className="group inline-flex cursor-pointer items-start gap-2.5 select-none"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <motion.span
        whileTap={{ scale: 0.88 }}
        className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-200 ${
          checked
            ? 'border-violet-400 bg-gradient-to-br from-violet-500 to-purple-600 shadow-[0_0_12px_rgba(139,92,246,0.45)]'
            : 'border-white/20 bg-[#120d24] group-hover:border-violet-400/50'
        }`}
      >
        <svg
          viewBox="0 0 14 14"
          fill="none"
          className="h-3 w-3 text-white"
          aria-hidden="true"
        >
          <motion.path
            d="M2.5 7.2L5.5 10.2L11.5 3.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          />
        </svg>
      </motion.span>
      <span className="text-xs leading-relaxed text-slate-300/90 group-hover:text-slate-200 transition-colors">
        {label}
      </span>
    </label>
  );
}
