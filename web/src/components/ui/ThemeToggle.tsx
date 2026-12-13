'use client';

import { FaSun, FaMoon } from 'react-icons/fa';
import { m, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle({ className }: { className?: string }) {
  const { darkMode, mounted, toggleDarkMode } = useTheme();

  return (
    <button
      onClick={toggleDarkMode}
      className={className}
      aria-label="Toggle dark mode"
      title={mounted ? (darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode') : ''}
    >
      <AnimatePresence mode="wait">
        {mounted ? (
          <m.span
            key={darkMode ? 'sun' : 'moon'}
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.25 }}
          >
            {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
          </m.span>
        ) : (
          <span style={{ width: 16, height: 16 }} />
        )}
      </AnimatePresence>
    </button>
  );
}
