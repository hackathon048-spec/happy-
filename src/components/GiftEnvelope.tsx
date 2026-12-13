import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GiftEnvelopeProps {
  onOpen: () => void;
}

const GiftEnvelope = ({ onOpen }: GiftEnvelopeProps) => {
  const handleOpen = () => {
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.55 },
      colors: ['#f4a7b9', '#c9a0dc', '#ffd97d', '#fff0e5', '#9d5fa8'],
    });
    onOpen();
  };

  return (
    <motion.section
      className="min-h-[82vh] flex flex-col items-center justify-center text-center px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      {/* Title */}
      <motion.h2
        className="font-script text-4xl sm:text-6xl text-amber-100 drop-shadow-[0_2px_18px_rgba(255,215,170,0.45)] mb-3"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
      >
        A Special Gift for You
      </motion.h2>

      {/* Subtle Golden Star Divider */}
      <div className="flex items-center gap-3 mb-10 text-amber-200/85">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-200/60" />
        <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow-[0_0_8px_rgba(255,220,130,0.8)]" aria-hidden="true">
          <path
            d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
            fill="#FDE68A"
          />
        </svg>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-200/60" />
      </div>

      {/* Interactive Sealed Envelope */}
      <motion.button
        type="button"
        onClick={handleOpen}
        aria-label="Open your birthday gift"
        className="group relative w-72 sm:w-96 h-48 sm:h-60 cursor-pointer focus:outline-none"
        whileHover={{ scale: 1.04, y: -4 }}
        whileTap={{ scale: 0.97 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Soft outer glow */}
        <div className="absolute -inset-4 rounded-3xl bg-amber-200/20 blur-2xl group-hover:bg-amber-200/35 transition-colors duration-300" />

        {/* Envelope Body */}
        <div
          className="relative w-full h-full rounded-xl overflow-hidden shadow-[0_22px_50px_rgba(15,6,26,0.65)] border border-amber-200/50"
          style={{
            background:
              'linear-gradient(145deg, #fdf1e6 0%, #f5dfd0 60%, #edd0c0 100%)',
          }}
        >
          {/* Left & Right side folds with soft warm shading */}
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <path d="M0 0 L200 132 L0 250 Z" fill="#f7e3d4" />
            <path d="M400 0 L200 132 L400 250 Z" fill="#efd4c3" />
          </svg>

          {/* Top Flap */}
          <svg
            viewBox="0 0 400 170"
            className="absolute top-0 left-0 w-full h-[58%] drop-shadow-[0_4px_10px_rgba(120,60,60,0.18)]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0 L400 0 L200 155 Z"
              fill="#fbe9dc"
              stroke="rgba(190,140,120,0.35)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Bottom Fold Line */}
          <svg
            viewBox="0 0 400 150"
            className="absolute bottom-0 left-0 w-full h-[52%]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 150 L200 18 L400 150 Z"
              fill="#f3d8c7"
              stroke="rgba(190,140,120,0.25)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Embossed Crimson-Plum Wax Seal */}
          <div className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-20">
            <div
              className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(80,14,38,0.55)] group-hover:scale-110 transition-transform duration-300"
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, #d45272 0%, #a3294b 52%, #6d1430 100%)',
              }}
            >
              {/* Outer wax rim highlight */}
              <div className="absolute inset-1 rounded-full border border-rose-200/25 shadow-[inset_0_2px_6px_rgba(60,8,24,0.65)]" />
              {/* Inner recessed stamp circle */}
              <div
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-[inset_0_2px_5px_rgba(55,6,22,0.7),0_1px_2px_rgba(255,200,215,0.25)]"
                style={{
                  background:
                    'radial-gradient(circle at 65% 70%, #b53558 0%, #861c3c 75%)',
                }}
              >
                {/* Embossed Crown & Star Bestie Crest */}
                <svg
                  viewBox="0 0 32 32"
                  className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_1px_1px_rgba(60,8,24,0.85)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="sealGold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fde6b4" />
                      <stop offset="50%" stopColor="#f2b872" />
                      <stop offset="100%" stopColor="#c97d42" />
                    </linearGradient>
                  </defs>
                  {/* Crown */}
                  <path
                    d="M6 21L4.5 11L11 15L16 8L21 15L27.5 11L26 21H6Z"
                    fill="url(#sealGold)"
                  />
                  {/* Crown base */}
                  <rect x="6" y="22.5" width="20" height="2.4" rx="1.2" fill="url(#sealGold)" />
                  {/* Top jewel dots */}
                  <circle cx="16" cy="6.5" r="1.3" fill="#fde6b4" />
                  <circle cx="4.5" cy="9.5" r="1.1" fill="#fde6b4" />
                  <circle cx="27.5" cy="9.5" r="1.1" fill="#fde6b4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </motion.button>

      {/* Prompt */}
      <motion.button
        type="button"
        onClick={handleOpen}
        className="mt-8 flex flex-col items-center gap-2 text-amber-100/90 hover:text-amber-100 transition-colors cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <span className="font-script text-2xl sm:text-3xl tracking-wide">
          Click to open your gift
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-8 h-8 rounded-full border border-amber-200/40 flex items-center justify-center bg-white/5"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </motion.button>
    </motion.section>
  );
};

export default GiftEnvelope;
