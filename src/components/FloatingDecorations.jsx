import { motion } from 'framer-motion';
import { Heart, Star, Flower2 } from 'lucide-react';
import { useMemo } from 'react';

const DECORATIONS = ['heart', 'star', 'dot', 'flower'];

function createParticles(count = 15) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    type: DECORATIONS[Math.floor(Math.random() * DECORATIONS.length)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.3 + 0.1,
  }));
}

export default function FloatingDecorations({ count = 15, className = '' }) {
  const particles = useMemo(() => createParticles(count), [count]);

  return (
    <div className={`fixed inset-0 pointer-events-none z-[1] overflow-hidden ${className}`}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -20, 5, -15, 0],
            x: [0, 8, -5, 3, 0],
            rotate: [0, 10, -5, 8, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity * 0.5, p.opacity * 1.2, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        >
          {p.type === 'heart' && (
            <Heart size={p.size} className="text-[var(--dusty-rose)]" fill="currentColor" />
          )}
          {p.type === 'star' && (
            <Star size={p.size} className="text-[var(--soft-brown)]" fill="currentColor" />
          )}
          {p.type === 'flower' && (
            <Flower2 size={p.size} className="text-[var(--muted-blush)]" />
          )}
          {p.type === 'dot' && (
            <div
              className="rounded-full"
              style={{
                width: p.size * 0.6,
                height: p.size * 0.6,
                background: 'var(--dusty-rose)',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
