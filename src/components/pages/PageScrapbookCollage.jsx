import { motion } from 'framer-motion';
import { Camera, Heart, Ticket } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

const placements = [
  { top: 10, left: '4%', width: '47%', rotate: -7 },
  { top: 82, right: '3%', width: '45%', rotate: 6 },
  { bottom: 8, left: '17%', width: '48%', rotate: 3 },
];

export default function PageScrapbookCollage({ onPhotoClick }) {
  const photos = getMemoriesByChapter('first-memories');
  const collagePhotos = [photos[0], photos[3], photos[4]].filter(Boolean);

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full px-4 py-7 sm:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <header className="text-center mb-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--soft-brown)]">
            A little paper time capsule
          </p>
          <h2
            className="text-2xl sm:text-3xl"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            Little pieces of us
          </h2>
        </header>

        <div className="relative mx-auto max-w-[340px] h-[350px]">
          {collagePhotos.map((photo, index) => {
            const placement = placements[index];
            const { rotate, ...position } = placement;
            return (
              <motion.div
                key={photo.id}
                className="absolute"
                style={{
                  ...position,
                  transform: `rotate(${rotate}deg)`,
                  zIndex: index + 1,
                }}
                initial={{ opacity: 0, y: 18, rotate: rotate - 5 }}
                animate={{ opacity: 1, y: 0, rotate }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
              >
                <div
                  className="bg-white p-2 pb-5"
                  style={{ boxShadow: '0 7px 18px rgba(58, 42, 31, 0.2)' }}
                >
                  <Photo
                    src={photo.image}
                    caption={photo.caption}
                    alt={photo.description}
                    layout="polaroid"
                    aspectRatio="3/4"
                    showCaption={false}
                    showDate={false}
                    onClick={() => onPhotoClick(photos, photos.indexOf(photo))}
                  />
                  <p
                    className="pt-1 text-center text-xs"
                    style={{ fontFamily: 'var(--font-handwritten)', color: '#584a3d' }}
                  >
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}

          <div
            className="absolute left-1 bottom-12 w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, #c73f50 0 16%, #1c1b1b 18% 68%, #302c29 70%)',
              boxShadow: '0 4px 10px rgba(0,0,0,.2)',
              transform: 'rotate(-12deg)',
            }}
            aria-hidden="true"
          >
            <Heart size={12} fill="#f3d9bd" stroke="#f3d9bd" />
          </div>
          <div
            className="absolute right-0 top-10 px-3 py-2 border border-dashed flex items-center gap-1"
            style={{
              background: '#fff8e9',
              color: '#704650',
              borderColor: '#bd8b69',
              transform: 'rotate(8deg)',
            }}
          >
            <Ticket size={14} />
            <span className="text-[10px] font-bold tracking-widest">4 Dec</span>
          </div>
          <div
            className="absolute right-5 bottom-8 flex items-center gap-1 text-xs"
            style={{
              color: 'var(--deep-wine)',
              background: '#f5e3d5',
              padding: '5px 9px',
              transform: 'rotate(-5deg)',
              fontFamily: 'var(--font-handwritten)',
            }}
          >
            <Camera size={13} /> our kind of forever
          </div>
        </div>
        <p
          className="text-center -mt-1 text-lg"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          Every little memory belongs right here. ♡
        </p>
      </motion.div>
    </div>
  );
}
