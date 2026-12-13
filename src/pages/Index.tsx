import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Sparkles } from 'lucide-react';
import SparklesBackground from '@/components/SparklesBackground';
import ConfettiEffect from '@/components/ConfettiEffect';
import PhotoSlideshow from '@/components/PhotoSlideshow';
import MusicPlayer from '@/components/MusicPlayer';
import GiftEnvelope from '@/components/GiftEnvelope';
import ParchmentCard from '@/components/ParchmentCard';
import WishForm from '@/components/WishForm';
import PhotoGallery from '@/components/PhotoGallery';

const Index = () => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* SEO */}
      <h1 className="sr-only">Happy Birthday Bestie - Your Gift Is Granted</h1>

      {/* Twilight Lavender & Lanterns Background */}
      <PhotoSlideshow />
      <SparklesBackground />
      {isOpened && <ConfettiEffect />}

      {/* Dark Frosted Music Player */}
      <MusicPlayer />

      {/* Main Content */}
      <div className="relative z-20 min-h-screen px-4 sm:px-6 py-12 sm:py-16">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <GiftEnvelope key="envelope" onOpen={() => setIsOpened(true)} />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              {/* Parchment Letter Card */}
              <div className="w-full max-w-2xl mx-auto">
                <ParchmentCard className="text-center">
                  {/* Golden Crown Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="flex justify-center mb-3"
                  >
                    <Crown className="w-7 h-7 text-amber-500 fill-amber-300/70 drop-shadow-[0_2px_6px_rgba(217,119,6,0.25)]" />
                  </motion.div>

                  {/* Heading */}
                  <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#6e2d5c] mb-7 leading-tight">
                    Happy Birthday, My Bestfriend! ✨
                  </h2>

                  {/* Heartfelt Best-Friend Letter */}
                  <div className="space-y-3 text-center max-w-xl mx-auto font-serif text-lg sm:text-xl text-foreground/90 leading-relaxed">
                    <p>Brooo happy 20th birthdayyyy broooo</p>
                    <p>badhaaa fuck upsss mate really sorryyyy from past so many year</p>
                    <p>i shall be grateful for having u brooo and be a bit more mature and understand thing</p>
                    <p>
                      plssss pearlllllllllllllll tane jeh pan jotu hoi msg lakh i will try to full fill it anything any promise or things i need to improve except one 😂 that is i won&apos;t stop asking/telling u abt kmap kaam kar dunga ki tu irritate na ho jaye
                    </p>
                    <p>
                      a very happyyyyy birthdayyyyyy pearllllllllllll fairytaleeeeeeeee 🧚🧚just be like how u are always
                    </p>
                    <p>skipping rope aapu ke height matee 😂😂</p>
                    <p>jk.......</p>
                    <p>sorryyyyy for everything and thank youuuu to stay with me handling me</p>

                    <div className="pt-4 space-y-2">
                      <p className="font-semibold text-[#6e2d5c]">
                        happyyyyyy 20th bdayyyyyyyyyy pearllllllllllllluuuuuuuu😂😂😂😂
                      </p>
                      <p>just like fairytale sab problem nikal ti reh tu meri life seh</p>
                    </div>
                  </div>
                </ParchmentCard>
              </div>

              {/* Polaroid Memories Wall */}
              <PhotoGallery />

              {/* Send a Wish Parchment Card */}
              <WishForm />

              {/* Twilight Finale */}
              <motion.footer
                className="mt-24 mb-16 text-center max-w-lg mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="font-script text-5xl sm:text-6xl text-amber-100 drop-shadow-[0_2px_18px_rgba(255,215,170,0.4)] mb-3">
                  Besties forever ✨
                </h3>
                <p className="font-serif text-base sm:text-lg text-amber-100/80 leading-relaxed mb-4">
                  Thank you for being in my life. Happy Birthday once again, my bestfriend!
                </p>
                <div className="flex items-center justify-center gap-3 text-amber-200/70">
                  <span className="h-px w-12 bg-amber-200/35" />
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="h-px w-12 bg-amber-200/35" />
                </div>
              </motion.footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};

export default Index;
