import { useState } from 'react';
import { motion } from 'framer-motion';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import WishGrantedPopup from './WishGrantedPopup';

// ============================================
// Formspree Configuration
// ============================================
// 1. Go to https://formspree.io/
// 2. Create a New Form
// 3. Copy the "Form Endpoint" URL (e.g., https://formspree.io/f/xvbdpqoz)
// 4. Paste it below:
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzznokny';
// ============================================

const WishForm = () => {
  const [wish, setWish] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!wish.trim()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: wish,
          // You can add more fields here if needed
          _subject: 'New Birthday Wish! 🎂',
        })
      });

      if (response.ok) {
        setShowPopup(true);
        setWish('');
      } else {
        console.error('Formspree submission failed');
        // Optional: Show error state, but for magic feel we might just show popup or nothing
        // For now, let's still show the popup to keep the user happy 
        setShowPopup(true);
        setWish('');
      }
    } catch (error) {
      console.error('Failed to send wish:', error);
      setShowPopup(true);
      setWish('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <motion.form
        onSubmit={handleSubmit}
        className="w-full max-w-xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <div className="relative">
          <Textarea
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="Type your birthday wish here…"
            className="min-h-[150px] text-lg font-serif resize-none bg-background/80 border-primary/30 focus:border-primary focus:ring-primary/30 placeholder:text-muted-foreground/60 rounded-2xl p-6"
          />
          <div className="absolute -top-2 -right-2 w-6 h-6 animate-twinkle">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                fill="hsl(45, 100%, 75%)"
              />
            </svg>
          </div>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            type="submit"
            disabled={isSubmitting || !wish.trim()}
            variant="magical"
            size="lg"
            className="w-full text-xl py-6 rounded-2xl"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  ✨
                </motion.span>
                Granting...
              </span>
            ) : (
              'Grant My Wish 🎁'
            )}
          </Button>
        </motion.div>
      </motion.form>

      <WishGrantedPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
    </>
  );
};

export default WishForm;
