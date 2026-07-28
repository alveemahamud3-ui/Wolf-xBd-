'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: '1',
    name: 'Arif Rahman',
    rating: 5,
    comment: 'The Drop Shoulder T-Shirt is absolutely premium. Quality is unreal for the price. Will definitely order again.',
    date: '2 weeks ago',
    verified: true,
    avatar: 'AR',
  },
  {
    id: '2',
    name: 'Mahfuz Ahmed',
    rating: 5,
    comment: 'Denim sneakers are fire. Got so many compliments. Wolf XBD is going to be huge.',
    date: '1 month ago',
    verified: true,
    avatar: 'MA',
  },
  {
    id: '3',
    name: 'Sakib Hossain',
    rating: 5,
    comment: 'The baggy jeans fit perfectly. The fabric is heavy and durable. Fast delivery too!',
    date: '3 weeks ago',
    verified: true,
    avatar: 'SH',
  },
  {
    id: '4',
    name: 'Tanvir Islam',
    rating: 5,
    comment: 'White Premium Sneaker is worth every taka. The packaging alone felt luxury.',
    date: '1 week ago',
    verified: true,
    avatar: 'TI',
  },
];

export function Reviews() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-8 bg-[#E50914]" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">
              Testimonials
            </span>
            <div className="h-[1px] w-8 bg-[#E50914]" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white">
            THE PACK
          </h2>
          <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white/20">
            SPEAKS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass border border-white/5 p-6 flex flex-col gap-4 hover:border-[#E50914]/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} size={12} className="fill-[#E50914] text-[#E50914]" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-white/60 text-sm leading-relaxed flex-1">
                &ldquo;{review.comment}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-9 h-9 bg-[#E50914] flex items-center justify-center text-white text-xs font-bold">
                  {review.avatar}
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">{review.name}</div>
                  <div className="flex items-center gap-2">
                    <div className="text-white/30 text-[10px]">{review.date}</div>
                    {review.verified && (
                      <div className="text-[#E50914] text-[9px] tracking-widest">✓ VERIFIED</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 glass border border-white/10 px-8 py-4">
            <div className="font-display text-4xl text-white">5.0</div>
            <div>
              <div className="flex gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} className="fill-[#E50914] text-[#E50914]" />
                ))}
              </div>
              <div className="text-white/40 text-xs tracking-widest">Based on 500+ reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
