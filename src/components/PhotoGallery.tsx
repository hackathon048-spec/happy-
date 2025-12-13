import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Placeholder images - replace with your own photos
const placeholderPhotos = [
  {
    src: '/image 1.jpg',
    caption: ' ',
  },
  {
    src: '/image 2.jpg',
    caption: ' ',
  },
  {
    src: '/image 3.jpg',
    caption: ' ',
  },
  {
    src: '/image 4.jpg',
    caption: ' ',
  },
  {
    src: '/image 5.jpg',
    caption: ' ',
  },
  {
    src: '/image 6.jpg',
    caption: '',
  },
];

interface Photo {
  src: string;
  caption: string;
}

interface PhotoGalleryProps {
  photos?: Photo[];
}

const PhotoGallery = ({ photos = placeholderPhotos }: PhotoGalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <>
      <motion.section
        className="w-full max-w-4xl mx-auto mt-16 px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        {/* Section Header */}
        <div className="text-center mb-8">
          <h3 className="font-script text-3xl md:text-4xl text-primary mb-2">
            Our Memories ✨
          </h3>
          <p className="font-serif text-muted-foreground">
            Moments that made us smile
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Image */}
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-serif text-sm text-primary-foreground text-center">
                  {photo.caption}
                </p>
              </div>

              {/* Corner sparkle */}
              <div className="absolute top-2 right-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-twinkle">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                    fill="hsl(45, 100%, 75%)"
                  />
                </svg>
              </div>

              {/* Magical border glow */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-rose-light/50 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-md"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-3xl max-h-[80vh] rounded-3xl overflow-hidden shadow-magical"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent">
                <p className="font-serif text-lg text-primary-foreground text-center">
                  {selectedPhoto.caption}
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full glass-magical flex items-center justify-center hover:scale-110 transition-transform"
              >
                <span className="text-foreground text-xl">×</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoGallery;
