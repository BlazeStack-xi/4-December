import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import BookCover from './components/BookCover';
import Scrapbook from './components/Scrapbook';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [isBookOpen, setIsBookOpen] = useState(false);

  const handleOpen = useCallback(() => {
    setIsBookOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsBookOpen(false);
  }, []);

  return (
    <div className="w-full h-full relative">
      {/* Book cover */}
      <BookCover onOpen={handleOpen} isOpen={isBookOpen} />

      {/* Scrapbook experience */}
      <AnimatePresence>
        {isBookOpen && <Scrapbook onClose={handleClose} />}
      </AnimatePresence>

      {/* Music player - always visible */}
      <MusicPlayer />
    </div>
  );
}
