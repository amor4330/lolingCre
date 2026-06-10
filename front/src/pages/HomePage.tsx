import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { featuredGeckos } from '../data/geckos';
import main1 from '../assets/main1.jpg';
import main2 from '../assets/main2.jpg';
import main3 from '../assets/main3.jpg';
import {
  events,
  getEventStatus,
  formatKoreanDateTime,
  sortEventsForDisplay,
  type EventStatus,
} from '../data/events';

const heroSlides = [main1, main2, main3];

const STATUS_STYLES: Record<EventStatus, string> = {
  '진행 중': 'bg-primary text-on-primary',
  '예정': 'bg-secondary-container text-on-secondary-container',
  '종료': 'bg-surface-container-high text-outline',
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const buildCalendar = (now: Date) => {
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: { day: number; current: boolean }[] = [];
  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: prevMonthDays - i, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, current: true });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: cells.length - daysInMonth - firstDay + 1, current: false });
  }

  const upcomingSaturday = (() => {
    const offset = (6 - now.getDay() + 7) % 7 || 7;
    const date = today + offset;
    return date <= daysInMonth ? date : null;
  })();

  return {
    label: `${MONTH_NAMES[month]} ${year}`,
    cells,
    today,
    highlight: upcomingSaturday,
    upcomingSaturdayDate: upcomingSaturday ? new Date(year, month, upcomingSaturday) : null,
  };
};

