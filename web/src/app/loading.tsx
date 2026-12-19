// src/app/loading.tsx
'use client';

import { m, LazyMotion, domAnimation } from 'framer-motion';
import Image from 'next/image';
import styles from './loading.module.css';

export default function Loading() {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={styles.loadingContainer}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
      >
        <div className={styles.brandWrapper}>
          <m.div
            className={styles.logoContainer}
            initial={{ opacity: 1, scale: 0.97 }}
            animate={{
              opacity: [0.7, 1, 0.7],
              scale: [0.97, 1, 0.97],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Image
              src="/nawa.webp"
              alt="Nawa Logo"
              width={72}
              height={72}
              className={styles.logoImage}
              priority
              unoptimized
            />
          </m.div>

          <div className={styles.progressBarTrack}>
            <m.div
              className={styles.progressBarFill}
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <p className={styles.statusText}>Loading</p>
        </div>
      </m.div>
    </LazyMotion>
  );
}