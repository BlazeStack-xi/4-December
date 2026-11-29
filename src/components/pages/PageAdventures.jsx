import { motion } from 'framer-motion';
import { MapPin, Utensils, Camera } from 'lucide-react';
import Photo from '../Photo';
import Envelope from '../Envelope';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const annotations = [
  { text: 'best day ever!', rotation: -5, top: '15%', right: '5%' },
  { text: 'yummy! →', rotation: 8, bottom: '40%', left: '3%' },
  { text: '♡ so happy', rotation: -3, bottom: '20%', right: '8%' },
];

export default function PageAdventures({ onPhotoClick }) {
  const photos = getMemoriesByChapter('adventures');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-4 py-6 sm:px-8 sm:py-8 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Handwritten annotations */}
        {annotations.map((ann, i) => (
          <motion.span
            key={i}
            className="absolute hidden sm:block pointer-events-none"
            style={{
              fontFamily: 'var(--font-handwritten)',
              color: 'var(--dusty-rose)',
              fontSize: '0.8rem',
              transform: `rotate(${ann.rotation}deg)`,
              opacity: 0.5,
              top: ann.top,
              bottom: ann.bottom,
              left: ann.left,
              right: ann.right,
            }}
            variants={fadeUp}
          >
            {ann.text}
          </motion.span>
        ))}

        {/* Header */}
        <motion.div className="text-center mb-6" variants={fadeUp}>
          <p
            className="text-xs tracking-[0.2em] uppercase mb-1"
            style={{ fontFamily: 'var(--font-sans)', color: 'var(--soft-brown)' }}
          >
            Chapter Seven
          </p>
          <h2
            className="text-2xl sm:text-3xl mb-1"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            Places, Moments & Memories
          </h2>
        </motion.div>

        {/* Travel journal style collage */}
        <div className="max-w-md mx-auto space-y-4">
          {/* First row - main photo with stamp */}
          {photos[0] && (
            <motion.div className="flex gap-3 items-start" variants={fadeUp}>
              <div className="flex-1" style={{ maxWidth: 200 }}>
                <Photo
                  src={photos[0].image}
                  caption={photos[0].caption}
                  rotation={-2}
                  layout="stamp"
                  onClick={() => onPhotoClick(photos, 0)}
                />
              </div>
              <div className="flex flex-col gap-2 flex-1 pt-4">
                <div className="flex items-center gap-1">
                  <MapPin size={12} className="text-[var(--dusty-rose)]" />
                  <span className="text-xs" style={{ fontFamily: 'var(--font-sans)', color: 'var(--soft-brown)' }}>
                    {photos[0].date}
                  </span>
                </div>
                <p style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--dark-ink)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {photos[0].description || photos[0].caption}
                </p>
              </div>
            </motion.div>
          )}

          {/* Two photos row */}
          <motion.div className="flex gap-3 justify-center" variants={fadeUp}>
            {photos[1] && (
              <div style={{ maxWidth: 155 }}>
                <Photo
                  src={photos[1].image}
                  caption={photos[1].caption}
                  rotation={3}
                  layout="polaroid"
                  onClick={() => onPhotoClick(photos, 1)}
                />
                <div className="flex items-center gap-1 mt-1">
                  <Utensils size={10} className="text-[var(--soft-brown)] opacity-50" />
                  <span className="text-xs handwritten text-[var(--soft-brown)]">{photos[1].date}</span>
                </div>
              </div>
            )}
            {photos[2] && (
              <div style={{ maxWidth: 155 }}>
                <Photo
                  src={photos[2].image}
                  caption={photos[2].caption}
                  rotation={-2}
                  layout="tape"
                  onClick={() => onPhotoClick(photos, 2)}
                />
              </div>
            )}
          </motion.div>

          {/* Full width photo */}
          {photos[3] && (
            <motion.div className="mx-auto" style={{ maxWidth: 220 }} variants={fadeUp}>
              <Photo
                src={photos[3].image}
                caption={photos[3].caption}
                rotation={1}
                layout="polaroid"
                onClick={() => onPhotoClick(photos, 3)}
              />
              <p className="handwritten text-center text-sm mt-1" style={{ color: 'var(--soft-brown)', opacity: 0.7 }}>
                {photos[3].description || ''}
              </p>
            </motion.div>
          )}

          {/* Bottom row */}
          <motion.div className="flex gap-3 justify-center items-end" variants={fadeUp}>
            {photos[4] && (
              <div style={{ maxWidth: 140 }}>
                <Photo
                  src={photos[4].image}
                  caption={photos[4].caption}
                  rotation={-3}
                  layout="pinned"
                  onClick={() => onPhotoClick(photos, 4)}
                />
              </div>
            )}
            {photos[5] && (
              <div style={{ maxWidth: 160 }}>
                <Photo
                  src={photos[5].image}
                  caption={photos[5].caption}
                  rotation={2}
                  layout="filmstrip"
                  onClick={() => onPhotoClick(photos, 5)}
                />
              </div>
            )}
          </motion.div>
        </div>

        {/* Envelope surprise */}
        <motion.div className="flex justify-center mt-6" variants={fadeUp}>
          <Envelope />
        </motion.div>

        {/* Bottom decoration */}
        <motion.div className="flex items-center justify-center gap-2 mt-4" variants={fadeUp}>
          <Camera size={12} className="text-[var(--soft-brown)] opacity-40" />
          <span className="text-xs" style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)', opacity: 0.5 }}>
            Adventures to be continued...
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
