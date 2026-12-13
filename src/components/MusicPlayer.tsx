import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

const MusicPlayer = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const musicUrl = '/happy-birthday-254480.mp3';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5;
    audio.loop = true;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          const handleFirstInteraction = () => {
            audio
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => {});
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('keydown', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
          };

          document.addEventListener('click', handleFirstInteraction);
          document.addEventListener('keydown', handleFirstInteraction);
          document.addEventListener('touchstart', handleFirstInteraction);
        });
    };

    tryPlay();
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={musicUrl} preload="auto" loop />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-3.5 py-2 rounded-full glass-twilight text-amber-50"
      >
        {/* Mini circular disc */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-300/80 to-purple-500/80 flex items-center justify-center shrink-0">
          <Music className="w-3.5 h-3.5 text-white" />
        </div>

        {/* Track label */}
        <div className="hidden sm:flex flex-col leading-tight pr-1">
          <span className="font-sans text-xs font-semibold text-amber-50">
            Birthday Song
          </span>
          <span className="font-sans text-[10px] text-amber-200/70">
            {isPlaying ? 'Now playing' : 'Tap to play'}
          </span>
        </div>

        {/* Play / Pause */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-amber-100" />
          ) : (
            <Play className="w-3.5 h-3.5 text-amber-100 ml-0.5" />
          )}
        </button>

        {/* Animated Equalizer Bars */}
        <div className="flex items-end gap-0.5 h-3.5 w-5 justify-center" aria-hidden="true">
          {[0, 0.2, 0.4, 0.15].map((delay, i) => (
            <motion.span
              key={i}
              className="w-0.5 bg-amber-200/90 rounded-full"
              animate={
                isPlaying && !isMuted
                  ? { height: ['30%', '100%', '45%', '85%', '30%'] }
                  : { height: '30%' }
              }
              transition={
                isPlaying && !isMuted
                  ? { duration: 1.1, repeat: Infinity, delay, ease: 'easeInOut' }
                  : { duration: 0.2 }
              }
            />
          ))}
        </div>

        {/* Mute / Unmute */}
        <button
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-amber-200/60" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-amber-200" />
          )}
        </button>
      </motion.div>
    </>
  );
};

export default MusicPlayer;
