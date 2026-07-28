'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      {/* Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="font-display text-[40vw] text-white/[0.02] tracking-widest select-none">
          404
        </div>
      </div>

      <div className="text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-[#E50914]" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">
              Lost
            </span>
            <div className="h-[1px] w-8 bg-[#E50914]" />
          </div>

          <div className="font-display text-[100px] md:text-[160px] leading-none tracking-widest text-white/10 mb-2">
            404
          </div>

          <h1 className="font-display text-3xl md:text-5xl tracking-widest text-white mb-4">
            PAGE NOT FOUND
          </h1>

          <p className="text-white/40 text-sm max-w-md mx-auto mb-10 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist. Maybe it was moved, or the wolf took it.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="bg-[#E50914] hover:bg-[#b8070f] text-white text-xs font-black tracking-[0.25em] uppercase px-10 py-4 flex items-center gap-3 transition-colors"
            >
              GO HOME <ArrowRight size={14} />
            </Link>
            <Link
              href="/shop"
              className="border border-white/20 hover:border-white/60 text-white/60 hover:text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-4 transition-all"
            >
              SHOP NOW
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
