import { useState } from 'react';
import { motion } from 'framer-motion';
import { Textarea } from '@/components/ui/textarea';
import ParchmentCard from './ParchmentCard';
import WishGrantedPopup from './WishGrantedPopup';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzznokny';

const WISH_IDEAS = [
  'Treat me to food 🍕',
  'A surprise gift 🎁',
  'Long drive & chill 🚗',
  'No more fights ever 🤝',
  'Always be you ✨',
];

const WishForm = () => {
  const [wish, setWish] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleIdeaClick = (idea: string) => {
    setWish((prev) => (prev.trim() ? `${prev.trim()} • ${idea}` : idea));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!wish.trim()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: wish,
          _subject: 'New Birthday Wish! 🎂',
        }),
      });

      if (response.ok) {
        setShowPopup(true);
        setWish('');
      } else {
        console.error('Formspree submission failed');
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
      <motion.section
        className="w-full max-w-2xl mx-auto mt-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <ParchmentCard className="text-center">
          <h3 className="font-script text-4xl sm:text-5xl text-[#6e2d5c] mb-1">
            Send a Wish ✨
          </h3>
          <p className="font-serif text-base sm:text-lg text-foreground/75 mb-6">
            One message from you… and your wish will reach me
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Textarea
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Write your wish here…"
              className="min-h-[130px] text-lg font-serif resize-none bg-white/80 border-amber-700/20 focus:border-[#8c4a8d] focus:ring-2 focus:ring-[#8c4a8d]/20 placeholder:text-muted-foreground/60 rounded-xl p-4 shadow-inner"
            />

            {/* Wish idea pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {WISH_IDEAS.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => handleIdeaClick(idea)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-sans font-medium bg-white/75 hover:bg-rose-light/40 text-foreground/80 border border-amber-800/15 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  + {idea}
                </button>
              ))}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting || !wish.trim()}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center px-10 py-3.5 rounded-full font-sans text-sm sm:text-base font-semibold text-white shadow-[0_10px_25px_-6px_rgba(110,45,92,0.6)] transition-all disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
              style={{
                background:
                  'linear-gradient(135deg, #9d5394 0%, #7a3b7d 50%, #642c6b 100%)',
              }}
            >
              {isSubmitting ? 'Sending your wish… ✨' : 'Send Wish ✨'}
            </motion.button>
          </form>
        </ParchmentCard>
      </motion.section>

      <WishGrantedPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
    </>
  );
};

export default WishForm;
