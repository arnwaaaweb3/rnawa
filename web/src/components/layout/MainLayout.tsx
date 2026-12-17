// src/components/layout/MainLayout.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { m, AnimatePresence, type Variants } from 'framer-motion';
import styles from './MainLayout.module.css';
import loadingStyles from '../../app/loading.module.css';
import { useTheme } from '@/context/ThemeContext';
import RealTimeClock from "../RealTimeClock";
import NawaLogo from '../../../public/nawa.webp';
import { useSidebarWidth } from '../../hooks/useSidebarWidth';

interface MainLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { text: "Me", url: "/me" },
  { text: "Connect", url: "/connect" },
  { text: "Services", url: "/services" },
  { text: "Projects", url: "/projects" },
  { text: "Documentation", url: "/docs" },
];

const immersiveRoutes = ['/projects', '/studio'];
const SPLASH_SESSION_KEY = 'rnawa_splash_shown';

const emptySubscribe = () => () => {};

function subscribeMobile(callback: () => void) {
  const mql = window.matchMedia('(max-width: 1023px)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getMobileSnapshot() {
  return window.matchMedia('(max-width: 1023px)').matches;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const rawSidebarWidth = useSidebarWidth();
  const pathname = usePathname();
  const { isSidebarOpen, setIsSidebarOpen, isProjectDetailOpen } = useTheme();

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, () => false);
  const isInSanityIframe = useSyncExternalStore(
    emptySubscribe,
    () => window.self !== window.top,
    () => false
  );

  const currentSidebarWidth = isHydrated ? rawSidebarWidth : 250;

  const isStudio = pathname?.startsWith('/studio');

  // 🛡️ Splash screen hanya muncul sekali per sesi & skip di /studio agar LCP cepat
  const [isLaunching, setIsLaunching] = useState(!isStudio);

  useEffect(() => {
    const inIframe = window.self !== window.top;
    let shouldSkip = Boolean(isStudio || inIframe);

    if (!shouldSkip) {
      try {
        if (sessionStorage.getItem(SPLASH_SESSION_KEY)) {
          shouldSkip = true;
        } else {
          sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
        }
      } catch {
        // Abaikan jika sessionStorage diblokir browser
      }
    }

    const timer = setTimeout(() => {
      setIsLaunching(false);
    }, shouldSkip ? 0 : 700);

    return () => clearTimeout(timer);
  }, [isStudio]);

  const isImmersive = immersiveRoutes.some(route =>
    pathname === route || pathname.startsWith(`${route}/`)
  );

  const shouldHideSidebarCompletely = isStudio || isInSanityIframe;
  const shouldShowBackgroundEffect = !isImmersive;

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 1023px)');

    const applySidebarState = (matches: boolean) => {
      if (matches) {
        setIsSidebarOpen(false);
      } else if (!isImmersive) {
        setIsSidebarOpen(true);
      }
    };

    // Jalankan sinkronisasi awal secara asynchronous agar tidak memicu cascading render
    const initTimer = setTimeout(() => applySidebarState(mql.matches), 0);

    const handleChange = (e: MediaQueryListEvent) => applySidebarState(e.matches);
    mql.addEventListener('change', handleChange);
    return () => {
      clearTimeout(initTimer);
      mql.removeEventListener('change', handleChange);
    };
  }, [isImmersive, setIsSidebarOpen]);

  // Fix: pindah ke luar render, ga recreate tiap frame
  const panelVariants = useMemo(() => (delay: number): Variants => ({
    open: {
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }
    },
    closed: {
      x: -currentSidebarWidth,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: delay * 0.5 }
    }
  }), [currentSidebarWidth]);

  const sidebarAnimate = isProjectDetailOpen ? "closed" : (isSidebarOpen ? "open" : "closed");

  const mainMargin = !isMobile && !shouldHideSidebarCompletely && isSidebarOpen && !isProjectDetailOpen
    ? currentSidebarWidth : 0;
  const mainWidth = !isMobile && !shouldHideSidebarCompletely && isSidebarOpen && !isProjectDetailOpen
    ? `calc(100% - ${currentSidebarWidth}px)` : '100%';

  return (
    <div
      className={styles.layoutRoot}
      data-sidebar={isSidebarOpen ? 'open' : 'closed'}
      data-immersive={isProjectDetailOpen}
    >
      
      {/* 🛡️ 1. FIRST LAUNCH APP SPLASH SCREEN GATE (ONCE PER SESSION) */}
      <AnimatePresence mode="wait">
        {isLaunching && (
          <m.div 
            className={loadingStyles.loadingContainer}
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 0.4, ease: "easeInOut" } 
            }}
            style={{ zIndex: 10000 }}
          >
            <div className={loadingStyles.brandWrapper}>
              
              {/* Logo nawa.webp dengan breathing transition animation */}
              <m.div 
                className={loadingStyles.logoContainer}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: [0.6, 1, 0.6],
                  scale: [0.97, 1, 0.97]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Image
                  src={NawaLogo}
                  alt="Nawa Logo"
                  width={72}
                  height={72}
                  className={loadingStyles.logoImage}
                  priority
                  unoptimized
                />
              </m.div>

              {/* Tips progress bar sekelas threads/meta */}
              <div className={loadingStyles.progressBarTrack}>
                <m.div 
                  className={loadingStyles.progressBarFill}
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              <p className={loadingStyles.statusText}>Loading...</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* 🌟 2. ORIGINAL APPLICATION SYSTEM */}
      {shouldShowBackgroundEffect && (
        <div className={styles.backgroundVeil}>
          <div className={styles.meshGradient} />
          <div className={styles.noiseOverlay} />
        </div>
      )}

      {!shouldHideSidebarCompletely && (
        <>
          <m.div
            variants={panelVariants(0.6)}
            initial="closed"
            animate={sidebarAnimate}
            className={`${styles.smPanel} ${styles.bg2}`}
            style={{ width: currentSidebarWidth }}
          />
          <m.div
            variants={panelVariants(0.3)}
            initial="closed"
            animate={sidebarAnimate}
            className={`${styles.smPanel} ${styles.bg1}`}
            style={{ width: currentSidebarWidth }}
          />
          <m.div
            variants={panelVariants(0.001)}
            initial="closed"
            animate={sidebarAnimate}
            className={`${styles.smPanel} ${styles.mainPanel}`}
            style={{ width: currentSidebarWidth }}
          >
            <button
              onClick={() => !isProjectDetailOpen && setIsSidebarOpen(!isSidebarOpen)}
              className={styles.magnetToggle}
              style={{
                cursor: isProjectDetailOpen ? 'not-allowed' : 'pointer',
                opacity: isProjectDetailOpen ? 0.5 : 1
              }}
            >
              {isSidebarOpen ? '«' : '»'}
            </button>

            <div className={styles.logoWrapper}>
              <Image src={NawaLogo} alt="Nawa Logo" className={styles.logo} width={80} height={80} priority unoptimized />
            </div>

            <p className={styles.navHeader}>Menu</p>

            <ul className={styles.sidebarList}>
              {navItems.map((item, i) => (
                <li key={i} className={styles.sidebarItem}>
                  <Link href={item.url}>{item.text}</Link>
                </li>
              ))}
            </ul>

            <div className={styles.clockWrapper}><RealTimeClock /></div>
          </m.div>
        </>
      )}

      <m.main
        className={`${styles.mainContent} ${isImmersive ? styles.immersiveContent : ''}`}
        style={{ marginLeft: mainMargin, width: mainWidth }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        suppressHydrationWarning
      >
        {children}
      </m.main>
    </div>
  );
}