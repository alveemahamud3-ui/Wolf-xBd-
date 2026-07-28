'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Share2, ShoppingBag, Minus, Plus, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/products';
import { useCartStore, useWishlistStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>('description');
  const [imageError, setImageError] = useState<boolean[]>(product.images.map(() => false));
  const [addedToCart, setAddedToCart] = useState(false);

  const addToCart = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addToCart(product, quantity, selectedSize);
    setAddedToCart(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const sections = [
    { id: 'description', label: 'Description', content: product.description },
    { id: 'details', label: 'Product Details', content: product.details.join('\n') },
    { id: 'shipping', label: 'Shipping & Returns', content: 'Free delivery on orders over ৳5000. Cash on delivery available. Returns accepted within 7 days of delivery in original condition.' },
    { id: 'care', label: 'Care Instructions', content: 'Handle with care. Follow label instructions. Machine wash cold on gentle cycle or hand wash. Do not bleach. Do not tumble dry.' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Images */}
        <div className="flex flex-col gap-4">
          {/* Main image */}
          <motion.div
            className="relative aspect-square bg-[#0d0d0d] overflow-hidden"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {!imageError[selectedImage] ? (
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                onError={() => {
                  const errs = [...imageError];
                  errs[selectedImage] = true;
                  setImageError(errs);
                }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display text-4xl text-white/10 tracking-widest">WOLF XBD</div>
                  <div className="text-white/20 text-sm mt-2">{product.category}</div>
                </div>
              </div>
            )}
            {product.badge && (
              <div className="absolute top-4 left-4 bg-[#E50914] text-white text-[9px] font-black tracking-[0.2em] px-3 py-1">
                {product.badge}
              </div>
            )}
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#E50914]/40 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#E50914]/40 pointer-events-none" />
          </motion.div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 flex-shrink-0 overflow-hidden border-2 transition-all duration-200 ${
                    selectedImage === i ? 'border-[#E50914]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  {!imageError[i] ? (
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                      onError={() => {
                        const errs = [...imageError];
                        errs[i] = true;
                        setImageError(errs);
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-[#111] flex items-center justify-center">
                      <span className="text-white/20 text-xs">IMG</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          {/* Category & Name */}
          <div>
            <div className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase mb-2">
              {product.category}
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-widest text-white leading-tight">
              {product.name.toUpperCase()}
            </h1>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <div className="font-display text-3xl text-white tracking-widest">
              {formatPrice(product.price)}
            </div>
            {product.badge && (
              <div className="bg-[#E50914]/10 border border-[#E50914]/30 text-[#E50914] text-[9px] font-black tracking-[0.2em] px-3 py-1">
                {product.badge}
              </div>
            )}
          </div>

          {/* Sizes */}
          {product.sizes && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/60">
                  Size: <span className="text-white">{selectedSize}</span>
                </span>
                <button className="text-[10px] text-white/30 hover:text-white tracking-widest uppercase border-b border-white/10 hover:border-white/40 transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3 py-3 text-xs font-bold tracking-widest border transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-white text-black border-white'
                        : 'border-white/20 text-white/60 hover:border-white/60 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-white/60 mb-3">
              Quantity
            </div>
            <div className="flex items-center gap-0 w-fit border border-white/20">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
              >
                <Minus size={14} />
              </button>
              <div className="w-14 h-12 flex items-center justify-center text-white font-bold text-sm border-x border-white/20">
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <motion.button
              onClick={handleAddToCart}
              className={`flex-1 py-4 text-xs font-black tracking-[0.25em] uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
                addedToCart
                  ? 'bg-green-600 text-white'
                  : 'bg-[#E50914] hover:bg-[#b8070f] text-white'
              }`}
              whileTap={{ scale: 0.98 }}
            >
              {addedToCart ? (
                <>
                  <Check size={14} /> ADDED
                </>
              ) : (
                <>
                  <ShoppingBag size={14} /> ADD TO CART
                </>
              )}
            </motion.button>
            <button
              onClick={() => toggleItem(product)}
              className={`w-14 border flex items-center justify-center transition-all duration-200 ${
                inWishlist
                  ? 'bg-[#E50914]/10 border-[#E50914] text-[#E50914]'
                  : 'border-white/20 text-white/60 hover:border-white/60 hover:text-white'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart size={16} className={inWishlist ? 'fill-[#E50914]' : ''} />
            </button>
            <button
              onClick={handleShare}
              className="w-14 border border-white/20 text-white/60 hover:border-white/60 hover:text-white flex items-center justify-center transition-all duration-200"
              aria-label="Share product"
            >
              <Share2 size={16} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4 py-4 border-t border-white/5">
            {[
              { icon: '🚚', text: 'Free Delivery Over ৳5000' },
              { icon: '💳', text: 'Cash On Delivery' },
              { icon: '✓', text: 'Premium Quality' },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-white/40 text-xs">
                <span>{badge.icon}</span>
                <span className="tracking-wide">{badge.text}</span>
              </div>
            ))}
          </div>

          {/* Accordion sections */}
          <div className="border-t border-white/5">
            {sections.map((section) => (
              <div key={section.id} className="border-b border-white/5">
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="w-full flex items-center justify-between py-4 text-xs font-bold tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
                >
                  {section.label}
                  {expandedSection === section.id ? (
                    <ChevronUp size={14} className="text-[#E50914]" />
                  ) : (
                    <ChevronDown size={14} className="text-white/40" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedSection === section.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 text-white/50 text-sm leading-relaxed whitespace-pre-line">
                        {section.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
