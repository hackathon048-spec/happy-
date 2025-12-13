import { motion } from 'framer-motion';
import SparklesBackground from '@/components/SparklesBackground';
import ConfettiEffect from '@/components/ConfettiEffect';
import PhotoSlideshow from '@/components/PhotoSlideshow';
import MusicPlayer from '@/components/MusicPlayer';
import WishForm from '@/components/WishForm';
import PhotoGallery from '@/components/PhotoGallery';

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* SEO */}
      <h1 className="sr-only">Gift Granted - A Magical Birthday Wish</h1>

      {/* Background Layers */}
      <PhotoSlideshow />
      <SparklesBackground />
      <ConfettiEffect />

      {/* Music Control */}
      <MusicPlayer />

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        {/* Content Card with better visibility */}
        <div className="max-w-2xl mx-auto text-center glass-magical rounded-3xl p-8 md:p-12 shadow-magical">
          {/* Heading */}
          <motion.h2
            className="font-script text-5xl md:text-7xl lg:text-8xl text-primary animate-heartbeat mb-8 drop-shadow-lg"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ textShadow: '0 2px 10px hsla(340, 65%, 70%, 0.3)' }}
          >
            Your Gift Is Granted ✨
          </motion.h2>

          {/* Subtext */}
          <motion.div
            className="space-y-4 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <p className="font-serif text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed">
              See bro, your wish is granted no more fights ab seh kn hoga promise 
            </p>
            <p className="font-serif text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed">
              Mari mistake che I was not there for u sorry broo.
            </p>
            <p className="font-serif text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed italic">
              Your wish is my command — always.
            </p>
            <p className="font-serif text-lg md:text-xl lg:text-2xl text-primary font-semibold mt-6">
              My favourite person. My fairytale.
            </p>
            <p className="font-serif text-base md:text-lg text-foreground/90 leading-relaxed mt-4">
              More important than my anger, my upset, or anything else — it is u broo <span className="text-primary font-semibold">you</span> for me.
            </p>
            <p className="font-serif text-base md:text-lg text-foreground/80 leading-relaxed">
              Let's forget everything and every fuckups done by me. Pls mane maaf kari deh 
            </p>
            <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mt-6">
              Have tari wish bol tune bola tha tu mujhe wish bolegi and uk i will be fulfilling it.
            </p>
            <p className="font-serif text-base md:text-lg text-muted-foreground italic">
              One message from you… And your wish will reach me.
            </p>
          </motion.div>

          {/* Decorative divider */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-2xl">🎂</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </motion.div>

          {/* Wish Form */}
          <WishForm />
        </div>

        {/* Photo Gallery */}
        <PhotoGallery />

        {/* Footer sparkle */}
        <motion.div
          className="mt-16 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <p className="font-serif text-sm text-foreground/60 glass-magical px-4 py-2 rounded-full">
            Made with 💖 for you
          </p>
        </motion.div>
      </div>
    </main>
  );
};

export default Index;
