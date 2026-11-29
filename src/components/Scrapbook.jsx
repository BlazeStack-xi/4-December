import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback, useRef, useEffect } from 'react';
import chapters from '../data/chapters';
import useBookNavigation from '../hooks/useBookNavigation';
import PageNavigation from './PageNavigation';
import ChapterDrawer from './ChapterDrawer';
import PhotoLightbox from './PhotoLightbox';
import FloatingDecorations from './FloatingDecorations';
import { playPageFlipSound } from '../utils/sound';

// Page components
import PageIntro from './pages/PageIntro';
import PageBeginning from './pages/PageBeginning';
import PageFirstMemories from './pages/PageFirstMemories';
import PageFavouriteYou from './pages/PageFavouriteYou';
import PageAdventures from './pages/PageAdventures';
import PageChaos from './pages/PageChaos';
import PageTimeline from './pages/PageTimeline';
import PageLetter from './pages/PageLetter';
import PagePhotoWall from './pages/PagePhotoWall';
import PageFinale from './pages/PageFinale';
import PageScrapbookCollage from './pages/PageScrapbookCollage';
import PageTogether from './pages/PageTogether';
import PageCalendar from './pages/PageCalendar';
import PageFirstKiss from './pages/PageFirstKiss';
import PageKeepsakePages from './pages/PageKeepsakePages';
import PageInCaseForgot from './pages/PageInCaseForgot';
import PageTicTacToe from './pages/PageTicTacToe';
import PageNotification from './pages/PageNotification';
import PageMaze from './pages/PageMaze';
import PagePullNotes from './pages/PagePullNotes';

const spreadVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '10%' : '-10%',
    opacity: 0,
    rotateY: direction > 0 ? -18 : 18,
    rotateX: 2,
    scale: 0.94,
    filter: 'brightness(0.84)',
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    rotateX: 0,
    scale: 1,
    filter: 'brightness(1)',
  },
  exit: (direction) => ({
    x: direction > 0 ? '-10%' : '10%',
    opacity: 0,
    rotateY: direction > 0 ? 18 : -18,
    rotateX: -2,
    scale: 0.94,
    filter: 'brightness(0.84)',
  }),
};

const pageTransition = {
  type: 'tween',
  duration: 0.62,
  ease: [0.32, 0.72, 0, 1],
};

