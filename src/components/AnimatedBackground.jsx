import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 1, x: '8%', y: '18%', size: 2.5, duration: 9, delay: 0, opacity: 0.55 },
  { id: 2, x: '19%', y: '72%', size: 2, duration: 12, delay: 1.5, opacity: 0.4 },
  { id: 3, x: '31%', y: '28%', size: 3, duration: 10, delay: 0.8, opacity: 0.5 },
  { id: 4, x: '42%', y: '84%', size: 2, duration: 13, delay: 2.2, opacity: 0.35 },
  { id: 5, x: '54%', y: '14%', size: 2.5, duration: 11, delay: 1.1, opacity: 0.45 },
  { id: 6, x: '67%', y: '62%', size: 2, duration: 14, delay: 0.4, opacity: 0.4 },
  { id: 7, x: '78%', y: '22%', size: 3, duration: 9.5, delay: 2.8, opacity: 0.55 },
  { id: 8, x: '88%', y: '78%', size: 2, duration: 11.5, delay: 1.9, opacity: 0.45 },
  { id: 9, x: '14%', y: '48%', size: 1.8, duration: 13.5, delay: 3.1, opacity: 0.35 },
  { id: 10, x: '61%', y: '41%', size: 2.2, duration: 10.5, delay: 0.6, opacity: 0.4 },
  { id: 11, x: '92%', y: '44%', size: 2.5, duration: 12.5, delay: 2.0, opacity: 0.5 },
  { id: 12, x: '26%', y: '90%', size: 2, duration: 11, delay: 1.2, opacity: 0.35 },
];

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#06050e]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 20%, rgba(76, 29, 149, 0.28), transparent 65%), radial-gradient(ellipse 70% 55% at 85% 80%, rgba(91, 33, 182, 0.22), transparent 65%)',
        }}
      />

      <motion.div
        className="absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full opacity-40 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, rgba(76, 29, 149, 0.1) 70%, transparent 100%)',
        }}
        animate={{
          x: [0, 45, -20, 0],
          y: [0, 35, 65, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute -bottom-40 right-[-8%] h-[580px] w-[580px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, rgba(109, 40, 217, 0.14) 65%, transparent 100%)',
        }}
        animate={{
          x: [0, -50, 25, 0],
          y: [0, -40, -15, 0],
          scale: [1, 0.94, 1.07, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute left-[42%] top-[35%] h-[360px] w-[360px] rounded-full opacity-20 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(217, 70, 239, 0.45) 0%, rgba(99, 102, 241, 0.12) 70%, transparent 100%)',
        }}
        animate={{
          x: [0, 30, -35, 0],
          y: [0, -30, 25, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167, 139, 250, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(167, 139, 250, 0.12) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-violet-300"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 10px rgba(192, 132, 252, 0.75)',
          }}
          initial={{ opacity: p.opacity * 0.4, y: 0 }}
          animate={{
            y: [-14, 14, -14],
            opacity: [p.opacity * 0.35, p.opacity, p.opacity * 0.35],
            scale: [0.9, 1.2, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
