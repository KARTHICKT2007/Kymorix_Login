import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

export function FloatingInput({
  label,
  icon,
  error,
  isPassword = false,
  value,
  defaultValue,
  onFocus,
  onBlur,
  onChange,
  onAnimationStart,
  className = '',
  type = 'text',
  ...props
}) {
  const id = useId();
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isAutofilled, setIsAutofilled] = useState(false);

  const hasValue =
    (typeof value === 'string' && value.length > 0) ||
    (typeof defaultValue === 'string' && defaultValue.length > 0);
  const isFloating = focused || hasValue || isAutofilled;

  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  useEffect(() => {
    const syncAutofill = () => {
      const el = inputRef.current;
      if (!el) return;
      let matched = false;
      try {
        matched = el.matches(':-webkit-autofill');
      } catch {
        matched = false;
      }
      if (matched || el.value.length > 0) {
        setIsAutofilled(true);
      }
    };

    syncAutofill();
    const timer = window.setTimeout(syncAutofill, 120);
    return () => window.clearTimeout(timer);
  }, []);

  function handleAnimationStart(e) {
    if (e.animationName === 'onAutoFillStart') {
      setIsAutofilled(true);
    } else if (e.animationName === 'onAutoFillCancel') {
      setIsAutofilled(false);
    }
    onAnimationStart?.(e);
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <motion.div
          className="pointer-events-none absolute -inset-[1px] rounded-xl"
          animate={{
            opacity: focused ? 1 : 0,
            boxShadow: error
              ? '0 0 0 1px rgba(244, 63, 94, 0.65), 0 0 20px rgba(244, 63, 94, 0.16)'
              : '0 0 0 1px rgba(167, 139, 250, 0.7), 0 0 22px rgba(139, 92, 246, 0.22)',
          }}
          transition={{ duration: 0.2 }}
        />

        <div
          className={`relative flex h-[52px] items-center overflow-hidden rounded-xl border transition-colors duration-200 ${
            error
              ? 'border-rose-500/60 bg-[#150c24]/90'
              : focused
                ? 'border-violet-400/60 bg-[#130e26]'
                : 'border-white/[0.09] bg-[#0f0b1e]/85 hover:border-violet-400/30'
          }`}
        >
          {icon && (
            <span
              className={`ml-3.5 flex shrink-0 items-center justify-center transition-colors duration-200 ${
                error
                  ? 'text-rose-400'
                  : focused
                    ? 'text-violet-300'
                    : 'text-slate-400'
              }`}
            >
              {icon}
            </span>
          )}

          <div className="relative flex-1 h-full">
            <motion.label
              htmlFor={id}
              initial={false}
              animate={{
                y: isFloating ? 6 : 17,
                scale: isFloating ? 0.78 : 1,
                color: error
                  ? '#fda4af'
                  : focused
                    ? '#c4b5fd'
                    : '#94a3b8',
              }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className={`pointer-events-none absolute ${
                icon ? 'left-3' : 'left-4'
              } top-0 z-10 max-w-[calc(100%-1rem)] select-none truncate whitespace-nowrap text-[13px] font-medium leading-none sm:text-sm`}
            >
              {label}
            </motion.label>

            <input
              ref={inputRef}
              id={id}
              type={inputType}
              value={value}
              defaultValue={defaultValue}
              onAnimationStart={handleAnimationStart}
              onChange={(e) => {
                if (e.target.value.length === 0) {
                  let stillAutofilled = false;
                  try {
                    stillAutofilled = e.currentTarget.matches(':-webkit-autofill');
                  } catch {
                    stillAutofilled = false;
                  }
                  if (!stillAutofilled) {
                    setIsAutofilled(false);
                  }
                }
                onChange?.(e);
              }}
              onFocus={(e) => {
                setFocused(true);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                setFocused(false);
                if (e.currentTarget.value.length > 0) {
                  setIsAutofilled(true);
                }
                onBlur?.(e);
              }}
              className={`h-full w-full rounded-lg bg-transparent ${
                icon ? 'pl-3' : 'pl-4'
              } ${isPassword ? 'pr-11' : 'pr-4'} pt-5 pb-1.5 text-sm text-slate-100 outline-none placeholder:text-transparent`}
              {...props}
            />
          </div>

          {isPassword && (
            <motion.button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-violet-500/15 hover:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
            >
              <AnimatePresence mode="wait" initial={false}>
                {showPassword ? (
                  <motion.span
                    key="eye-off"
                    initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 15, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    <EyeOff className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="eye"
                    initial={{ opacity: 0, rotate: 15, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -15, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Eye className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-1.5 pl-1 text-xs font-medium text-rose-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
