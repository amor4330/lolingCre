import { Instagram, Youtube, MessageCircle } from 'lucide-react';
import type { Page } from '../types';

interface Props {
  setPage: (p: Page) => void;
}

export const Footer = ({ setPage }: Props) => {
  return (
    <footer className="bg-primary-container text-on-primary py-16 border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <div className="text-xl font-display font-bold mb-4">Loling Cre</div>
            <p className="font-sans text-sm opacity-80 max-w-sm mb-6 leading-relaxed">
              크레스티드게코 아잔틱 &amp; 초초 전문 브리딩샵.
            </p>
            <div className="flex gap-6 mb-8">
              <Instagram size={20} className="opacity-70 hover:opacity-100 cursor-pointer transition-opacity" />
              <Youtube size={20} className="opacity-70 hover:opacity-100 cursor-pointer transition-opacity" />
              <MessageCircle size={20} className="opacity-70 hover:opacity-100 cursor-pointer transition-opacity" />
            </div>
            <p className="text-xs opacity-50">
              © 2024 Loling Cre. Crafted for the love of New Caledonian Geckos.
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-6 text-sm">
            <div className="flex flex-wrap gap-8 justify-end">
              <button onClick={() => setPage('customer')} className="opacity-70 hover:opacity-100">이용약관</button>
              <button onClick={() => setPage('customer')} className="opacity-70 hover:opacity-100">개인정보처리방침</button>
              <button onClick={() => setPage('customer')} className="opacity-70 hover:opacity-100">문의하기</button>
            </div>
            <div className="text-xs opacity-40 text-right">
              Business Registration: 123-45-67890 | Animal Sales License: 2024-SEOUL-0001
              <br />
              NATURAL HABITAT ETHICS CERTIFIED
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
