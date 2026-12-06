import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

function FloatingCube({ size, className, duration, delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 60 66"
      width={size}
      height={size * 1.1}
      className={`pointer-events-none absolute drop-shadow-[0_10px_22px_rgba(124,58,237,0.45)] ${className}`}
      fill="none"
      animate={{ y: [-7, 7, -7], rotate: [-2, 3, -2] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M30 4L54 17.5L30 31L6 17.5L30 4Z"
        fill="rgba(168, 85, 247, 0.35)"
        stroke="rgba(216, 180, 254, 0.7)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6 17.5L30 31V60L6 46.5V17.5Z"
        fill="rgba(91, 33, 182, 0.55)"
        stroke="rgba(192, 132, 252, 0.55)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M54 17.5L30 31V60L54 46.5V17.5Z"
        fill="rgba(124, 58, 237, 0.45)"
        stroke="rgba(216, 180, 254, 0.6)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function IsometricVisual() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [7, -7]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-7, 7]), {
    stiffness: 120,
    damping: 20,
  });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-[280px] w-full items-center justify-center select-none xl:h-[300px]"
      style={{ perspective: 950 }}
    >
      <motion.div
        className="absolute h-56 w-56 rounded-full bg-violet-600/30 blur-[75px]"
        animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <FloatingCube size={40} className="left-6 bottom-10" duration={6.5} />
      <FloatingCube size={20} className="left-24 top-14 opacity-70" duration={5.2} delay={0.8} />
      <FloatingCube size={38} className="right-6 top-6" duration={7} delay={0.4} />
      <FloatingCube size={32} className="right-10 bottom-6 opacity-85" duration={6} delay={1.1} />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative flex items-center justify-center"
      >
        <motion.svg
          viewBox="0 0 380 280"
          className="h-[260px] w-[350px] drop-shadow-[0_24px_45px_rgba(124,58,237,0.45)]"
          fill="none"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <defs>
            <linearGradient id="shield-body" x1="130" y1="30" x2="250" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e879f9" stopOpacity="0.42" />
              <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#3b0764" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="shield-stroke" x1="125" y1="26" x2="255" y2="212" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fae8ff" />
              <stop offset="50%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="pedestal-glow" x1="100" y1="205" x2="280" y2="255" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#c084fc" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="lock-fill" x1="168" y1="92" x2="212" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ddd6fe" />
            </linearGradient>
          </defs>

          <ellipse cx="190" cy="228" rx="128" ry="32" stroke="rgba(167, 139, 250, 0.25)" strokeWidth="1.2" />
          <ellipse cx="190" cy="225" rx="94" ry="23" fill="rgba(76, 29, 149, 0.35)" stroke="url(#pedestal-glow)" strokeWidth="1.8" />
          <ellipse cx="190" cy="222" rx="64" ry="15" fill="rgba(168, 85, 247, 0.28)" stroke="rgba(233, 213, 255, 0.65)" strokeWidth="1.4" />
          <ellipse cx="190" cy="152" rx="145" ry="44" stroke="rgba(192, 132, 252, 0.45)" strokeWidth="1.2" />
          <ellipse cx="190" cy="152" rx="116" ry="33" stroke="rgba(167, 139, 250, 0.22)" strokeWidth="1" strokeDasharray="5 6" />

          <motion.circle cx="52" cy="146" r="3" fill="#f5d0fe" animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.3, 0.85] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.circle cx="326" cy="158" r="3.2" fill="#e879f9" animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.35, 0.9] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }} />
          <motion.circle cx="106" cy="184" r="2.4" fill="#c4b5fd" animate={{ opacity: [0.35, 0.95, 0.35] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }} />

          <motion.g animate={{ y: [-4, 4, -4] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M190 30L256 58V118C256 164 226 196 190 212C154 196 124 164 124 118V58L190 30Z" fill="url(#shield-body)" stroke="url(#shield-stroke)" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M190 42L244 65V117C244 156 219 183 190 198C161 183 136 156 136 117V65L190 42Z" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M175 112V100C175 91.7 181.7 85 190 85C198.3 85 205 91.7 205 100V112" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
            <rect x="166" y="110" width="48" height="40" rx="10" fill="url(#lock-fill)" />
            <circle cx="190" cy="127" r="4.2" fill="#4c1d95" />
            <path d="M188.2 129L187 139H193L191.8 129H188.2Z" fill="#4c1d95" />
          </motion.g>
        </motion.svg>
      </motion.div>
    </div>
  );
}
