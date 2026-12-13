import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { X, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import ParchmentCard from './ParchmentCard';

interface WishGrantedPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const WishGrantedPopup = ({ isOpen, onClose }: WishGrantedPopupProps) => {
  useEffect(() => {
    if (isOpen) {
      const colors = ['#e8a4b8', '#c9b1d4', '#f5d4b3', '#ffd700', '#fff0f5'];

      confetti({
        particleCount: 150,
        spread: 115,
        origin: { y: 0.5 },
        colors,
      });
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#180b26]/75 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Close icon top right */}
          <button
            onClick={onClose}
            aria-label="Close popup"
            className="absolute top-6 right-6 w-10 h-10 rounded-full glass-twilight text-amber-100 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Glowing Star Parchment Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="relative max-w-md w-full pt-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glowing Golden Star Perched on Top */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 260 }}
            >
              <div className="w-16 h-16 rounded-full bg-amber-300/25 blur-xl absolute inset-0" />
              <Star className="relative w-14 h-14 text-amber-300 fill-amber-100 drop-shadow-[0_0_18px_rgba(255,215,120,0.95)]" />
            </motion.div>

            <ParchmentCard className="text-center pt-12 pb-9 shadow-[0_0_50px_rgba(255,215,150,0.3)] border border-amber-200/70">
              <h2 className="font-script text-4xl sm:text-5xl text-[#6e2d5c] mb-4">
                Wish Granted! ✨
              </h2>

              <p className="font-serif text-lg sm:text-xl text-foreground/85 leading-relaxed mb-7">
                It will be fulfilled by your bestiee in sometime just like a santa and also i fat like santa😂. ✨
              </p>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-7 py-2.5 rounded-full font-sans text-sm font-semibold text-white shadow-[0_8px_20px_-5px_rgba(110,45,92,0.55)] cursor-pointer"
                style={{
                  background:
                    'linear-gradient(135deg, #9d5394 0%, #7a3b7d 50%, #642c6b 100%)',
                }}
              >
                Send Another Wish
              </motion.button>
            </ParchmentCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WishGrantedPopup;
