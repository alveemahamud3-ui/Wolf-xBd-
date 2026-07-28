'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlistStore, useCartStore } from '@/lib/store';
import { ProductCard } from '@/components/ui/ProductCard';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  const handleAddAllToCart = () => {
    items.forEach((item) => {
      addToCart(item.product, 1, item.product.sizes?.[0]);
    });
    toast.success('All items added to cart!');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-32 flex items-center justify-center px-6">
        <div className="text-center">
          <Heart size={48} className="text-white/10 mx-auto mb-6" />
          <h1 className="font-display text-4xl tracking-widest text-white mb-4">YOUR WISHLIST</h1>
          <p className="text-white/40 text-sm mb-8">No saved items yet. Start exploring.</p>
          <Link
            href="/shop"
            className="bg-[#E50914] hover:bg-[#b8070f] text-white text-xs font-black tracking-[0.25em] uppercase px-10 py-4 inline-flex items-center gap-3 transition-colors"
          >
            EXPLORE SHOP
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-[1px] w-6 bg-[#E50914]" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">Saved Items</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl tracking-widest text-white">WISHLIST</h1>
            <p className="text-white/40 text-sm mt-2">{items.length} item{items.length !== 1 ? 's' : ''} saved</p>
          </div>
          <button
            onClick={handleAddAllToCart}
            className="flex items-center gap-3 bg-[#E50914] hover:bg-[#b8070f] text-white text-xs font-black tracking-[0.2em] uppercase px-8 py-4 transition-colors"
          >
            <ShoppingBag size={14} />
            ADD ALL TO CART
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, i) => (
            <ProductCard key={item.product.id} product={item.product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
