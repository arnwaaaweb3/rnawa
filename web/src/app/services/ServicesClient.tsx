// src/app/services/ServicesClient.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { m, AnimatePresence } from 'framer-motion';
import ThemeToggle from '@/components/ui/ThemeToggle';
import styles from './page.module.css';

export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  deliverables: string[];
  tags: string[];
  featured?: boolean;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'graphic-design',
    number: '01',
    category: 'Visual Identity',
    title: 'Graphic Design',
    tagline: 'Bold visual systems, campaign key visuals, and distinctive brand assets.',
    description:
      'Translating concepts into sharp, memorable visual communication—from social media campaign kits and posters to cohesive brand identities built with strong typographic character.',
    image: '/services1.webp',
    deliverables: [
      'Brand Identity, Logos & Typography Systems',
      'Social Media Feeds, Posters & Campaign Key Visuals',
      'Presentation Decks & Digital Promotional Assets',
    ],
    tags: ['Graphic Design', 'Branding', 'Visual Identity'],
    featured: true,
  },
  {
    id: 'web-development',
    number: '02',
    category: 'Web Engineering',
    title: 'Web Development',
    tagline: 'Fast, interactive web platforms and modern full-stack applications.',
    description:
      'Building responsive, high-performance websites, Web3 interfaces, and headless CMS platforms engineered for smooth user experience and full content autonomy.',
    image: '/services2.webp',
    deliverables: [
      'Custom Next.js & React Web Applications',
      'Headless CMS (Sanity Studio) Integration',
      'Interactive UI Animations & Performance Optimization',
    ],
    tags: ['Next.js', 'TypeScript', 'Web3', 'Full-Stack'],
    featured: true,
  },
  {
    id: 'press-release',
    number: '03',
    category: 'Public Relations',
    title: 'Press Release',
    tagline: 'Clear, credible announcements crafted to capture media and audience attention.',
    description:
      'Structuring and writing publication-ready press releases, product launch announcements, and official statements tailored to resonate with journalists, stakeholders, and communities.',
    image: '/services3.webp',
    deliverables: [
      'Official Press Releases & Launch Announcements',
      'Media Kits & Editorial Story Angles',
      'Bilingual PR Copywriting (EN / ID)',
    ],
    tags: ['Public Relations', 'Copywriting', 'Media Outreach'],
  },
  {
    id: 'crisis-management',
    number: '04',
    category: 'Strategic Communications',
    title: 'Crisis Management',
    tagline: 'Rapid narrative control, reputation protection, and stakeholder alignment.',
    description:
      'Navigating sensitive situations and high-pressure moments with calm, structured communication strategies—minimizing reputational risk and rebuilding public trust.',
    image: '/services4.webp',
    deliverables: [
      'Crisis Response Strategy & Holding Statements',
      'Risk Assessment & Sentiment Monitoring',
      'Stakeholder & Community Damage-Control Messaging',
    ],
    tags: ['Crisis Comms', 'Reputation', 'PR Strategy'],
  },
  {
    id: 'video-editing',
    number: '05',
    category: 'Motion & Post-Production',
    title: 'Video Editing',
    tagline: 'Dynamic pacing, clean cuts, and engaging visual storytelling for digital screens.',
    description:
      'Turning raw footage into compelling short-form reels, promotional videos, and event recaps enhanced with tight pacing, motion graphics, and crisp audio balancing.',
    image: '/services5.webp',
    deliverables: [
      'Short-Form Social Content (Reels, TikTok, Shorts)',
      'Promotional Videos, Trailers & Event Recaps',
      'Motion Graphics, Subtitles & Color/Audio Polish',
    ],
    tags: ['Video Editing', 'Motion', 'Post-Production'],
  },
];

export default function ServicesClient() {
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);
  const router = useRouter();

  const selectedService =
    SERVICES_DATA.find((item) => item.id === activeId) ?? SERVICES_DATA[0];

  return (
    <div className={styles.page}>
      <div className={styles.pageWrapper}>
      {/* Hero Header */}
      <header className={styles.heroHeader}>
        <div className={styles.heroTopRow}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>Available for Collaborations &amp; Commissions</span>
          </div>

          <ThemeToggle className={styles.themeToggleBtn} />
        </div>

        <h1 className={styles.heroTitle}>
          Capabilities &amp; <span className={styles.accentText}>Services</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Combining visual design, web engineering, strategic public relations,
          and video storytelling to help brands and projects stand out with
          clarity.
        </p>
      </header>

      {/* Main Bento Grid */}
      <section className={styles.bentoGrid} aria-label="Service offerings">
        {SERVICES_DATA.map((service, index) => {
          const isSelected = service.id === activeId;

          return (
            <m.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              onClick={() => setActiveId(service.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(service.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              className={`${styles.serviceCard} ${
                service.featured ? styles.featuredCard : ''
              } ${isSelected ? styles.activeCard : ''}`}
            >
              {/* Background Image Layer */}
              <div className={styles.cardBgWrapper}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.cardBgImage}
                />
                <div className={styles.cardOverlay} />
              </div>

              {/* Card Foreground Content */}
              <div className={styles.cardContent}>
                <div className={styles.cardTopRow}>
                  <span className={styles.serviceNumber}>{service.number}</span>
                  <span className={styles.serviceCategory}>
                    {service.category}
                  </span>
                </div>

                <div className={styles.cardBottomRow}>
                  <h2 className={styles.cardTitle}>{service.title}</h2>
                  <p className={styles.cardTagline}>{service.tagline}</p>

                  <div className={styles.tagList}>
                    {service.tags.map((tag) => (
                      <span key={tag} className={styles.tagPill}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </m.article>
          );
        })}
      </section>

      {/* Active Service Deep-Dive & Deliverables Panel */}
      <section className={styles.detailSection} aria-live="polite">
        <AnimatePresence mode="wait">
          <m.div
            key={selectedService.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className={styles.detailCard}
          >
            <div className={styles.detailInfo}>
              <span className={styles.detailEyebrow}>
                Selected Scope — {selectedService.number} / {selectedService.category}
              </span>
              <h3 className={styles.detailTitle}>{selectedService.title}</h3>
              <p className={styles.detailDescription}>
                {selectedService.description}
              </p>

              <div className={styles.ctaGroup}>
                <Link href="/connect" className={styles.primaryCta}>
                  Start a Conversation &rarr;
                </Link>
                <Link href="/projects" className={styles.secondaryCta}>
                  View Related Works
                </Link>
              </div>
            </div>

            <div className={styles.deliverablesBox}>
              <h4 className={styles.deliverablesHeading}>Key Deliverables</h4>
              <ul className={styles.deliverablesList}>
                {selectedService.deliverables.map((item) => (
                  <li key={item} className={styles.deliverableItem}>
                    <span className={styles.checkMark}>✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </m.div>
        </AnimatePresence>
      </section>
      </div>

      <div className={styles.backButtonWrapper}>
        <button className={styles.backButton} onClick={() => router.push("/")}>
          ← Back
        </button>
      </div>
    </div>
  );
}