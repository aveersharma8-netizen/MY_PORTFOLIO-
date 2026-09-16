import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [showTooltip, setShowTooltip] = useState(false);

  // Keyboard shortcut: Press 'T' to toggle theme (unless typing in an input/textarea)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is in an input, textarea, or contentEditable
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      // 't' or 'T' key without modifier keys
      if ((e.key === 't' || e.key === 'T') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        toggleTheme();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  const isDark = theme === 'dark';

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="hidden sm:flex items-center space-x-2 mr-3 px-3 py-1.5 rounded-full bg-ink/90 dark:bg-canvas/90 text-canvas dark:text-ink text-xs font-mono shadow-card pointer-events-none backdrop-blur-sm"
          >
            <span>Switch to {isDark ? 'Light' : 'Dark'} Mode</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] bg-canvas/20 dark:bg-ink/20 font-bold">
              T
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={toggleTheme}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label={`Toggle theme (currently ${theme}). Press T to switch.`}
        title={`Toggle theme (currently ${theme}). Press T to switch.`}
        className="relative group p-3.5 rounded-full bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-md border border-border-subtle dark:border-border-dark text-ink dark:text-canvas shadow-card hover:shadow-card-hover hover:border-vermilion dark:hover:border-vermilion transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-vermilion/50"
      >
        <div className="relative w-5 h-5 flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, scale: 0, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="absolute text-amber-400"
              >
                <Sun size={20} strokeWidth={2.2} />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, scale: 0, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -90, scale: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="absolute text-ink"
              >
                <Moon size={20} strokeWidth={2.2} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Ambient Ring Glow on Hover */}
        <span className="absolute inset-0 rounded-full bg-vermilion/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </motion.button>
    </div>
  );
};
