'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export function BrandStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={ref} className="py-24 md:py-40 bg-black overflow-hidden relative">
      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="font-display text-[20vw] text-white/[0.02] tracking-widest select-none whitespace-nowrap">
          WOLF XBD
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative aspect-square bg-[#0a0a0a] border border-white/5">
              {/* Wolf emblem */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Outer ring */}
                    <circle cx="100" cy="100" r="90" stroke="rgba(229,9,20,0.2)" strokeWidth="1" strokeDasharray="4 4"/>
                    <circle cx="100" cy="100" r="75" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                    {/* Wolf geometric */}
                    <polygon points="100,20 130,55 165,40 148,80 185,90 140,108 148,150 100,130 52,150 60,108 15,90 52,80 35,40 70,55" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5"/>
                    <polygon points="100,40 122,68 150,56 136,90 168,98 130,114 136,148 100,132 64,148 70,114 32,98 64,90 50,56 78,68" fill="none" stroke="rgba(229,9,20,0.4)" strokeWidth="1"/>
                    {/* Center */}
                    <circle cx="100" cy="100" r="12" fill="#E50914"/>
                    <circle cx="100" cy="100" r="6" fill="white"/>
                  </svg>
                </div>
              </div>
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#E50914]" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#E50914]" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#E50914]" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#E50914]" />
            </div>
            {/* Floating label */}
            <div className="absolute -bottom-4 -right-4 glass border border-white/10 px-6 py-4">
              <div className="text-[10px] text-white/40 tracking-widest uppercase mb-1">Est.</div>
              <div className="font-display text-2xl text-white tracking-widest">2024</div>
            </div>
          </motion.div>

          {/* Right: Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-8 bg-[#E50914]" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">
                Our Story
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-6xl tracking-widest text-white leading-none mb-8">
              BORN FROM<br />
              <span className="text-[#E50914]">THE STREETS</span>
            </h2>

            <div className="space-y-5 text-white/50 text-sm leading-relaxed">
              <p>
                Wolf XBD was created for those who refuse to be defined by convention. We exist at the intersection of luxury fashion and street culture — where premium craftsmanship meets raw, fearless energy.
              </p>
              <p>
                Every piece we create is designed with obsessive attention to detail. From heavyweight acid-washed tees to precision-engineered footwear, Wolf XBD represents the apex of modern streetwear.
              </p>
              <p>
                The wolf is not just our symbol — it&apos;s our ethos. Pack mentality. Relentless pursuit. Never following, always leading.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: 'Premium', label: 'Quality' },
                { value: 'Limited', label: 'Drops' },
                { value: 'Global', label: 'Vision' },
              ].map((item) => (
                <div key={item.label} className="border-l border-[#E50914]/40 pl-4">
                  <div className="text-white font-bold text-sm tracking-wide">{item.value}</div>
                  <div className="text-white/30 text-xs tracking-widest uppercase">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-xs font-bold tracking-[0.25em] uppercase text-white border-b border-white/20 pb-1 hover:border-[#E50914] hover:text-[#E50914] transition-all duration-300"
              >
                READ OUR STORY
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
