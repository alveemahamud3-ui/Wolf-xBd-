'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/products';
import { formatPrice } from '@/lib/products';

export function NewDrop() {
  const newProduct = products.find((p) => p.isNew) || products[0];

  return (
    <section className="py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[600px]">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-[#111] overflow-hidden min-h-[400px] lg:min-h-auto"
          >
            <div className="absolute inset-0 img-zoom">
              <div className="w-full h-full flex items-center justify-center bg-[#0d0d0d]">
                {/* Placeholder with brand aesthetic */}
                <div className="text-center">
                  <div className="font-display text-6xl md:text-8xl text-white/10 tracking-widest leading-none">
                    NEW<br/>DROP
                  </div>
                </div>
              </div>
            </div>
            {/* Red corner accent */}
            <div className="absolute top-0 left-0 w-16 h-16">
              <div className="w-full h-full bg-[#E50914] clip-corner" />
            </div>
            <div className="absolute top-0 left-0 w-8 h-8 bg-[#E50914]" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#0a0a0a] border border-white/5 p-10 md:p-16 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-8 bg-[#E50914]" />
              <span className="text-[10px] font-black tracking-[0.4em] text-[#E50914] uppercase badge-pulse">
                Just Dropped
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-6xl tracking-widest text-white leading-none mb-4">
              {newProduct.name.toUpperCase()}
            </h2>

            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-sm">
              {newProduct.description}
            </p>

            {/* Sizes */}
            {newProduct.sizes && (
              <div className="mb-8">
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 mb-3">
                  Available Sizes
                </p>
                <div className="flex flex-wrap gap-2">
                  {newProduct.sizes.map((size) => (
                    <span
                      key={size}
                      className="border border-white/20 text-white/60 text-xs tracking-widest px-3 py-2 font-semibold"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-6 mb-8">
              <div className="font-display text-3xl tracking-widest text-white">
                {formatPrice(newProduct.price)}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/products/${newProduct.slug}`}
                className="group bg-[#E50914] hover:bg-[#b8070f] text-white text-xs font-black tracking-[0.25em] uppercase px-8 py-4 flex items-center justify-center gap-3 transition-colors duration-300"
              >
                SHOP NOW
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/collections/new-drops"
                className="border border-white/20 hover:border-white/60 text-white/60 hover:text-white text-xs font-bold tracking-[0.2em] uppercase px-8 py-4 flex items-center justify-center transition-all duration-300"
              >
                ALL NEW DROPS
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
