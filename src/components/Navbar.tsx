/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenPlanner: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({ activeSection, onNavigate, onOpenPlanner, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  // Scroll-aware glass opacity: more opaque when scrolled for readability
  const glassOpacity = scrolled ? 0.92 : 0.82;
  const darkGlassBg = `rgba(6, 10, 16, ${glassOpacity})`;
  const lightGlassBg = `rgba(255, 255, 255, ${glassOpacity})`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center px-4 py-6 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative pointer-events-auto transition-all duration-500"
      >
        {/* Outer glow halo — subtle gradient backlighting */}
        <div
          className="absolute -inset-2 rounded-full blur-[14px] -z-10 pointer-events-none transition-opacity duration-500"
          style={{
            background: 'linear-gradient(to right, var(--color-gradient-start), var(--color-gradient-end))',
            opacity: theme === 'dark' ? (scrolled ? 0.08 : 0.15) : 0.05,
          }}
        />

        {/* Thin gradient border capsule */}
        <div
          className="p-[1px] rounded-full transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
          style={{
            background: theme === 'dark' 
              ? `linear-gradient(to right, rgba(64, 160, 192, ${scrolled ? 0.25 : 0.35}), rgba(92, 180, 132, ${scrolled ? 0.25 : 0.35}))`
              : `linear-gradient(to right, rgba(19, 132, 165, 0.15), rgba(51, 188, 103, 0.15))`,
          }}
        >
          {/* Glass interior */}
          <div
            className="flex items-center gap-5 sm:gap-7 px-7 py-3 rounded-full backdrop-blur-2xl shadow-sm transition-all duration-500"
            style={{
              backgroundColor: theme === 'dark' ? darkGlassBg : lightGlassBg,
            }}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative font-sans text-[13px] sm:text-[14px] tracking-wide transition-all duration-300 cursor-pointer select-none
                    ${isActive
                      ? 'dark:text-white text-text-primary font-medium'
                      : 'dark:text-slate-400 text-text-secondary/70 hover:dark:text-white hover:text-text-primary'
                    }`}
                >
                  {item.label}
                  {/* Active indicator dot */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-teal"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}

            {/* Vertical divider */}
            <div className="w-[1px] h-4 dark:bg-white/8 bg-black/8 shrink-0" />

            {/* Theme toggle */}
            <button
              onClick={onToggleTheme}
              className="p-1.5 rounded-full dark:text-slate-400 text-text-muted hover:dark:text-white hover:text-text-primary dark:hover:bg-white/5 hover:bg-black/5 transition-all cursor-pointer select-none shrink-0"
              aria-label="Toggle Theme"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -30, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 30, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'light' ? <Sun size={14} /> : <Moon size={14} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
