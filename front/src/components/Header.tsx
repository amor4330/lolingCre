import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Instagram, Youtube, MessageCircle, Menu, X } from 'lucide-react';
import type { Page } from '../types';

interface Props {
  currentPage: Page;
  setPage: (p: Page) => void;
}

const NAV_ITEMS: { page: Page; label: string }[] = [
  { page: 'home', label: '홈' },
  { page: 'about', label: '크레스티드 게코란?' },
  { page: 'adoption', label: '분양하기' },
  { page: 'store', label: '매장안내' },
  { page: 'customer', label: '고객센터' },
];

export const Header = ({ currentPage, setPage }: Props) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (page: Page) => {
    setPage(page);
    setMenuOpen(false);
  };

  return (
    <header className="bg-surface/95 backdrop-blur-md border-b border-outline-variant sticky top-0 z-50 shadow-sm transition-all duration-300">
      <nav className="flex items-center h-20 w-full max-w-7xl mx-auto px-6 lg:px-8 gap-8">
        {/* Left: Brand */}
        <div
          className="flex items-center gap-3 cursor-pointer shrink-0"
          onClick={() => go('home')}
        >
          <span className="text-3xl font-logo text-primary tracking-normal leading-none">LOLING CRE</span>
        </div>

        {/* Center: Navigation (desktop) */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-8">
          {NAV_ITEMS.map(({ page, label }) => (
            <button
              key={page}
              onClick={() => go(page)}
              className={`font-display text-sm font-semibold tracking-wide whitespace-nowrap transition-all ${
                currentPage === page
                  ? 'text-primary border-b-2 border-primary pb-1'
                  : 'text-outline hover:text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right: SNS / Mobile toggle */}
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 text-primary">
            <button className="hover:text-tertiary transition-colors" aria-label="Instagram"><Instagram size={20} /></button>
            <button className="hover:text-tertiary transition-colors" aria-label="YouTube"><Youtube size={20} /></button>
            <button className="hover:text-tertiary transition-colors" aria-label="Kakao"><MessageCircle size={20} /></button>
          </div>
          <button
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl text-primary hover:bg-surface-container-high transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-outline-variant bg-surface/98 backdrop-blur-md"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map(({ page, label }) => (
                <button
                  key={page}
                  onClick={() => go(page)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-display text-base font-semibold transition-colors ${
                    currentPage === page
                      ? 'bg-primary-container text-white'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
                  }`}
                >
                  {label}
                </button>
              ))}
              <div className="flex items-center gap-6 px-4 pt-4 mt-2 border-t border-outline-variant text-primary">
                <button className="hover:text-tertiary transition-colors" aria-label="Instagram"><Instagram size={22} /></button>
                <button className="hover:text-tertiary transition-colors" aria-label="YouTube"><Youtube size={22} /></button>
                <button className="hover:text-tertiary transition-colors" aria-label="Kakao"><MessageCircle size={22} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
