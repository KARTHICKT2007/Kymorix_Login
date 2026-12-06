import { motion } from 'framer-motion';
import { getPasswordStrength } from '../utils/passwordStrength';

const STRENGTH_META = [
  { label: 'Too weak', color: 'bg-rose-500', text: 'text-rose-400' },
  { label: 'Weak', color: 'bg-rose-500', text: 'text-rose-400' },
  { label: 'Fair', color: 'bg-amber-400', text: 'text-amber-300' },
  { label: 'Good', color: 'bg-violet-400', text: 'text-violet-300' },
  { label: 'Strong', color: 'bg-emerald-400', text: 'text-emerald-300' },
];

export function PasswordStrength({ password }) {
  if (!password) return null;

  const score = getPasswordStrength(password);
  const meta = STRENGTH_META[score];

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
      className="space-y-1.5 px-0.5 pt-1"
    >
      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((level) => {
          const active = score >= level;
          return (
            <div
              key={level}
              className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]"
            >
              <motion.div
                className={`h-full rounded-full ${active ? meta.color : 'bg-transparent'}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: active ? 1 : 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-400">
          Use 8+ chars, uppercase, number &amp; symbol
        </span>
        <span className={`font-semibold ${meta.text}`}>{meta.label}</span>
      </div>
    </motion.div>
  );
}
