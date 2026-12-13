import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';

const placeholderPhotos = [
  { src: '/image 1.jpg', caption: 'Good times ✨' },
  { src: '/image 2.jpg', caption: 'Bestie moments 📸' },
  { src: '/image 3.jpg', caption: 'Always laughing 😂' },
  { src: '/image 4.jpg', caption: 'Core memory 🌟' },
  { src: '/image 5.jpg', caption: 'Vibes & smiles 🎉' },
  { src: '/image 6.jpg', caption: 'Forever squad 🥂' },
];

const rotations = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.4];

interface Photo {
  src: string;
  caption: string;
}

interface PhotoGalleryProps {
  photos?: Photo[];
}

const PhotoGallery = ({ photos = placeholderPhotos }: PhotoGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <>
      <motion.section
        className="w-full max-w-4xl mx-auto mt-20 px-2 sm:px-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className="font-script text-5xl md:text-6xl text-amber-100 drop-shadow-[0_2px_16px_rgba(255,215,170,0.35)] mb-2">
            Our Memories
          </h3>
          <div className="flex items-center justify-center gap-3 text-amber-200/75">
            <span className="h-px w-10 bg-amber-200/40" />
            <Sparkles className="w-4 h-4" />
            <span className="h-px w-10 bg-amber-200/40" />
          </div>
        </div>

        {/* Polaroid Scrapbook Grid with Washi Tape */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {photos.map((photo, index) => {
            const rotateDeg = rotations[index % rotations.length];
            return (
              <motion.div
                key={index}
                className="polaroid-frame p-2.5 sm:p-3.5 pb-4 sm:pb-5 rounded-md cursor-pointer group relative transition-shadow duration-300"
                style={{ rotate: `${rotateDeg}deg` }}
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                onClick={() => setSelectedIndex(index)}
              >
                {/* Translucent Washi Tape at Top */}
                <div
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-5 bg-amber-100/55 backdrop-blur-xs border-x border-white/30 shadow-sm pointer-events-none"
                  style={{ transform: 'translateX(-50%) rotate(-1deg)' }}
                />

                {/* Photo */}
                <div className="relative overflow-hidden rounded-sm aspect-square bg-muted">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Script Caption */}
                <div className="pt-3 text-center">
                  <p className="font-script text-xl sm:text-2xl text-foreground/85 truncate">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#160a24]/85 backdrop-blur-md"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full glass-twilight text-amber-100 flex items-center justify-center hover:scale-110 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Polaroid Lightbox Card */}
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative polaroid-frame p-3 sm:p-4 pb-5 rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden rounded-lg bg-muted flex items-center justify-center max-h-[70vh]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full h-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="pt-4 px-2 flex items-center justify-between">
                <p className="font-script text-2xl sm:text-3xl text-foreground">
                  {selectedPhoto.caption}
                </p>
                <span className="font-sans text-xs font-medium text-muted-foreground">
                  {selectedIndex + 1} / {photos.length}
                </span>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full glass-twilight text-amber-100 flex items-center justify-center hover:scale-110 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full glass-twilight text-amber-100 flex items-center justify-center hover:scale-110 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoGallery;
