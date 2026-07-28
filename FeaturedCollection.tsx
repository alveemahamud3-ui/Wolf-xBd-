'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/ui/ProductCard';

export function FeaturedCollection() {
  const featured = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-8 bg-[#E50914]" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">
                Best Sellers
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white">
              FEATURED
            </h2>
            <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white/20">
              COLLECTION
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/shop"
              className="group flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors duration-200"
            >
              VIEW ALL
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
