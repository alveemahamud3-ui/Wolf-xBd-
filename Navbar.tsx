'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useWishlistStore } from '@/lib/store';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  {
    label: 'Collections',
    href: '/collections',
    children: [
      { label: 'New Drops', href: '/collections/new-drops' },
      { label: 'Apparel', href: '/collections/apparel' },
      { label: 'Footwear', href: '/collections/footwear' },
      { label: 'Accessories', href: '/collections/accessories' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const pathname = usePathname();
  const totalItems = useCartStore((s) => s.getTotalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#E50914] text-white text-center py-2 text-xs font-semibold tracking-widest uppercase overflow-hidden">
        <div className="flex">
          <div className="animate-marquee flex whitespace-nowrap">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="mx-8">
                🐺 FREE DELIVERY ON ORDERS OVER ৳5000 &nbsp;•&nbsp; WOLF XBD — LUXURY STREETWEAR &nbsp;•&nbsp; NEW DROP AVAILABLE NOW
              </span>
            ))}
          </div>
        </div>
      </div>

      <nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 md:w-10 md:h-10 relative">
                {/* Wolf SVG Logo */}
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="50,5 65,25 80,15 70,40 90,45 65,55 70,80 50,65 30,80 35,55 10,45 30,40 20,15 35,25" fill="none" stroke="white" strokeWidth="3"/>
                  <polygon points="50,20 60,35 75,30 65,50 80,55 60,62 65,80 50,68 35,80 40,62 20,55 35,50 25,30 40,35" fill="none" stroke="#E50914" strokeWidth="1.5" opacity="0.6"/>
                  <circle cx="50" cy="50" r="6" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="font-display text-xl md:text-2xl tracking-widest text-white leading-none">
                  WOLF <span className="text-[#E50914]">XBD</span>
                </div>
                <div className="text-[8px] tracking-[0.3em] text-white/40 uppercase">
                  Luxury Streetwear
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setCollectionsOpen(true)}
                    onMouseLeave={() => setCollectionsOpen(false)}
                  >
                    <button className="flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-white/80 hover:text-white transition-colors duration-200">
                      {link.label}
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-200 ${collectionsOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {collectionsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 glass border border-white/10 min-w-[180px] py-2"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-5 py-3 text-xs font-semibold tracking-widest uppercase text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-200 relative group ${
                      pathname === link.href ? 'text-white' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-[1px] bg-[#E50914] transition-all duration-300 ${
                        pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                )
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link href="/search" className="p-2 text-white/70 hover:text-white transition-colors">
                <Search size={18} />
              </Link>
              <Link href="/wishlist" className="p-2 text-white/70 hover:text-white transition-colors relative">
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#E50914] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link href="/cart" className="p-2 text-white/70 hover:text-white transition-colors relative">
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-[#E50914] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Link>
              <button
                className="lg:hidden p-2 text-white/70 hover:text-white"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-0 z-40 bg-black/98 backdrop-blur-2xl flex flex-col pt-32 px-8"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className="font-display text-4xl text-white hover:text-[#E50914] transition-colors duration-200 tracking-widest"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="mt-3 ml-4 flex flex-col gap-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="text-sm text-white/50 hover:text-white tracking-widest uppercase"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-8 flex gap-6 text-white/40 text-xs tracking-widest">
              <Link href="/wishlist" onClick={() => setMobileOpen(false)}>Wishlist</Link>
              <Link href="/cart" onClick={() => setMobileOpen(false)}>Cart</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
