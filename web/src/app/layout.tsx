// src/app/layout.tsx

import type { Metadata } from 'next';
import localFont from 'next/font/local';
import MainLayout from '../components/layout/MainLayout';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { SanityLive } from '@/sanity/lib/live';
import { draftMode, headers } from 'next/headers';
import { Suspense } from 'react';
import { DisableDraftMode } from '@/components/DisableDraftMode';
import VisualEditingComponent from '@/components/VisualEditing';
import LazyMotionWrapper from '@/components/LazyMotionWrapper';

// Font Optimization (Variable Font)
const lexend = localFont({
  src: "../../public/fonts/LexendVF.woff2",
  variable: '--font-lexend',
  display: 'swap',
  preload: true,
});

// Menggabungkan varian ZT Nature ke dalam satu font-family
const ztNature = localFont({
  src: [
    {
      path: "../../public/fonts/ZTNature-Thin.woff2",
      weight: '100',
      style: 'normal',
    },
    {
      path: "../../public/fonts/ZTNature-ThinItalic.woff2",
      weight: '100',
      style: 'italic',
    },
    {
      path: "../../public/fonts/ZTNature-Medium.woff2",
      weight: '500',
      style: 'normal',
    },
    {
      path: "../../public/fonts/ZTNature-Black.woff2",
      weight: '900',
      style: 'normal',
    },
    {
      path: "../../public/fonts/ZTNature-BlackItalic.woff2",
      weight: '900',
      style: 'italic',
    },
  ],
  variable: '--font-zt-nature',
  display: 'swap',
  preload: false, // Tidak perlu preload semua varian display font agar tidak memblokir font utama
});

// Metadata SEO
export const metadata: Metadata = {
  title: {
    default: 'Nawa | Web3 Portfolio Hub',
    template: '%s | Nawa'
  },
  description: 'Personal knowledge, views, and professional portfolio of Nawa.',
  metadataBase: new URL('https://rnawa.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nawa | Web3 Portfolio Hub',
    description: 'Personal knowledge, views, and professional portfolio.',
    url: 'https://rnawa.vercel.app',
    siteName: 'Nawa Portfolio',
    images: [
      {
        url: '/nawa.webp',
        width: 1200,
        height: 630,
        alt: 'Nawa Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nawa | Web3 Portfolio Hub',
    description: 'Web3 & AI Enthusiast Portfolio',
    creator: '@rnawaaaaa',
    images: ['/profil-nawa.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { isEnabled: isDraftMode } = await draftMode();
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html
      lang="en"
      className={`${lexend.variable} ${ztNature.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else if (theme === 'light') {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <LazyMotionWrapper>
            <MainLayout>
              {children}
              {isDraftMode && (
                <>
                  <VisualEditingComponent />
                  <DisableDraftMode />
                </>
              )}
            </MainLayout>
            <Suspense fallback={null}>
              <SanityLive />
            </Suspense>
          </LazyMotionWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}