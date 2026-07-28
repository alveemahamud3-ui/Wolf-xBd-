import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: {
    default: 'Wolf XBD — Luxury Streetwear',
    template: '%s | Wolf XBD',
  },
  description:
    'Wolf XBD is a premium luxury streetwear brand. Shop exclusive drops of t-shirts, jeans, sneakers and accessories. Minimal. Modern. Fearless.',
  keywords: [
    'Wolf XBD',
    'luxury streetwear',
    'premium fashion Bangladesh',
    'streetwear brand',
    'exclusive drops',
    'sneakers',
    'denim',
    'wolf brand',
  ],
  authors: [{ name: 'Wolf XBD' }],
  creator: 'Wolf XBD',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://wolfxbd.store',
    title: 'Wolf XBD — Luxury Streetwear',
    description: 'Premium luxury streetwear. Exclusive drops. Minimal. Modern. Fearless.',
    siteName: 'Wolf XBD',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Wolf XBD Luxury Streetwear',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wolf XBD — Luxury Streetwear',
    description: 'Premium luxury streetwear. Exclusive drops. Minimal. Modern. Fearless.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ClothingStore',
              name: 'Wolf XBD',
              description: 'Premium luxury streetwear brand',
              url: 'https://wolfxbd.store',
              logo: 'https://wolfxbd.store/logo.png',
              sameAs: [
                'https://www.facebook.com/share/1BfgnCaeQ6/?mibextid=wwXIfr',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+9660572128173',
                contactType: 'customer service',
              },
            }),
          }}
        />
      </head>
      <body className="bg-black text-white antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '0',
              fontSize: '13px',
              letterSpacing: '0.05em',
            },
            success: {
              iconTheme: { primary: '#E50914', secondary: '#fff' },
            },
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
