import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Placeholder images - replace with your own in /public/images
const placeholderImages = [
  'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=1920&q=80',
  'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1920&q=80',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1920&q=80',
];

interface PhotoSlideshowProps {
  images?: string[];
}

const PhotoSlideshow = ({ images = placeholderImages }: PhotoSlideshowProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="fixed inset-0 z-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${images[currentIndex]})`,
            }}
          />
          {/* Stronger magical overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background/90" />
          <div className="absolute inset-0 bg-rose-light/20" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PhotoSlideshow;
