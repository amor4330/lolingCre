import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import logoUrl from '../assets/롤링크레_인쇄용-로고.png';
import { featuredGeckos } from '../data/geckos';
import {
  events,
  getEventStatus,
  formatKoreanDateTime,
  sortEventsForDisplay,
  type EventStatus,
} from '../data/events';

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="relative h-[800px] w-full overflow-hidden flex items-end justify-center">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary-fixed via-surface-container-low to-surface">
          <img
            src={logoUrl}
            alt="Loling Cre"
            className="w-full h-full object-contain object-center drop-shadow-2xl"
          />
        </div>
        <div className="relative z-10 text-center px-4 pb-20">
          <h1 className="text-6xl md:text-8xl font-logo mb-6 tracking-normal leading-none text-primary drop-shadow-lg">
            LOLING CRE
          </h1>
          <p className="text-lg md:text-xl font-sans max-w-2xl mx-auto text-on-surface-variant mb-10 leading-relaxed font-light">
            크레스티드게코 아잔틱 &amp; 초초 전문 브리딩샵
          </p>
          <button className="bg-primary-container hover:bg-primary text-white px-10 py-4 rounded-xl font-display font-bold text-sm tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl">
            EXPLORE COLLECTION
          </button>
        </div>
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
      <section className="py-24 bg-white">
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
