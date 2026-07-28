'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/products';
import toast from 'react-hot-toast';

const SHIPPING_THRESHOLD = 5000;
const SHIPPING_COST = 120;

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, couponCode, couponDiscount, applyCoupon, removeCoupon } = useCartStore();
  const [couponInput, setCouponInput] = useState('');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const subtotal = getSubtotal();
  const discountAmount = couponDiscount > 0 ? Math.round(subtotal * (couponDiscount / 100)) : 0;
  const shipping = subtotal - discountAmount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal - discountAmount + shipping;

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (success) {
      toast.success(`Coupon applied! ${couponDiscount}% off`);
      setCouponInput('');
    } else {
      toast.error('Invalid coupon code');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-32 flex items-center justify-center px-6">
        <div className="text-center">
          <ShoppingBag size={48} className="text-white/10 mx-auto mb-6" />
          <h1 className="font-display text-4xl tracking-widest text-white mb-4">YOUR CART</h1>
          <p className="text-white/40 text-sm mb-8 tracking-wide">Your cart is empty. Start shopping.</p>
          <Link
            href="/shop"
            className="bg-[#E50914] hover:bg-[#b8070f] text-white text-xs font-black tracking-[0.25em] uppercase px-10 py-4 inline-flex items-center gap-3 transition-colors"
          >
            SHOP NOW <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-[1px] w-6 bg-[#E50914]" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-[#E50914] uppercase">Review</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl tracking-widest text-white">
            YOUR CART
          </h1>
          <p className="text-white/40 text-sm mt-2">{items.length} item{items.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {/* Header row */}
            <div className="hidden md:grid grid-cols-12 gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-white/30 pb-4 border-b border-white/5 mb-4">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <AnimatePresence>
              {items.map((item) => {
                const imgKey = `${item.product.id}-${item.size}`;
                return (
                  <motion.div
                    key={imgKey}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-12 gap-4 items-center py-6 border-b border-white/5"
                  >
                    {/* Product info */}
                    <div className="col-span-12 md:col-span-6 flex gap-4 items-start">
                      <div className="relative w-20 h-20 flex-shrink-0 bg-[#0d0d0d] overflow-hidden">
                        {!imageErrors[imgKey] ? (
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            onError={() => setImageErrors((e) => ({ ...e, [imgKey]: true }))}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-white/10 text-xs">IMG</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.product.slug}`}
                          className="text-sm font-semibold text-white hover:text-[#E50914] transition-colors line-clamp-2"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-white/40 mt-1">{item.product.category}</p>
                        {item.size && (
                          <p className="text-[10px] text-white/30 mt-1 tracking-widest uppercase">
                            Size: {item.size}
                          </p>
                        )}
                        {/* Mobile price */}
                        <p className="md:hidden text-sm font-bold text-white mt-2">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="hidden md:flex col-span-2 justify-center text-sm font-semibold text-white">
                      {formatPrice(item.product.price)}
                    </div>

                    {/* Quantity */}
                    <div className="col-span-8 md:col-span-2 flex items-center justify-start md:justify-center">
                      <div className="flex items-center border border-white/20">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.size)}
                          className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-10 text-center text-sm font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.size)}
                          className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Total + Remove */}
                    <div className="col-span-4 md:col-span-2 flex items-center justify-end gap-3">
                      <span className="text-sm font-bold text-white">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => {
                          removeItem(item.product.id, item.size);
                          toast.success('Item removed');
                        }}
                        className="text-white/30 hover:text-[#E50914] transition-colors"
                        aria-label="Remove item"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Continue Shopping */}
            <div className="pt-6">
              <Link
                href="/shop"
                className="text-xs font-bold tracking-widest uppercase text-white/40 hover:text-white flex items-center gap-2 transition-colors"
              >
                ← CONTINUE SHOPPING
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#0a0a0a] border border-white/5 p-6 sticky top-28">
              <h2 className="font-display text-2xl tracking-widest text-white mb-6">
                ORDER SUMMARY
              </h2>

              {/* Coupon */}
              <div className="mb-6">
                {couponCode ? (
                  <div className="flex items-center justify-between bg-[#E50914]/10 border border-[#E50914]/30 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Tag size={12} className="text-[#E50914]" />
                      <span className="text-[#E50914] text-xs font-bold tracking-widest">{couponCode} ({couponDiscount}% OFF)</span>
                    </div>
                    <button onClick={removeCoupon} className="text-white/40 hover:text-white">
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  <div className="flex">
                    <input
                      type="text"
                      placeholder="COUPON CODE"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="input-dark text-xs tracking-widest flex-1"
                      onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                    />
                    <button
                      onClick={handleApplyCoupon}
                      className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold tracking-widest px-4 transition-colors"
                    >
                      APPLY
                    </button>
                  </div>
                )}
                <p className="text-white/20 text-[10px] mt-2">Try: WOLF10, WOLFXBD, PREMIUM20</p>
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 text-sm pb-4 border-b border-white/5">
                <div className="flex justify-between text-white/60">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#E50914]">
                    <span>Discount ({couponDiscount}%)</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/60">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-green-400">FREE</span> : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-white/25 text-[10px]">
                    Add {formatPrice(SHIPPING_THRESHOLD - (subtotal - discountAmount))} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center py-4">
                <span className="font-bold text-white tracking-wide">Total</span>
                <span className="font-display text-2xl text-white tracking-widest">
                  {formatPrice(total)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-[#E50914] hover:bg-[#b8070f] text-white text-xs font-black tracking-[0.25em] uppercase py-4 flex items-center justify-center gap-3 transition-colors mt-4"
              >
                CHECKOUT <ArrowRight size={14} />
              </Link>

              <div className="mt-4 text-center">
                <p className="text-white/20 text-[10px] tracking-widest">💳 CASH ON DELIVERY AVAILABLE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
