import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Play, Music } from 'lucide-react';

const MusicPlayer = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayPrompt, setShowPlayPrompt] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Beautiful soft birthday/celebration melody - royalty free
  // This is a gentle, magical instrumental perfect for birthdays
  const musicUrl = "/happy-birthday-254480.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.loop = true;

      // Attempt to play immediately
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          setShowPlayPrompt(false);
        }).catch((error) => {
          console.log("Auto-play prevented:", error);
          // Fallback: Wait for any user interaction to start music
          const handleFirstInteraction = () => {
            if (audioRef.current) {
              audioRef.current.play()
                .then(() => {
                  setIsPlaying(true);
                  setIsMuted(false);
                  setShowPlayPrompt(false);
                })
                .catch(e => console.log("Interaction play failed", e));
            }
            // Remove listeners once triggers
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('keydown', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
          };

          document.addEventListener('click', handleFirstInteraction);
          document.addEventListener('keydown', handleFirstInteraction);
          document.addEventListener('touchstart', handleFirstInteraction);
        });
      }
    }
  }, []);

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setIsMuted(false);
        setShowPlayPrompt(false);
      }).catch((err) => {
        console.log('Playback failed:', err);
        // If specific click failed, ensure we still have listeners
      });
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (!isPlaying) {
        startMusic();
        return;
      }

      if (isMuted) {
        audioRef.current.muted = false;
      } else {
        audioRef.current.muted = true;
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={musicUrl} preload="auto" autoPlay loop />

      {/* Play prompt for first interaction */}
      {showPlayPrompt && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed top-6 right-6 z-50"
        >
          <motion.button
            onClick={startMusic}
            className="flex items-center gap-2 px-5 py-3 rounded-full glass-magical glow-rose hover:scale-105 transition-transform duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 20px hsla(340, 70%, 75%, 0.3)',
                '0 0 30px hsla(340, 70%, 75%, 0.5)',
                '0 0 20px hsla(340, 70%, 75%, 0.3)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Music className="w-4 h-4 text-primary" />
            <span className="text-sm font-serif text-primary font-medium">Play Birthday Music 🎵</span>
          </motion.button>
        </motion.div>
      )}

      {/* Mute/Unmute button (shown after music starts) */}
      {!showPlayPrompt && (
        <motion.button
          onClick={toggleMute}
          className="fixed top-6 right-6 z-50 p-3 rounded-full glass-magical glow-rose hover:scale-110 transition-transform duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-primary" />
          ) : (
            <Volume2 className="w-5 h-5 text-primary" />
          )}
        </motion.button>
      )}
    </>
  );
};

export default MusicPlayer;
