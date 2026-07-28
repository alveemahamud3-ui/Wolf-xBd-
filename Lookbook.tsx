'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const lookbookItems = [
  { title: 'Street Ready', subtitle: 'FW24 Collection', span: 'col-span-1 row-span-2' },
  { title: 'Denim Culture', subtitle: 'Core Essentials', span: 'col-span-1 row-span-1' },
  { title: 'Wolf Energy', subtitle: 'Limited Edition', span: 'col-span-1 row-span-1' },
  { title: 'Premium Kicks', subtitle: 'Footwear Series', span: 'col-span-2 row-span-1' },
];

export function Lookbook() {
  const colors = ['#0d0d0d', '#111', '#0a0a0a', '#0f0f0f'];
  const accentPositions = [
    'top-6 left-6',
    'bottom-6 right-6',
    'top-6 right-6',
    'bottom-6 left-6',
  ];

  return (
    <section className="py-24 md:py-32 bg-black">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-8 bg-[#E50914]" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">
                Editorial
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white">LOOKBOOK</h2>
            <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white/20">SS25</h2>
          </div>
          <Link
            href="/collections"
            className="group flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors"
          >
            EXPLORE ALL <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {lookbookItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer ${item.span} ${i === 3 ? 'col-span-2' : ''}`}
              style={{ background: colors[i] }}
            >
              {/* Pattern overlay */}
              <div
                className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                style={{
                  backgroundImage: 'radial-gradient(circle at 50% 50%, white 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Red accent */}
              <div className={`absolute ${accentPositions[i]} w-8 h-8`}>
                <div className="w-full h-full border-2 border-[#E50914] opacity-60" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <div className="text-[10px] text-white/40 tracking-[0.3em] uppercase mb-1">{item.subtitle}</div>
                  <h3 className="font-display text-2xl md:text-3xl text-white tracking-widest">{item.title}</h3>
                </div>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#E50914] uppercase">
                    EXPLORE <ArrowRight size={10} />
                  </div>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-all duration-400" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