export default function Scrapbook({ onClose }) {
  const totalPages = chapters.length - 1; // Exclude cover

  // Responsive two-page spread on desktop (>= 1024px)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const {
    currentPage,
    direction,
    goToPage,
    nextPage,
    prevPage,
    isFirstPage,
    isLastPage,
  } = useBookNavigation(totalPages, isDesktop);

  // Chapter drawer & flip sound state (sound muted by default)
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const triggerFlipSound = useCallback(() => {
    if (soundEnabled) {
      playPageFlipSound();
    }
  }, [soundEnabled]);

  const handleNext = useCallback(() => {
    if (!isLastPage) {
      triggerFlipSound();
      nextPage();
    }
  }, [isLastPage, nextPage, triggerFlipSound]);

  const handlePrev = useCallback(() => {
    if (!isFirstPage) {
      triggerFlipSound();
      prevPage();
    }
  }, [isFirstPage, prevPage, triggerFlipSound]);

  const handleGoToPage = useCallback((idx) => {
    triggerFlipSound();
    goToPage(idx);
  }, [goToPage, triggerFlipSound]);

  // Lightbox state
  const [lightboxPhotos, setLightboxPhotos] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const openLightbox = useCallback((photos, index) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxOpen || chaptersOpen) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, chaptersOpen, handleNext, handlePrev, onClose]);

  // Swipe handling
  const touchStart = useRef(null);
  const touchStartY = useRef(null);

  const handleTouchStart = useCallback((e) => {
    if (lightboxOpen || chaptersOpen) return;
    touchStart.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, [lightboxOpen, chaptersOpen]);

  const handleTouchEnd = useCallback((e) => {
    if (lightboxOpen || chaptersOpen || touchStart.current === null) return;
    const diffX = touchStart.current - e.changedTouches[0].clientX;
    const diffY = touchStartY.current - e.changedTouches[0].clientY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 45) {
      if (diffX > 0) handleNext();
      else handlePrev();
    }
    touchStart.current = null;
    touchStartY.current = null;
  }, [lightboxOpen, chaptersOpen, handleNext, handlePrev]);

  const renderPageByIndex = (pageIndex) => {
    const chapter = chapters[pageIndex + 1];
    if (!chapter) return null;

    const props = { onPhotoClick: openLightbox };

    switch (chapter.id) {
      case 'intro':
        return <PageIntro {...props} />;
      case 'beginning':
        return <PageBeginning {...props} />;
      case 'first-memories':
        return <PageFirstMemories {...props} />;
      case 'favourite-you':
        return <PageFavouriteYou />;
      case 'adventures':
        return <PageAdventures {...props} />;
      case 'chaos':
        return <PageChaos {...props} />;
      case 'timeline':
        return <PageTimeline {...props} />;
      case 'letter':
        return <PageLetter />;
      case 'photo-wall':
        return <PagePhotoWall {...props} />;
      case 'photo-collage':
        return <PageScrapbookCollage {...props} />;
      case 'together':
        return <PageTogether />;
      case 'calendar':
        return <PageCalendar />;
      case 'first-kiss':
        return <PageFirstKiss {...props} />;
      case 'in-case':
        return <PageInCaseForgot {...props} />;
      case 'tic-tac-toe':
        return <PageTicTacToe />;
      case 'notification':
        return <PageNotification />;
      case 'maze':
        return <PageMaze />;
      case 'pull-notes':
        return <PagePullNotes />;
      case 'love-search':
      case 'complete-me':
      case 'word-search':
      case 'gigi-dictionary':
      case 'love-recipe':
        return <PageKeepsakePages type={chapter.id} />;
      case 'finale':
        return <PageFinale onRestart={onClose} {...props} />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="cinematic-scrapbook fixed inset-0 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <FloatingDecorations count={12} />

      {/* Scrapbook stage */}
      <div
        className="new-scrapbook-stage w-full h-full flex items-center justify-center overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Book Outer Binding */}
        <div
          className={`new-scrapbook-shell book-pages relative w-full h-full overflow-hidden ${
            isDesktop
              ? 'max-w-[1120px] max-h-[82vh] rounded-xl p-[10px]'
              : 'max-w-2xl sm:max-h-[88vh] sm:mx-6 sm:rounded-lg'
          }`}
          style={
            isDesktop
              ? {
                  background: 'linear-gradient(135deg, #6b3b4b 0%, #552d3a 50%, #462430 100%)',
                  boxShadow:
                    '0 22px 60px rgba(60, 48, 45, 0.35), 0 8px 20px rgba(60, 48, 45, 0.2), inset 0 1px 2px rgba(255,255,255,0.12)',
                }
              : {
                  boxShadow: '0 10px 40px rgba(60, 48, 45, 0.25)',
                }
          }
        >
          {/* Bookmark ribbon on desktop */}
          {isDesktop && (
            <div
              className="absolute -top-1 right-16 z-30 w-5 h-10 pointer-events-none"
              style={{
                background: 'linear-gradient(180deg, var(--dusty-rose), var(--deep-wine))',
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }}
            />
          )}

          {/* Inner Pages Container */}
          <div
            className={`relative w-full h-full overflow-hidden ${
              isDesktop ? 'rounded-md bg-[var(--warm-cream)]' : ''
            }`}
            style={{ perspective: 1400 }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={spreadVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={pageTransition}
                className="absolute inset-0 flex"
              >
                {isDesktop ? (
                  <>
                    {/* Left Page */}
                    <div className="relative w-1/2 h-full overflow-hidden border-r border-black/5">
                      {renderPageByIndex(currentPage)}
                      {/* Left spine shadow */}
                      <div
                        className="absolute top-0 bottom-0 right-0 w-10 pointer-events-none z-20"
                        style={{
                          background:
                            'linear-gradient(270deg, rgba(60,48,45,0.12) 0%, rgba(60,48,45,0.03) 50%, transparent 100%)',
                        }}
                      />
                      {/* Clickable left edge to turn back */}
                      {!isFirstPage && (
                        <button
                          onClick={handlePrev}
                          className="absolute top-0 bottom-0 left-0 w-8 z-30 cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                          style={{
                            background: 'linear-gradient(90deg, rgba(113,63,80,0.08), transparent)',
                            border: 'none',
                          }}
                          aria-label="Turn to previous spread"
                          title="Previous page"
                        />
                      )}
                    </div>

                    {/* Right Page */}
                    <div className="relative w-1/2 h-full overflow-hidden">
                      {renderPageByIndex(currentPage + 1)}
                      {/* Right spine shadow */}
                      <div
                        className="absolute top-0 bottom-0 left-0 w-10 pointer-events-none z-20"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(60,48,45,0.12) 0%, rgba(60,48,45,0.03) 50%, transparent 100%)',
                        }}
                      />
                      {/* Clickable right edge to turn forward */}
                      {!isLastPage && (
                        <button
                          onClick={handleNext}
                          className="absolute top-0 bottom-0 right-0 w-8 z-30 cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                          style={{
                            background: 'linear-gradient(270deg, rgba(113,63,80,0.08), transparent)',
                            border: 'none',
                          }}
                          aria-label="Turn to next spread"
                          title="Next page"
                        />
                      )}
                    </div>
                  </>
                ) : (
                  <div className="relative w-full h-full overflow-hidden">
                    {renderPageByIndex(currentPage)}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <PageNavigation
        currentPage={currentPage}
        totalPages={totalPages}
        isDesktop={isDesktop}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoToPage={handleGoToPage}
        onOpenChapters={() => setChaptersOpen(true)}
        onGoCover={onClose}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(prev => !prev)}
        isFirstPage={isFirstPage}
        isLastPage={isLastPage}
      />

      {/* Chapter Index Drawer */}
      <ChapterDrawer
        isOpen={chaptersOpen}
        onClose={() => setChaptersOpen(false)}
        currentPage={currentPage}
        isDesktop={isDesktop}
        onSelectPage={handleGoToPage}
      />

      {/* Lightbox */}
      <PhotoLightbox
        photos={lightboxPhotos}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
      />
    </motion.div>
  );
}
