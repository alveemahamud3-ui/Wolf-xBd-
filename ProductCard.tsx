'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/products';
import { useCartStore, useWishlistStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const addToCart = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const size = product.sizes?.[0];
    addToCart(product, 1, size);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleItem(product);
    toast.success(
      isInWishlist(product.id)
        ? 'Removed from wishlist'
        : `${product.name} added to wishlist`
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="product-card group"
    >
      <Link href={`/products/${product.slug}`}>
        <div className="relative bg-[#0f0f0f] overflow-hidden aspect-[3/4]">
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 z-10 bg-[#E50914] text-white text-[9px] font-black tracking-[0.2em] px-3 py-1">
              {product.badge}
            </div>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 z-10 w-8 h-8 glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
            aria-label="Add to wishlist"
          >
            <Heart
              size={14}
              className={inWishlist ? 'fill-[#E50914] text-[#E50914]' : 'text-white'}
            />
          </button>

          {/* Image */}
          <div className="img-zoom w-full h-full">
            {!imageError ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#111]">
                <div className="text-center">
                  <div className="font-display text-2xl text-white/20 tracking-widest">
                    WOLF<br />XBD
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Overlay actions */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end">
            <div className="w-full translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out p-4 flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-white text-black text-[10px] font-black tracking-widest uppercase py-3 flex items-center justify-center gap-2 hover:bg-[#E50914] hover:text-white transition-colors duration-200"
              >
                <ShoppingBag size={12} />
                ADD TO CART
              </button>
              <Link
                href={`/products/${product.slug}`}
                className="w-12 bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Eye size={14} className="text-white" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-4 pb-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] text-white/40 tracking-widest uppercase mb-1">
                {product.category}
              </p>
              <h3 className="text-sm font-semibold text-white leading-tight line-clamp-2 group-hover:text-[#E50914] transition-colors duration-200">
                {product.name}
              </h3>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm font-bold text-white">
              {formatPrice(product.price)}
            </span>
            {product.sizes && (
              <div className="flex gap-1">
                {product.sizes.slice(0, 3).map((size) => (
                  <span key={size} className="text-[9px] text-white/30 border border-white/10 px-1.5 py-0.5">
                    {size}
                  </span>
                ))}
                {product.sizes.length > 3 && (
                  <span className="text-[9px] text-white/30">+{product.sizes.length - 3}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
