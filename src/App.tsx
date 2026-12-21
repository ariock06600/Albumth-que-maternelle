import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AppView, BookId } from './types';
import { BOOKS } from './data/books';
import { LibraryLanding } from './components/LibraryLanding';
import { StoryBookCover } from './components/StoryBookCover';
import { StoryReader } from './components/StoryReader';
import { GamesHub } from './components/games/GamesHub';

export default function App() {
  const [view, setView] = useState<AppView>('library');
  const [selectedBookId, setSelectedBookId] = useState<BookId>('train-rouge');
  const [pageIndex, setPageIndex] = useState(0);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  const activeBook = BOOKS.find((b) => b.id === selectedBookId) ?? BOOKS[0];

  const openBookCover = (bookId: BookId) => {
    setSelectedBookId(bookId);
    setPageIndex(0);
    setView('cover');
  };

  const openBookStory = (bookId: BookId) => {
    setSelectedBookId(bookId);
    setPageIndex(0);
    setView('story');
  };

  const openBookGames = (bookId: BookId) => {
    setSelectedBookId(bookId);
    setView('games');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#2B2520]">
      {/* Clean 3-Zone Top Bar */}
      <header className="border-b border-[#E6D5B8] bg-[#FFFDF9]/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView('library')}
            className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-[#2B2520] hover:text-[#D93829] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            La Bibliothèque des Petits
          </button>

          {/* Zone 2: Clean single-line text nav links (3 links) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#5A4D42]">
            <button
              type="button"
              onClick={() => setView('library')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'library'
                  ? 'border-[#D93829] text-[#2B2520]'
                  : 'border-transparent hover:text-[#2B2520]'
              }`}
            >
              Bibliothèque
            </button>
            <button
              type="button"
              onClick={() => openBookStory(selectedBookId)}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'story' || view === 'cover'
                  ? 'border-[#D93829] text-[#2B2520]'
                  : 'border-transparent hover:text-[#2B2520]'
              }`}
            >
              Histoires
            </button>
            <button
              type="button"
              onClick={() => setView('games')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'games'
                  ? 'border-[#D93829] text-[#2B2520]'
                  : 'border-transparent hover:text-[#2B2520]'
              }`}
            >
              Mini-jeux
            </button>
          </nav>

          {/* Zone 3: Theme Toggle + Single Primary Contextual Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
              aria-pressed={isDark}
              title={isDark ? 'Thème clair' : 'Thème sombre'}
              className="w-11 h-11 rounded-xl border border-[#DECBA8] bg-[#F5EFE3] text-[#2B2520] hover:bg-[#EDE3D2] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-[#FCD34D]" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {view === 'games' ? (
              <button
                type="button"
                onClick={() => setView('library')}
                className="min-h-[44px] px-4 py-2 text-sm font-bold text-white bg-[#2B6CB0] rounded-xl hover:bg-[#235891] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Bibliothèque
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setView('games')}
                className="min-h-[44px] px-4 py-2 text-sm font-bold text-white bg-[#D93829] rounded-xl hover:bg-[#BE2D20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mini-jeux
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 px-4 sm:px-6 py-6 sm:py-8">
        {view === 'library' && (
          <LibraryLanding
            onOpenBook={openBookCover}
            onOpenGames={openBookGames}
          />
        )}

        {view === 'cover' && (
          <StoryBookCover
            book={activeBook}
            onStartStory={() => {
              setPageIndex(0);
              setView('story');
            }}
            onOpenGames={() => setView('games')}
            onBackToLibrary={() => setView('library')}
          />
        )}

        {view === 'story' && (
          <StoryReader
            book={activeBook}
            pageIndex={pageIndex}
            onChangePage={setPageIndex}
            onFinishToGames={() => setView('games')}
            onBackToLibrary={() => setView('library')}
          />
        )}

        {view === 'games' && (
          <GamesHub
            bookId={selectedBookId}
            onSelectBook={(id) => setSelectedBookId(id)}
            onBackToStory={() => {
              setPageIndex(0);
              setView('story');
            }}
          />
        )}
      </main>
    </div>
  );
}
