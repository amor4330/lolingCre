import { motion } from 'motion/react';
import { MapPin, Clock, CalendarCheck, PawPrint, ExternalLink, Info } from 'lucide-react';

export const StoreInfoPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 space-y-8">
          <div className="space-y-4">
            <span className="text-primary font-display text-xs font-bold uppercase tracking-[0.3em] block border-l-4 border-primary pl-4">Professional Breeding Facility</span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-primary leading-[1.05]">A Sanctuary Built on <span className="text-surface-tint italic font-medium">Respect</span></h1>
          </div>
          <p className="text-xl text-on-surface-variant leading-relaxed font-sans font-light">
            Loling Cre is more than a boutique store; it is a dedicated research and breeding environment designed to replicate the humid, montane forests of New Caledonia. Our philosophy centers on genetic diversity, ethical husbandry, and the long-term health of every reptile that leaves our care.
          </p>
          <div className="flex gap-12 border-t border-surface-container-highest pt-10">
            <div>
              <h4 className="text-3xl font-display font-extrabold text-primary mb-1">150+</h4>
              <p className="text-xs font-bold text-outline uppercase tracking-wider">Active Breeding Pairs</p>
            </div>
            <div>
              <h4 className="text-3xl font-display font-extrabold text-primary mb-1">12 Years</h4>
              <p className="text-xs font-bold text-outline uppercase tracking-wider">Expert Care Experience</p>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="rounded-[40px] overflow-hidden shadow-2xl relative group"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ5U2MhSSKhMfCdSpRUaW8WPisJw_xkLo0PrHM_ZYsKyVNC783M3medthl5ciL6afXNMx5nW-Pu3soKEB9McOSM30hJvgGt51g8WXEkm8rmzQFMmshHZ6gOYS1yt6TzhojTopbiVPd3FnDD4DT8x1JODTvBu9hd5j8XdH2dY0NUI-9bcX3CsZGjtkIjSdRzqO5lZrli3LrXVs_UaI9lLC9qQxDLPWvj3kZLPxfUn0b-dF6MVbtLsjKIDNkrP4hvXR55KlEedsZ7ck"
              alt="Breeding Facility"
              className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none rounded-[40px]"></div>
          </motion.div>
        </div>
      </section>

      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="bg-white border border-surface-container-high p-10 rounded-[32px] shadow-sm bento-card">
              <div className="flex items-center gap-4 mb-10">
                <Clock className="text-primary" size={32} />
                <h3 className="text-2xl font-display font-bold text-primary tracking-tight">Operating Hours</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex justify-between items-center border-b border-surface-container-highest pb-4">
                  <span className="font-sans text-on-surface-variant font-medium">Weekdays</span>
                  <span className="font-display font-bold text-primary">11:00 - 20:00</span>
                </li>
                <li className="flex justify-between items-center border-b border-surface-container-highest pb-4">
                  <span className="font-sans text-on-surface-variant font-medium">Saturdays</span>
                  <span className="font-display font-bold text-primary">11:00 - 19:00</span>
                </li>
                <li className="flex justify-between items-center border-b border-surface-container-highest pb-4">
                  <span className="font-sans text-on-surface-variant font-medium">Sundays</span>
                  <span className="font-display font-bold text-primary">13:00 - 18:00</span>
                </li>
                <li className="flex justify-between items-center pt-4">
                  <span className="font-sans font-bold text-error">Holidays</span>
                  <span className="font-display font-bold text-error">Closed</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 bg-primary-container text-on-primary rounded-[32px] p-10 md:p-14 flex flex-col justify-between relative overflow-hidden bento-card shadow-2xl">
              <div className="z-10 max-w-2xl">
                <h3 className="text-4xl font-display font-extrabold mb-6 tracking-tight">Visit by Appointment</h3>
                <p className="text-xl opacity-80 mb-12 font-sans font-light leading-relaxed">
                  To ensure each visitor receives dedicated consultation and to maintain a stress-free environment for our animals, we operate on a strict reservation-only basis.
                </p>
              </div>
              <div className="flex flex-wrap gap-6 z-10">
                <button className="bg-tertiary-container hover:bg-tertiary text-white px-10 py-5 rounded-2xl font-display font-bold text-sm tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/20 flex items-center gap-4 active:scale-95">
                  <CalendarCheck size={20} />
                  BOOK VIA KAKAOTALK
                </button>
                <button className="bg-transparent border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-display font-bold text-sm tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm">
                  INQUIRY FORM
                </button>
              </div>
              <PawPrint size={350} className="absolute -right-20 -bottom-20 opacity-5 rotate-12 text-white" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-16 text-center">
            <h2 className="text-5xl font-display font-extrabold text-primary mb-4 tracking-tight">Finding the Sanctuary</h2>
            <p className="text-outline font-sans text-lg">경기도 성남시 수정구 성남대로 1244, 108호</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3 h-[550px] bg-white rounded-[40px] overflow-hidden relative shadow-gecko border border-surface-container-high group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAExLUj5eVRhmS1U9644_LznTAn700OeN8SRXLKirajHaqzFypMXpEJd6ZYsrmYxse-xFR6ljE82Vy7Jzrn9dLKH3c_UrrzSn8Nrm-L4wJHQycn8cxDNnIHh7vp09yMQPuxEjbBd1LURHzt0-DeCOPp1rfMUtepry-owBieJNr-ZBoV2cag2gTdXwgPoRkSZwOCLuUx5oW29QKwi24LjLBUkThVCjwBWAXH4GrN38Ftfdq517zXNEbBy5Bit9YYSLZXrIxpwxsCskk"
              alt="Map"
              className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-white p-4 rounded-full shadow-2xl border-4 border-primary z-10"
              >
                <MapPin size={48} className="text-primary fill-primary/20" />
              </motion.div>
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <div className="bg-white p-8 rounded-3xl border-l-8 border-primary shadow-sm bento-card">
              <div className="flex items-center gap-3 text-primary mb-4">
                <Info size={20} className="font-bold" />
                <h4 className="font-display font-extrabold text-sm uppercase tracking-widest">대중교통</h4>
              </div>
              <p className="text-on-surface-variant text-sm font-sans leading-relaxed">
                성남 도시 정거샵에서 도보 5분 이내. 운영시간 외 방문은 미리 연락주세요.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border-l-8 border-surface-tint shadow-sm bento-card">
              <div className="flex items-center gap-3 text-primary mb-4">
                <Info size={20} className="font-bold" />
                <h4 className="font-display font-extrabold text-sm uppercase tracking-widest">자가용</h4>
              </div>
              <p className="text-on-surface-variant text-sm font-sans leading-relaxed">
                내비게이션에 'Loling Cre'로 검색해주세요. 후문 무료 주차 가능.
              </p>
            </div>
            <div className="mt-auto">
              <a href="#" className="flex items-center gap-2 text-primary font-display font-bold text-sm underline hover:text-tertiary transition-all">
                OPEN IN GOOGLE MAPS
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
