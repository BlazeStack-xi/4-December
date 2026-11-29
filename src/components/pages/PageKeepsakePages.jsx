import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookHeart, Check, Heart, Search, Sparkles, Star } from 'lucide-react';
import { getMemoriesByChapter } from '../../data/memories';

const pageClass = 'mobile-page scrapbook-page paper-texture';
const titleStyle = { fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' };
const handwriting = { fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' };

function PageFrame({ children }) {
  return (
    <div className={pageClass}>
      <motion.div
        className="relative z-10 flex min-h-full flex-col items-center px-4 py-6 sm:px-8 sm:py-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function PageLoveSearch() {
  return (
    <PageFrame>
      <div className="mb-5 text-center">
        <Sparkles size={17} className="mx-auto mb-2 text-[#b8874b]" />
        <h2 className="text-2xl sm:text-3xl" style={titleStyle}>I looked up love</h2>
        <p className="mt-1 text-sm" style={handwriting}>and the answer looked a lot like you ♡</p>
      </div>

      <div className="paper-texture w-full max-w-sm -rotate-1 overflow-hidden rounded-sm bg-white shadow-[0_12px_30px_rgba(60,48,45,0.16)]">
        <div className="flex items-center gap-2 border-b border-[#e9e1d8] px-4 py-3">
          <Search size={16} className="text-[#8f7a6a]" />
          <span className="text-sm text-[#50443c]">what does love look like?</span>
          <Heart size={15} className="ml-auto text-[#b94f60]" fill="currentColor" />
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#927865]">The Shikhu & Gigi dictionary</p>
          <p className="mt-3 text-2xl font-semibold text-[#40343a]" style={{ fontFamily: 'var(--font-serif)' }}>love</p>
          <p className="text-xs text-[#8a7b70]">/ləv/ · noun</p>
          <p className="mt-3 text-sm leading-relaxed text-[#55483e]">
            The feeling of finding your favourite person in every ordinary day.
          </p>
          <div className="paper-texture mt-4 rounded-md border-l-2 border-[#b74e5c] bg-[#fff7f1] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#956f61]">Example</p>
            <p className="mt-1 text-sm italic text-[#4b3b3e]">&quot;Shikhu looked up love, and found Gigi.&quot;</p>
          </div>
          <p className="mt-4 text-right text-xs text-[#957f6c]">— a very reliable source ♡</p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm" style={handwriting}>
        <span className="h-px w-8 bg-[#c79670]" />
        Search complete. No other results needed.
        <span className="h-px w-8 bg-[#c79670]" />
      </div>
    </PageFrame>
  );
}

function PageCompleteMe() {
  const photo = getMemoriesByChapter('first-memories')[0];
  const [openedPieces, setOpenedPieces] = useState([]);
  const pieces = Array.from({ length: 6 }, (_, index) => ({
    index,
    row: Math.floor(index / 3),
    column: index % 3,
  }));

  const togglePiece = (index) => {
    setOpenedPieces((current) =>
      current.includes(index) ? current.filter((piece) => piece !== index) : [...current, index]
    );
  };

  return (
    <PageFrame>
      <div className="mb-4 text-center">
        <Heart size={18} className="mx-auto mb-2 text-[#b74e5c]" fill="currentColor" />
        <h2 className="text-2xl sm:text-3xl" style={titleStyle}>You complete me</h2>
        <p className="mt-1 text-sm" style={handwriting}>tap a piece of our little picture ♡</p>
      </div>

      <div className="paper-texture w-full max-w-[330px] rotate-1 bg-white p-3 pb-5 shadow-[0_12px_28px_rgba(60,48,45,0.18)]">
        <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-sm bg-[#e8d8c6]">
          {pieces.map(({ index, row, column }) => {
            const isOpened = openedPieces.includes(index);
            return (
              <motion.button
                key={index}
                type="button"
                aria-label={`Love puzzle piece ${index + 1}${isOpened ? ', selected' : ''}`}
                aria-pressed={isOpened}
                onClick={() => togglePiece(index)}
                whileTap={{ scale: 0.94 }}
                className="relative aspect-square overflow-hidden border-0 p-0"
                style={{
                  backgroundColor: '#f5e9d8',
                  backgroundImage: photo?.image ? `url("${photo.image}")` : 'linear-gradient(135deg, #d2a887, #f3d9bd)',
                  backgroundSize: '300% 200%',
                  backgroundPosition: `${column * 50}% ${row * 100}%`,
                  boxShadow: isOpened ? 'inset 0 0 0 3px #a44252' : 'inset 0 0 0 1px rgba(111,78,58,.28)',
                }}
              >
                {isOpened && (
                  <span className="absolute inset-0 flex items-center justify-center bg-[#4e2838]/30">
                    <Heart size={19} fill="white" stroke="white" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
        <p className="mt-3 text-center text-base" style={handwriting}>every little piece leads back to us</p>
      </div>

      <p className="mt-5 max-w-xs text-center text-lg" style={{ ...handwriting, color: 'var(--deep-wine)' }}>
        {openedPieces.length === pieces.length
          ? 'There you are—in every piece of my heart. ♡'
          : `${openedPieces.length} of ${pieces.length} little pieces found`}
      </p>
    </PageFrame>
  );
}

const wordGrid = [
  'GIGIABCD',
  'LOVEXYZS',
  'HEARTABH',
  'YOUABCDI',
  'SMILEABK',
  'HUGABCDH',
  'HAPPYABU',
  'FOREVERA',
].map((row) => [...row]);

const hiddenWords = [
  { word: 'GIGI', cells: [[0, 0], [0, 1], [0, 2], [0, 3]] },
  { word: 'LOVE', cells: [[1, 0], [1, 1], [1, 2], [1, 3]] },
  { word: 'HEART', cells: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]] },
  { word: 'SHIKHU', cells: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]] },
];

function PageWordSearch() {
  const [foundWords, setFoundWords] = useState([]);
  const foundCells = new Set(
    hiddenWords
      .filter(({ word }) => foundWords.includes(word))
      .flatMap(({ cells }) => cells.map(([row, column]) => `${row}-${column}`))
  );

  const toggleWord = (word) => {
    setFoundWords((current) =>
      current.includes(word) ? current.filter((item) => item !== word) : [...current, word]
    );
  };

  return (
    <PageFrame>
      <div className="mb-4 text-center">
        <Sparkles size={16} className="mx-auto mb-2 text-[#b8874b]" />
        <h2 className="text-2xl sm:text-3xl" style={titleStyle}>A little love search</h2>
        <p className="mt-1 text-sm" style={handwriting}>tap a word when you find it in our story</p>
      </div>

      <div className="paper-texture w-full max-w-[330px] rotate-[-0.5deg] border border-[#d5b994] bg-[#fffaf0] p-3 shadow-[0_8px_20px_rgba(60,48,45,0.12)] sm:p-4">
        <div className="grid grid-cols-8 gap-1" aria-label="Love word search grid">
          {wordGrid.flatMap((row, rowIndex) =>
            row.map((letter, columnIndex) => {
              const isFound = foundCells.has(`${rowIndex}-${columnIndex}`);
              return (
                <span
                  key={`${rowIndex}-${columnIndex}`}
                  className="flex aspect-square items-center justify-center rounded-[2px] text-[11px] font-semibold sm:text-sm"
                  style={{
                    background: isFound ? '#f0d2cf' : '#f6eddf',
                    color: isFound ? '#8e3f4c' : '#584b42',
                    fontFamily: 'var(--font-handwritten)',
                  }}
                >
                  {letter}
                </span>
              );
            })
          )}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {hiddenWords.map(({ word }) => {
            const isFound = foundWords.includes(word);
            return (
              <button
                key={word}
                type="button"
                aria-pressed={isFound}
                onClick={() => toggleWord(word)}
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs tracking-wide"
                style={{
                  borderColor: isFound ? '#b65360' : '#d8c2a7',
                  background: isFound ? '#f3dedb' : '#fffdf8',
                  color: '#674d48',
                }}
              >
                {isFound && <Check size={12} />}
                {word}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 max-w-xs text-center text-base" style={handwriting}>
        {foundWords.length === hiddenWords.length
          ? 'You found every word. The best one is still you. ♡'
          : `${foundWords.length} of ${hiddenWords.length} found · every word reminds me of you`}
      </p>
    </PageFrame>
  );
}

function PageGigiDictionary() {
  const definitions = [
    ['Gigi', 'noun', 'the prettiest smile and my favourite person.'],
    ['Shikhu', 'noun', 'the lucky one who gets to love her.'],
    ['Us', 'noun', 'a little chaos, a lot of laughter, always a team.'],
  ];

  return (
    <PageFrame>
      <BookHeart size={19} className="mb-2 text-[#b8874b]" />
      <h2 className="text-center text-2xl sm:text-3xl" style={titleStyle}>The Gigi dictionary</h2>
      <p className="mb-5 mt-1 text-center text-sm" style={handwriting}>the words I want to keep forever</p>

      <div className="w-full max-w-sm space-y-3">
        {definitions.map(([word, part, meaning], index) => (
          <motion.div
            key={word}
            className="paper-texture relative border border-[#d7bea0] bg-[#fffaf0] p-4 shadow-[0_5px_13px_rgba(60,48,45,0.1)]"
            style={{ transform: `rotate(${index % 2 ? 1 : -1}deg)` }}
            initial={{ opacity: 0, x: index % 2 ? 14 : -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="absolute right-3 top-3 text-[#bb7c62]"><Heart size={14} fill="currentColor" /></span>
            <p className="text-xl" style={{ fontFamily: 'var(--font-serif)', color: '#493b3a' }}>{word}</p>
            <p className="text-[10px] italic text-[#a27e69]">{part}</p>
            <p className="mt-2 text-base" style={handwriting}>{meaning}</p>
          </motion.div>
        ))}
      </div>

      <p className="mt-5 flex items-center gap-1 text-sm" style={handwriting}>
        <Star size={13} fill="currentColor" /> Verified by Shikhu, forever
      </p>
    </PageFrame>
  );
}

function PageLoveRecipe() {
  const ingredients = [
    ['2 cups', 'honest conversations'],
    ['1 handful', 'inside jokes'],
    ['a splash', 'late-night chai'],
    ['as much as you like', 'kindness & patience'],
    ['to taste', 'little adventures together'],
  ];

  return (
    <PageFrame>
      <div className="mb-4 text-center">
        <Sparkles size={17} className="mx-auto mb-2 text-[#b8874b]" />
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#9b7862]">our kitchen, our rules</p>
        <h2 className="mt-1 text-2xl sm:text-3xl" style={titleStyle}>Recipe for forever</h2>
        <p className="mt-1 text-sm" style={handwriting}>serves two · best shared with Gigi</p>
      </div>

      <div className="paper-texture w-full max-w-sm rotate-[0.5deg] border border-[#d4b68f] bg-[#fff9ed] p-4 shadow-[0_9px_22px_rgba(60,48,45,0.14)] sm:p-5">
        <div className="mb-3 flex items-center justify-between border-b border-dashed border-[#c6a37b] pb-2">
          <span className="text-xs uppercase tracking-widest text-[#987354]">Ingredients</span>
          <Heart size={15} className="text-[#b94f60]" fill="currentColor" />
        </div>
        <ul className="space-y-2.5">
          {ingredients.map(([amount, item]) => (
            <li key={item} className="flex gap-2 text-sm leading-snug">
              <span className="w-[105px] flex-shrink-0 text-right font-semibold text-[#895d50]">{amount}</span>
              <span className="text-[#51433b]">{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-dashed border-[#c6a37b] pt-3">
          <p className="text-xs uppercase tracking-widest text-[#987354]">Method</p>
          <p className="mt-2 text-base leading-relaxed" style={handwriting}>
            Mix gently, laugh at the little messes, hold hands while it simmers, and choose each other every day.
          </p>
        </div>
      </div>

      <p className="mt-5 text-center text-lg" style={{ ...handwriting, color: 'var(--deep-wine)' }}>
        Made with all my love, Shikhu ♡
      </p>
    </PageFrame>
  );
}

export default function PageKeepsakePages({ type }) {
  switch (type) {
    case 'love-search':
      return <PageLoveSearch />;
    case 'complete-me':
      return <PageCompleteMe />;
    case 'word-search':
      return <PageWordSearch />;
    case 'gigi-dictionary':
      return <PageGigiDictionary />;
    case 'love-recipe':
      return <PageLoveRecipe />;
    default:
      return null;
  }
}
