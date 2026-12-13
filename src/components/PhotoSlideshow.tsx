import { motion } from 'framer-motion';

const LANTERNS = [
  { id: 1, x: '10%', y: '18%', size: 18, delay: 0, duration: 9 },
  { id: 2, x: '22%', y: '10%', size: 14, delay: 1.5, duration: 11 },
  { id: 3, x: '74%', y: '14%', size: 20, delay: 0.8, duration: 10 },
  { id: 4, x: '86%', y: '24%', size: 14, delay: 2.2, duration: 12 },
  { id: 5, x: '34%', y: '26%', size: 12, delay: 3, duration: 13 },
  { id: 6, x: '62%', y: '8%', size: 16, delay: 1.2, duration: 9.5 },
];

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: `${(i * 7.3 + 4) % 96}%`,
  delay: (i * 0.9) % 7,
  duration: 10 + (i % 5) * 2,
  size: 8 + (i % 4) * 3,
}));

const PhotoSlideshow = () => {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, #5b3773 0%, #3b2250 45%, #241336 100%)',
      }}
    >
      {/* Warm twilight horizon glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, hsla(330, 58%, 68%, 0.42) 0%, hsla(28, 75%, 72%, 0.18) 40%, transparent 75%)',
        }}
      />

      {/* Ambient bokeh orbs */}
      <motion.div
        className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-purple-400/20 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-28 w-[30rem] h-[30rem] rounded-full bg-rose-400/20 blur-3xl"
        animate={{ x: [0, -35, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-amber-300/15 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Crescent Moon */}
      <motion.div
        className="absolute top-12 right-[12%] sm:right-[18%] pointer-events-none opacity-80"
        animate={{ y: [0, -6, 0], opacity: [0.75, 0.95, 0.75] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-[0_0_16px_rgba(255,230,180,0.65)]">
          <path
            d="M32 6C21.5 6 13 14.5 13 25C13 35.5 21.5 44 32 44C35.2 44 38.2 43.2 40.8 41.8C32.4 40.4 26 33.4 26 25C26 16.6 32.4 9.6 40.8 8.2C38.2 6.8 35.2 6 32 6Z"
            fill="#FFE8B5"
          />
        </svg>
      </motion.div>

      {/* Glowing Golden-Winged Fairy */}
      <motion.div
        className="absolute top-24 left-[8%] sm:left-[14%] pointer-events-none"
        animate={{
          y: [0, -14, 4, -8, 0],
          x: [0, 14, 6, -6, 0],
          rotate: [-2, 3, -1, 2, -2],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative">
          <div className="absolute -inset-3 rounded-full bg-amber-200/25 blur-xl" />
          <svg
            viewBox="0 0 64 64"
            className="relative w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_0_14px_rgba(255,220,160,0.75)]"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fairyWing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f9a8d4" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#e9d5ff" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#fde68a" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="fairyDress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            {/* Shimmering Wings */}
            <path d="M28 28 C14 14, 6 20, 12 30 C16 36, 24 34, 28 31 Z" fill="url(#fairyWing)" />
            <path d="M27 32 C16 36, 14 44, 22 44 C26 44, 28 38, 28 34 Z" fill="url(#fairyWing)" />
            {/* Fairy Silhouette & Dress */}
            <circle cx="33" cy="20" r="4" fill="#fde68a" />
            <path d="M31 25 L36 25 L41 44 L27 44 Z" fill="url(#fairyDress)" />
            {/* Wand & Glowing Star */}
            <path d="M36 27 L49 18" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M51 12 L52.5 16.5 L57 18 L52.5 19.5 L51 24 L49.5 19.5 L45 18 L49.5 16.5 Z"
              fill="#fef08a"
            />
          </svg>
        </div>
      </motion.div>

      {/* Floating Sky Lanterns */}
      {LANTERNS.map((l) => (
        <motion.div
          key={l.id}
          className="absolute pointer-events-none"
          style={{ left: l.x, top: l.y }}
          animate={{
            y: [0, -24, 0],
            x: [0, 8, -6, 0],
            opacity: [0.65, 0.95, 0.65],
          }}
          transition={{
            duration: l.duration,
            delay: l.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div
            className="rounded-t-full rounded-b-sm bg-gradient-to-b from-amber-200 via-orange-300 to-amber-500"
            style={{
              width: l.size,
              height: l.size * 1.35,
              boxShadow: '0 0 18px 4px rgba(255, 190, 110, 0.55)',
            }}
          />
        </motion.div>
      ))}

      {/* Drifting Pastel Petals */}
      {PETALS.map((p) => (
        <motion.div
          key={p.id}
          className="absolute -top-6 rounded-full bg-gradient-to-br from-rose-200/70 to-purple-300/60 pointer-events-none"
          style={{
            left: p.x,
            width: p.size,
            height: p.size * 0.65,
            borderRadius: '60% 40% 60% 40%',
          }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, 35, -25, 20],
            rotate: [0, 180, 360],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Subtle Fairytale Castle Silhouette at bottom right */}
      <svg
        viewBox="0 0 400 180"
        className="absolute bottom-0 right-0 w-72 sm:w-96 md:w-[28rem] text-[#1b0e29]/45 pointer-events-none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 180 L40 160 L85 168 L130 140 L155 150 L165 110 L175 110 L175 85 L182 65 L189 85 L189 115 L205 115 L212 75 L220 40 L228 75 L235 115 L252 115 L252 88 L260 68 L268 88 L268 125 L290 125 L298 92 L305 125 L325 135 L350 148 L400 165 L400 180 Z" />
      </svg>

      {/* Soft Pink Rose & Lavender Corner Florals (Bottom Left) */}
      <svg
        viewBox="0 0 260 220"
        className="absolute -bottom-4 -left-4 w-48 sm:w-64 md:w-72 opacity-85 pointer-events-none drop-shadow-[0_8px_24px_rgba(30,10,45,0.45)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="roseGrad1" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffc2d6" />
            <stop offset="60%" stopColor="#e57ca3" />
            <stop offset="100%" stopColor="#a8436c" />
          </radialGradient>
          <radialGradient id="roseGrad2" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffd6e5" />
            <stop offset="65%" stopColor="#ea8fb1" />
            <stop offset="100%" stopColor="#b54e77" />
          </radialGradient>
        </defs>
        {/* Leaves */}
        <path d="M20 200 Q60 120 130 140 Q85 185 20 200 Z" fill="#4f6d5a" opacity="0.75" />
        <path d="M70 210 Q125 155 190 185 Q130 215 70 210 Z" fill="#5e7f69" opacity="0.7" />
        {/* Lavender sprigs */}
        <path d="M45 160 Q38 90 52 35" stroke="#6c5b8e" strokeWidth="2.5" strokeLinecap="round" />
        {[45, 62, 80, 98, 116].map((y, idx) => (
          <g key={y}>
            <ellipse cx={48 - (idx % 2) * 5} cy={y} rx="5" ry="7" fill="#c084fc" opacity="0.85" />
            <ellipse cx={54 + (idx % 2) * 4} cy={y + 6} rx="4.5" ry="6.5" fill="#d8b4fe" opacity="0.8" />
          </g>
        ))}
        {/* Roses */}
        <circle cx="72" cy="175" r="42" fill="url(#roseGrad1)" />
        <path d="M52 168 Q72 148 92 168 Q72 192 52 168 Z" fill="#ffdae7" opacity="0.55" />
        <circle cx="132" cy="195" r="34" fill="url(#roseGrad2)" />
        <path d="M116 190 Q132 175 148 190 Q132 208 116 190 Z" fill="#ffe6ef" opacity="0.55" />
        <circle cx="28" cy="198" r="30" fill="url(#roseGrad2)" />
      </svg>
    </div>
  );
};

export default PhotoSlideshow;
