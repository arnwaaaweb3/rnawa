// src/components/ui/MediaTypeDrawer.tsx
'use client'

import { useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import {
  MdFolder,
  MdClose,
  MdVideoLibrary,
  MdPictureAsPdf,
  MdImage,
  MdCode,
  MdViewCarousel,
  MdLanguage,
  MdAutoStories,
} from 'react-icons/md'
import styles from './MediaTypeDrawer.module.css'
import { useTheme } from '@/context/ThemeContext'

// =========================
// Types
// =========================

export type MediaType = 'all' | 'video' | 'poster' | 'pdf' | 'github' | 'feeds' | 'website' | 'stories'

interface MediaTypeDrawerProps {
  activeMediaType: MediaType
  onMediaTypeChange: (type: MediaType) => void
}

// =========================
// Media Registry
// =========================

const MEDIA_TYPES: {
  label: string
  value: MediaType
  icon: React.ReactNode
}[] = [
  { label: 'Video', value: 'video', icon: <MdVideoLibrary size={18} /> },
  { label: 'PDF', value: 'pdf', icon: <MdPictureAsPdf size={18} /> },
  { label: 'Poster', value: 'poster', icon: <MdImage size={18} /> },
  { label: 'Repo', value: 'github', icon: <MdCode size={18} /> },
  { label: 'Feeds', value: 'feeds', icon: <MdViewCarousel size={18} /> },
  { label: 'Stories', value: 'stories', icon: <MdAutoStories size={18} /> },
  { label: 'Website', value: 'website', icon: <MdLanguage size={18} /> },
]

// =========================
// Component
// =========================

export const MediaTypeDrawer = ({
  activeMediaType,
  onMediaTypeChange,
}: MediaTypeDrawerProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const { darkMode, mounted } = useTheme()

  // =========================
  // Styles
  // =========================

  const drawerClass = `${styles.drawerWrapper} ${
    mounted && darkMode ? styles.darkModeActive : ''
  }`

  // =========================
  // Render
  // =========================

  return (
    <div className={drawerClass}>
      {/* Trigger Button */}
      <m.button
        className={`${styles.drawerTrigger} ${
          isDrawerOpen ? styles.triggerActive : ''
        }`}
        onClick={() => setIsDrawerOpen(!isDrawerOpen)}
        whileHover={{ scale: 1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isDrawerOpen ? <MdClose size={20} /> : <MdFolder size={20} />}
        <span className={styles.drawerLabel}>
          {isDrawerOpen ? 'CLOSE' : 'FORMAT'}
        </span>
      </m.button>

      <AnimatePresence>
        {isDrawerOpen && (
          <m.div
            initial={{ width: 0, opacity: 0, x: -20 }}
            animate={{ width: 'auto', opacity: 1, x: 0 }}
            exit={{ width: 0, opacity: 0, x: -20 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className={styles.horizontalDrawer}
          >
            <div className={styles.drawerContent}>
              {/* Reset Filter */}
              <m.button
                onClick={() => onMediaTypeChange('all')}
                className={`${styles.categoryTab} ${
                  activeMediaType === 'all' ? styles.activeCategory : ''
                }`}
              >
                <span className={styles.categoryTabText}>ALL</span>
              </m.button>

              {/* Media Types */}
              {MEDIA_TYPES.map((media) => (
                <m.button
                  key={media.value}
                  onClick={() => onMediaTypeChange(media.value)}
                  className={`${styles.categoryTab} ${
                    activeMediaType === media.value ? styles.activeCategory : ''
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={styles.categoryTabText}>
                    {media.icon} {media.label.toUpperCase()}
                  </span>
                </m.button>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}