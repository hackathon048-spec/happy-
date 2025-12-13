import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface WishGrantedPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const WishGrantedPopup = ({ isOpen, onClose }: WishGrantedPopupProps) => {
  useEffect(() => {
    if (isOpen) {
      // Celebration confetti
      const colors = ['#e8a4b8', '#c9b1d4', '#f5d4b3', '#ffd700', '#fff0f5'];
      
      confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.5 },
        colors: colors,
      });

      // Auto-close after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative glass-magical rounded-3xl p-8 md:p-12 max-w-md w-full text-center shadow-magical"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative sparkles */}
            <div className="absolute -top-4 -left-4 w-8 h-8 animate-twinkle">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                  fill="hsl(45, 100%, 75%)"
                />
              </svg>
            </div>
            <div className="absolute -top-2 -right-6 w-6 h-6 animate-twinkle" style={{ animationDelay: '0.5s' }}>
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                  fill="hsl(340, 70%, 75%)"
                />
              </svg>
            </div>
            <div className="absolute -bottom-3 -right-3 w-7 h-7 animate-twinkle" style={{ animationDelay: '1s' }}>
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                  fill="hsl(270, 50%, 80%)"
                />
              </svg>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="text-6xl mb-6"
            >
              ✨
            </motion.div>

            <h2 className="font-script text-3xl md:text-4xl text-primary mb-4">
              Wish Received
            </h2>

            <p className="font-serif text-lg md:text-xl text-foreground/80 leading-relaxed">
              It will be fulfilled by your bestiee in sometime just like a santa and also i fat like santa😂. ✨
            </p>

            <motion.button
              onClick={onClose}
              className="mt-8 px-6 py-2 rounded-full bg-rose-light/50 hover:bg-rose-light text-primary font-serif transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WishGrantedPopup;