export const HomePage = () => {
  const now = new Date();
  const calendar = buildCalendar(now);
  const sortedEvents = sortEventsForDisplay(now, events);

  const [slide, setSlide] = useState(0);
  const goTo = (i: number) => setSlide((i + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section — large photo carousel */}
      <section className="relative min-h-[88vh] w-full overflow-hidden flex items-end">
        {/* Crossfading background photos with a slow zoom */}
        <AnimatePresence initial={false}>
          <motion.img
            key={slide}
            src={heroSlides[slide]}
            alt="크레스티드 게코"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1 }, scale: { duration: 6, ease: 'easeOut' } }}
            className="absolute inset-0 w-full h-full object-cover object-position z-0"
          />
        </AnimatePresence>
        {/* Carousel arrows */}
        <button
          onClick={() => goTo(slide - 1)}
          aria-label="이전 사진"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full glass-panel text-primary flex items-center justify-center hover:bg-white/80 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => goTo(slide + 1)}
          aria-label="다음 사진"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full glass-panel text-primary flex items-center justify-center hover:bg-white/80 transition-all"
        >
          <ChevronRight size={24} />
        </button>

        {/* Content (bottom-left, editorial) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-20 md:pb-28">
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-primary leading-[1.1] tracking-tight mb-6 drop-shadow-[0_2px_10px_rgba(255,255,255,0.7)]"
            >
              작은 정글에서 찾은<br />가장 사랑스러운 친구
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="text-base md:text-xl font-sans max-w-xl text-on-surface-variant mb-10 leading-relaxed drop-shadow-[0_1px_6px_rgba(255,255,255,0.8)]"
            >
              건강한 혈통과 정성스러운 케어로 길러낸 크레스티드 게코.<br className="hidden md:block" />
              아잔틱 &amp; 초초 전문 브리딩샵 롤링크레에서 만나보세요.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button className="bg-white hover:bg-primary-fixed text-primary px-9 py-4 rounded-2xl font-display font-bold text-sm tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl">
                분양 둘러보기
              </button>
              <button className="glass-panel hover:bg-white/25 text-white px-9 py-4 rounded-2xl font-display font-bold text-sm tracking-widest transition-all duration-300 hover:scale-105 active:scale-95">
                매장 안내
              </button>
            </motion.div>
          </div>
        </div>

        {/* Carousel dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`${i + 1}번째 사진`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === slide ? 'w-8 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Scroll hint (desktop) */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 right-8 z-20 hidden lg:flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-white/50 flex justify-center pt-1.5">
            <div className="w-1 h-1.5 rounded-full bg-white/70" />
          </div>
        </motion.div>
      </section>

      {/* Split Section (Calendar & Slider) */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 bg-white rounded-3xl shadow-gecko p-8 border border-surface-container-high bento-card">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-display font-bold text-primary">Events Schedule</h2>
            <span className="text-secondary font-sans text-sm font-semibold">{calendar.label}</span>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold mb-4 opacity-40">
            <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center border-b border-surface-container pb-8 mb-8 text-sm">
            {calendar.cells.map((cell, i) => {
              const isToday = cell.current && cell.day === calendar.today;
              const isHighlight = cell.current && cell.day === calendar.highlight;
              const className = !cell.current
                ? 'py-3 opacity-20'
                : isToday
                  ? 'py-3 bg-primary-fixed rounded-full text-primary font-bold'
                  : isHighlight
                    ? 'py-3 bg-tertiary-fixed rounded-full text-tertiary font-bold'
                    : 'py-3';
              return <div key={i} className={className}>{cell.day}</div>;
            })}
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {sortedEvents.map((event, i) => {
              const start = new Date(event.start);
              const end = new Date(event.end);
              const status = getEventStatus(now, start, end);
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-transparent hover:border-primary-fixed transition-colors"
                >
                  <span
                    className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-[11px] font-bold tracking-tight ${STATUS_STYLES[status]}`}
                  >
                    {status}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-outline font-medium mb-1">
                      {formatKoreanDateTime(start)} ~ {formatKoreanDateTime(end)}
                    </p>
                    <p className="text-sm font-bold text-on-surface truncate">
                      {event.name}
                      {event.venue && <span className="text-on-surface-variant font-medium"> &lt;{event.venue}&gt;</span>}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 relative group overflow-hidden rounded-3xl shadow-gecko bento-card">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFF63vOZCIAJG_Z5ypRivqrDptgkd_HewPOIVy9YPoyxJLzSR9VVozGam0buNtqBaeMx1Ty8bZbmyzl6BPt-AF8_khQ37iYavsAH7k0DGncxVK4ZmyZuvYv6WC4coVOmcQo1nAAfTQrtCD7PlWq0CsmgVCKYuVJurckR6qSdButfQwdHwHlo0F6nKiLw5la7hhxjoAbdsU7zXc9M4kT-hLStUx5Cc7N6nI_qfTKAf7E0L2iRV8gW6xJo3TM8Lz42tZP9S1spqclYY"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Facility"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10">
            <h3 className="text-3xl font-display font-bold text-white mb-2">Professional Facility</h3>
            <p className="text-white/80 font-sans tracking-wide">Tour our state-of-the-art sanctuary where health comes first.</p>
          </div>
          <div className="absolute bottom-8 right-8 flex gap-3">
            <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-white/40 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-white/40 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Available Now Listing */}
      <section className="bg-surface-container-low py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-display font-bold text-primary mb-2">Available Now</h2>
              <p className="text-secondary font-sans font-medium">Hand-selected individuals ready for their forever homes.</p>
            </div>
            <button className="text-secondary font-display text-sm font-bold hover:text-tertiary transition-colors border-b-2 border-secondary hover:border-tertiary pb-1">
              VIEW ALL GECKOS
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredGeckos.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl overflow-hidden shadow-gecko border border-transparent hover:border-primary-fixed/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-primary-fixed/90 text-primary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm shadow-lg">
                    Available
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-on-surface mb-1">{item.name}</h3>
                  <p className="text-outline text-xs font-semibold uppercase tracking-wider mb-4">{item.morph}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-surface-container-high">
                    <span className="text-2xl font-display font-extrabold text-primary">${item.price}</span>
                    <button className="bg-surface-container-high p-3 rounded-xl text-primary hover:bg-tertiary-container hover:text-white transition-all duration-300">
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Crestie Heaven Standard */}
      <section className="py-24 bg-gradient-to-b from-surface to-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-display font-bold text-primary mb-16">The Crestie Heaven Standard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="relative group h-[350px] overflow-hidden rounded-3xl shadow-gecko bento-card">
              <img src={featuredGeckos[0].img} alt="Lineage" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent flex flex-col justify-end p-8 text-left">
                <h3 className="text-2xl font-display font-bold text-white mb-2">Healthy Lineage</h3>
                <p className="text-white/80 font-sans text-sm leading-relaxed">Meticulously tracked ancestry ensuring robust health and stunning genetic expression.</p>
              </div>
            </div>
            <div className="relative group h-[350px] overflow-hidden rounded-3xl shadow-gecko bento-card">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFF63vOZCIAJG_Z5ypRivqrDptgkd_HewPOIVy9YPoyxJLzSR9VVozGam0buNtqBaeMx1Ty8bZbmyzl6BPt-AF8_khQ37iYavsAH7k0DGncxVK4ZmyZuvYv6WC4coVOmcQo1nAAfTQrtCD7PlWq0CsmgVCKYuVJurckR6qSdButfQwdHwHlo0F6nKiLw5la7hhxjoAbdsU7zXc9M4kT-hLStUx5Cc7N6nI_qfTKAf7E0L2iRV8gW6xJo3TM8Lz42tZP9S1spqclYY" alt="Lineage" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent flex flex-col justify-end p-8 text-left">
                <h3 className="text-2xl font-display font-bold text-white mb-2">Expert Support</h3>
                <p className="text-white/80 font-sans text-sm leading-relaxed">Direct access to our breeders for lifetime guidance on care, diet, and habitat setup.</p>
              </div>
            </div>
            <div className="relative group h-[350px] overflow-hidden rounded-3xl shadow-gecko bento-card">
              <img src={featuredGeckos[3].img} alt="Lineage" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent flex flex-col justify-end p-8 text-left">
                <h3 className="text-2xl font-display font-bold text-white mb-2">Ethical Breeding</h3>
                <p className="text-white/80 font-sans text-sm leading-relaxed">Small-batch breeding with priority on animal welfare and social enrichment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
