// src/app/projects/[[...slug]]/ProjectsClientWrapper.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { m, AnimatePresence } from 'framer-motion';
import { Header } from '../../../components/layout/HeaderProjects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailPanel } from './ProjectDetailPanel';
import { useProjectFilters } from '../hooks/useProjectFilters';
import { useTheme } from '@/context/ThemeContext';
import { Project } from './types';
import CategoryBar from '@/components/ui/CategoryBar';
import { type MediaType } from '@/components/ui/MediaTypeDrawer';
import { createPortal } from 'react-dom';
import { BiSortAlt2 } from 'react-icons/bi';
import { type ProjectStatus } from '@/components/ui/StatusDrawer';
import styles from './styles/ProjectsClientWrapper.module.css';

interface WrapperProps {
  initialProjects: Project[];
  initialSelected: Project | null;
  slug: string | null;
}

export default function ProjectsClientWrapper({
  initialProjects,
  initialSelected,
  slug
}: WrapperProps) {
  const router = useRouter();
  const { theme, mounted, setIsSidebarOpen, setIsProjectDetailOpen } = useTheme();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [projects] = useState<Project[]>(initialProjects);
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const [showThemeTooltip, setShowThemeTooltip] = useState(false);
  const [showFilterTooltip, setShowFilterTooltip] = useState(false);

  const {
    mediaFilter,
    setMediaFilter,
    statusFilter,
    setStatusFilter,
    filteredProjects
  } = useProjectFilters(projects);

  const isDark = theme === 'dark';
  const selectedProject = initialSelected;
  const activePendingSlug =
    pendingSlug !== null && initialSelected?.slug === pendingSlug ? null : pendingSlug;
  const isDetailLoading = activePendingSlug !== null;
  const containerClass = `${styles.mainBackground} ${isDark ? styles.darkModeActive : ''}`;

  // =========================
  // Actions
  // =========================
  const handleExplore = (projectSlug: string) => {
    setPendingSlug(projectSlug);
    router.push(`/projects/${projectSlug}`, { scroll: false });
  };

  const closePanel = () => {
    setPendingSlug(null);
    router.push('/projects', { scroll: false });
  };

  // =========================
  // Side Effects
  // =========================
  useEffect(() => {
    const timer = setTimeout(() => {
      if (slug) {
        setIsSidebarOpen(false);
        setIsProjectDetailOpen(true);
      } else {
        setIsProjectDetailOpen(false);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [slug, setIsSidebarOpen, setIsProjectDetailOpen]);

  return (
    <>
      <main className={containerClass}>
        {/* Header Section */}
        <div style={{ position: 'relative' }}>
          <Header onToggleHover={setShowThemeTooltip} />
          <AnimatePresence>
            {showThemeTooltip && (
              <m.div className={styles.floatingTooltip}>
                {isDark ? 'Light Mode?' : 'Dark Mode?'}
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tombol Toggle & Bar Kontainer */}
        <div className={styles.filterSection}>
          <div
            className={styles.filterToggleWrapper}
            onMouseEnter={() => setShowFilterTooltip(true)}
            onMouseLeave={() => setShowFilterTooltip(false)}
            onFocus={() => setShowFilterTooltip(true)}
            onBlur={() => setShowFilterTooltip(false)}
          >
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`${styles.filterToggleBtn} ${isFilterOpen ? styles.isOpen : ''}`}
            >
              {isFilterOpen ? (
                <>✕ Close</>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BiSortAlt2 size={16} />
                  <span>Filter & Sort</span>
                </div>
              )}
            </button>

            <AnimatePresence>
              {!isFilterOpen && showFilterTooltip && (
                <m.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className={styles.filterTooltip}
                >
                  Filter by format & status
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <CategoryBar
            isOpen={isFilterOpen}
            activeCategory={mediaFilter as MediaType}
            onSelectCategory={setMediaFilter}
            activeStatus={statusFilter as ProjectStatus}
            onSelectStatus={setStatusFilter}
            className={isFilterOpen ? styles.barContainerAttached : undefined}
          />
        </div>

        {/* Project Grid */}
        <div className={styles.content}>
          <div className={styles.projectGrid}>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p, i) => (
                <ProjectCard
                  key={p._id}
                  project={p}
                  index={i}
                  isDetailLoading={isDetailLoading}
                  isSelected={selectedProject?.slug === p.slug || activePendingSlug === p.slug}
                  onExplore={handleExplore}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        <ProjectDetailPanel
          project={selectedProject}
          onClose={closePanel}
          onMediaTypeClick={(mediaType) => {
            setMediaFilter(mediaType);
            closePanel();
          }}
        />
      </main>

      {/* Portal Back Button */}
      {mounted && createPortal(
        <m.div className={styles.backButtonWrapper}>
          <button
            className={`${styles.backButton} ${isDark ? styles.darkModeButton : ''}`}
            onClick={() => router.push('/')}
          >
            ← Back
          </button>
        </m.div>,
        document.body
      )}
    </>
  );
}