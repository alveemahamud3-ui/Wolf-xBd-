'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Share2, Globe, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success('You\'re on the list. Welcome to the pack. 🐺');
    setEmail('');
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5">
      {/* Newsletter Strip */}
      <div className="border-b border-white/5 py-16 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="font-display text-3xl md:text-4xl tracking-widest text-white">
              JOIN THE <span className="text-[#E50914]">PACK</span>
            </div>
            <p className="text-white/40 text-sm mt-2 tracking-wide">
              Exclusive drops, early access & wolf culture delivered.
            </p>
          </div>
          <form onSubmit={handleNewsletter} className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-dark flex-1 md:w-72 text-xs tracking-widest"
            />
            <button
              type="submit"
              className="bg-[#E50914] hover:bg-[#b8070f] text-white px-6 flex items-center gap-2 transition-colors text-xs font-bold tracking-widest uppercase"
            >
              SUBSCRIBE <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-6">
              <div className="font-display text-2xl tracking-widest">
                WOLF <span className="text-[#E50914]">XBD</span>
              </div>
              <div className="text-[9px] text-white/30 tracking-[0.4em] uppercase mt-1">
                Luxury Streetwear
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Born from the streets. Built for the fearless. Wolf XBD is more than a brand — it&apos;s a movement.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/share/1BfgnCaeQ6/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all duration-200"
                aria-label="Facebook"
              >
                <Share2 size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 glass flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all duration-200"
                aria-label="Instagram"
              >
                <Globe size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 glass flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all duration-200"
                aria-label="YouTube"
              >
                <Globe size={15} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-white mb-6">
              Shop
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'All Products', href: '/shop' },
                { label: 'New Arrivals', href: '/collections/new-drops' },
                { label: 'Apparel', href: '/collections/apparel' },
                { label: 'Footwear', href: '/collections/footwear' },
                { label: 'Accessories', href: '/collections/accessories' },
                { label: 'Sale', href: '/shop?sort=sale' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/40 hover:text-white text-sm transition-colors duration-200 tracking-wide"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-white mb-6">
              Info
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms & Conditions', href: '/terms' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/40 hover:text-white text-sm transition-colors duration-200 tracking-wide"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-white mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <div className="text-[10px] text-white/30 tracking-widest uppercase mb-1">Email</div>
                <a
                  href="mailto:wolfxbd.store@gmail.com"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  wolfxbd.store@gmail.com
                </a>
              </li>
              <li>
                <div className="text-[10px] text-white/30 tracking-widest uppercase mb-1">WhatsApp</div>
                <a
                  href="https://wa.me/9660572128173"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  +966 057 212 8173
                </a>
              </li>
              <li>
                <div className="text-[10px] text-white/30 tracking-widest uppercase mb-1">Facebook</div>
                <a
                  href="https://www.facebook.com/share/1BfgnCaeQ6/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  HUDAI
                </a>
              </li>
              <li>
                <div className="text-[10px] text-white/30 tracking-widest uppercase mb-1">Payment</div>
                <div className="text-white/60 text-sm">Cash On Delivery</div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-6 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs tracking-widest">
            © {new Date().getFullYear()} WOLF XBD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-xs text-white/25">
            <Link href="/privacy-policy" className="hover:text-white/60 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
