import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Filter, ArrowUpDown } from 'lucide-react';
import { adoptionGeckos } from '../data/geckos';

export const AdoptionPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h1 className="text-5xl font-display font-extrabold text-primary mb-4 tracking-tight">Available Adoptions</h1>
          <p className="text-on-surface-variant text-lg font-sans font-light">Each gecko is hand-selected and raised in premium arboreal environments.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-surface-container-high rounded-2xl font-display text-sm font-bold flex items-center gap-3 hover:bg-surface-variant transition-colors border border-outline-variant/30">
            <Filter size={18} /> Filter
          </button>
          <button className="px-6 py-3 bg-surface-container-high rounded-2xl font-display text-sm font-bold flex items-center gap-3 hover:bg-surface-variant transition-colors border border-outline-variant/30">
            <ArrowUpDown size={18} /> Sort By
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {adoptionGeckos.map((item, i) => (
          <div key={i} className="group relative bg-white rounded-3xl overflow-hidden shadow-gecko border border-surface-container-high cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute top-6 right-6 z-10">
                <span className={`px-4 py-1.5 rounded-full text-[12px] font-extrabold uppercase tracking-widest backdrop-blur-md shadow-lg ${item.status === 'on-hold' ? 'bg-surface-variant text-outline' : 'bg-primary-fixed/90 text-primary'}`}>
                  {item.status?.replace('-', ' ')}
                </span>
              </div>

              <div className="absolute inset-0 bg-primary-container/95 backdrop-blur-md p-10 flex flex-col justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <h4 className="text-2xl font-display font-extrabold mb-8 tracking-tight">Detailed Specs</h4>
                <ul className="space-y-6 font-sans">
                  <li className="flex justify-between items-center border-b border-white/20 pb-2">
                    <span className="opacity-60 text-sm">Gender</span>
                    <span className="font-bold">Male</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-white/20 pb-2">
                    <span className="opacity-60 text-sm">Hatch Date</span>
                    <span className="font-bold">2023.11.12</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-white/20 pb-2">
                    <span className="opacity-60 text-sm">Weight</span>
                    <span className="font-bold">18.5g</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-white/20 pb-2">
                    <span className="opacity-60 text-sm">Parentage</span>
                    <span className="font-bold">Frost x Glacier</span>
                  </li>
                </ul>
                <div className="mt-12">
                  <button className="w-full py-4 bg-tertiary-container hover:bg-tertiary text-on-tertiary-container rounded-2xl font-display font-bold text-xs uppercase tracking-widest transition-all">
                    View Full Lineage
                  </button>
                </div>
              </div>
            </div>
            <div className="p-8 flex justify-between items-center bg-white relative z-20">
              <div>
                <h3 className="text-xl font-display font-bold text-primary mb-1">{item.name}</h3>
                <p className="text-outline text-xs font-bold uppercase tracking-widest">{item.morph}</p>
              </div>
              <div className="text-2xl font-display font-extrabold text-tertiary">${item.price.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex justify-center gap-4">
        <button className="w-14 h-14 flex items-center justify-center rounded-full border border-outline-variant text-primary hover:bg-primary-container hover:text-white transition-all shadow-sm">
          <ChevronLeft size={24} />
        </button>
        <button className="w-14 h-14 flex items-center justify-center rounded-full bg-primary-container text-white font-display font-bold shadow-xl shadow-primary/20">1</button>
        <button className="w-14 h-14 flex items-center justify-center rounded-full border border-outline-variant text-primary hover:bg-surface-container transition-all font-display font-bold">2</button>
        <button className="w-14 h-14 flex items-center justify-center rounded-full border border-outline-variant text-primary hover:bg-surface-container transition-all font-display font-bold">3</button>
        <button className="w-14 h-14 flex items-center justify-center rounded-full border border-outline-variant text-primary hover:bg-primary-container hover:text-white transition-all shadow-sm">
          <ChevronRight size={24} />
        </button>
      </div>
    </motion.div>
  );
};
