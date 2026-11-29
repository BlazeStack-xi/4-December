import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Music } from 'lucide-react';

/**
 * Romantic ambient chime music generator using Web Audio API.
 * Plays a soft, calming lofi music box melody if no background.mp3 file exists.
 */
class RomanticSynth {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    // Romantic chords (Cmaj7, Am7, Fmaj7, G6)
    this.notes = [
      261.63, 329.63, 392.00, 493.88, // C, E, G, B
      220.00, 261.63, 329.63, 392.00, // A, C, E, G
      174.61, 220.00, 261.63, 349.23, // F, A, C, F
      196.00, 246.94, 293.66, 392.00, // G, B, D, G
    ];
    this.noteIndex = 0;
  }

  start() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.scheduleNote();
  }

  scheduleNote() {
    if (!this.isPlaying || !this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const freq = this.notes[this.noteIndex % this.notes.length];
      this.noteIndex++;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      // Soft envelope for music-box bell tone
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 1.9);

      // Slower, gentle tempo
      const delays = [450, 550, 400, 800, 450, 500, 400, 900];
      const nextDelay = delays[this.noteIndex % delays.length];
      this.timer = setTimeout(() => this.scheduleNote(), nextDelay);
    } catch {
      // Ignore
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

const synthInstance = new RomanticSynth();

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted] = useState(false);
  const [useFile, setUseFile] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio('/music/background.mp3');
    audio.loop = true;
    audio.volume = 0.35;

    const onCanPlay = () => setUseFile(true);
    const onError = () => setUseFile(false);

    audio.addEventListener('canplaythrough', onCanPlay);
    audio.addEventListener('error', onError);

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      synthInstance.stop();
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      if (useFile && audioRef.current) {
        audioRef.current.pause();
      } else {
        synthInstance.stop();
      }
      setIsPlaying(false);
    } else {
      if (useFile && audioRef.current) {
        audioRef.current.muted = isMuted;
        audioRef.current.play().catch(() => {
          synthInstance.start();
        });
      } else {
        synthInstance.start();
      }
      setIsPlaying(true);
    }
  };

  return (
    <motion.div
      className="music-player-control fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-[95] flex items-center gap-2 pointer-events-auto"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5 }}
    >
      {/* Animated Sound Waves */}
      <AnimatePresence>
        {isPlaying && !isMuted && (
          <motion.div
            className="flex items-end gap-[2.5px] h-4 mr-1 px-2 py-1 rounded-full bg-white/70 backdrop-blur-sm border border-black/5"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            {[0, 1, 2, 3].map(i => (
              <motion.div
                key={i}
                className="w-[2px] rounded-full"
                style={{ background: 'var(--deep-wine)' }}
                animate={{
                  height: ['4px', `${8 + (i % 2) * 6}px`, '4px'],
                }}
                transition={{
                  duration: 0.7 + i * 0.1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.12,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Play/Pause Button */}
      <motion.button
        onClick={togglePlay}
        className="paper-texture h-10 px-3.5 rounded-full flex items-center gap-2 cursor-pointer shadow-md"
        style={{
          background: 'rgba(255, 249, 240, 0.95)',
          border: '1px solid rgba(139, 117, 103, 0.22)',
          boxShadow: '0 4px 14px rgba(60, 48, 45, 0.14)',
          backdropFilter: 'blur(6px)',
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause anniversary music' : 'Play anniversary music'}
        title="Anniversary Music"
      >
        <Music size={14} className="text-[var(--deep-wine)]" />
        <span
          className="text-xs font-medium"
          style={{ fontFamily: 'var(--font-sans)', color: 'var(--deep-wine)' }}
        >
          {isPlaying ? 'Pause Music' : 'Our Music'}
        </span>
        {isPlaying ? (
          <Pause size={13} className="text-[var(--deep-wine)]" />
        ) : (
          <Play size={13} className="text-[var(--deep-wine)] fill-current" />
        )}
      </motion.button>
    </motion.div>
  );
}
