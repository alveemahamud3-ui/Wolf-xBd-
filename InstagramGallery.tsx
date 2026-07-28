'use client';

import { motion } from 'framer-motion';
import { Share2 } from 'lucide-react';

const galleryItems = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  gradient: [
    'from-zinc-900 to-zinc-800',
    'from-stone-900 to-stone-800',
    'from-neutral-900 to-neutral-800',
    'from-zinc-900 to-zinc-800',
    'from-stone-900 to-stone-800',
    'from-neutral-900 to-neutral-800',
  ][i],
  pattern: ['▲', '◆', '■', '●', '◆', '▲'][i],
}));

export function InstagramGallery() {
  return (
    <section className="py-24 md:py-32 bg-[#030303]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-8 bg-[#E50914]" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">
              Social
            </span>
            <div className="h-[1px] w-8 bg-[#E50914]" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white">
            @WOLFXBD
          </h2>
          <p className="text-white/30 text-sm tracking-widest mt-3">
            Join the movement. Tag #WolfXBD
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`relative aspect-square bg-gradient-to-br ${item.gradient} group cursor-pointer overflow-hidden`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/10 text-4xl">{item.pattern}</span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                <Share2 size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href="https://www.facebook.com/share/1BfgnCaeQ6/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-white/20 hover:border-white/60 text-white/60 hover:text-white text-xs font-bold tracking-[0.25em] uppercase px-8 py-3 transition-all duration-300"
          >
            FOLLOW ON FACEBOOK — HUDAI
          </a>
        </motion.div>
      </div>
    </section>
  );
}
