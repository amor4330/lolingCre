import { Instagram, Youtube, MessageCircle } from 'lucide-react';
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
  return (
    <header className="bg-surface/95 backdrop-blur-md border-b border-outline-variant sticky top-0 z-50 shadow-sm transition-all duration-300">
      <nav className="flex items-center h-20 w-full max-w-7xl mx-auto px-6 lg:px-8 gap-8">
        {/* Left: Brand */}
        <div
          className="flex items-center gap-3 cursor-pointer shrink-0"
          onClick={() => setPage('home')}
        >
          <span className="text-3xl font-logo text-primary tracking-normal leading-none">LOLING CRE</span>
        </div>

        {/* Center: Navigation */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-8">
          {NAV_ITEMS.map(({ page, label }) => (
            <button
              key={page}
              onClick={() => setPage(page)}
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

        {/* Right: SNS / Mobile CTA */}
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 text-primary">
            <button className="hover:text-tertiary transition-colors" aria-label="Instagram"><Instagram size={20} /></button>
            <button className="hover:text-tertiary transition-colors" aria-label="YouTube"><Youtube size={20} /></button>
            <button className="hover:text-tertiary transition-colors" aria-label="Kakao"><MessageCircle size={20} /></button>
          </div>
          <button className="lg:hidden bg-primary text-white px-4 py-2 rounded-lg text-xs font-semibold">Visit</button>
        </div>
      </nav>
    </header>
  );
};
