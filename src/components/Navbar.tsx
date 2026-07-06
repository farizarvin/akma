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
  const [lang, setLang] = useState<'id' | 'en'>('en');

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
      {scrolled ? (
        /* ========================================================
           SCROLLED STATE: Single Unified Transparent Fixed Capsule
           ======================================================== */
        <motion.div
          key="scrolled-nav"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative pointer-events-auto transition-all duration-500"
        >
          {/* Outer glow halo */}
          <div
            className="absolute -inset-2 rounded-full blur-[14px] -z-10 pointer-events-none transition-opacity duration-500"
            style={{
              background: 'linear-gradient(to right, var(--color-gradient-start), var(--color-gradient-end))',
              opacity: theme === 'dark' ? 0.08 : 0.04,
            }}
          />

          {/* Border capsule */}
          <div
            className="p-[1px] rounded-full transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
            style={{
              background: theme === 'dark' 
                ? `linear-gradient(to right, rgba(64, 160, 192, 0.25), rgba(92, 180, 132, 0.25))`
                : `linear-gradient(to right, rgba(19, 132, 165, 0.15), rgba(51, 188, 103, 0.15))`,
            }}
          >
            {/* Interior Glass */}
            <div
              className="flex items-center gap-6 px-6 py-2.5 rounded-full backdrop-blur-2xl shadow-sm transition-all duration-500"
              style={{
                backgroundColor: theme === 'dark' ? darkGlassBg : lightGlassBg,
              }}
            >
              {/* Logo block */}
              <div className="flex items-center gap-2 select-none pr-1">
                <img 
                  src="/assets/Logo.png" 
                  alt="Akma Digital Logo" 
                  className="w-6 h-6 object-contain"
                />
                <span className="font-display font-bold tracking-tight text-text-primary text-xs sm:text-sm">
                  Akma <span className="text-brand-green">Digital</span>
                </span>
              </div>

              {/* Divider */}
              <div className="w-[1px] h-3.5 dark:bg-white/10 bg-black/10 shrink-0" />

              {/* Menu Pages Links */}
              <div className="flex items-center gap-4 sm:gap-5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`relative font-sans text-[12px] sm:text-[13px] tracking-wide transition-all duration-300 cursor-pointer select-none
                        ${isActive
                          ? 'text-text-primary font-semibold'
                          : 'text-text-secondary/70 hover:text-text-primary'
                        }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-active-dot-scroll"
                          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-teal"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="w-[1px] h-3.5 dark:bg-white/10 bg-black/10 shrink-0" />

              {/* Language Selector */}
              <div className="flex items-center gap-1 text-[10px] font-mono font-bold">
                <button 
                  onClick={() => setLang('id')} 
                  className={`transition-colors cursor-pointer ${lang === 'id' ? 'text-brand-teal' : 'text-text-muted hover:text-text-primary'}`}
                >
                  ID
                </button>
                <span className="text-text-muted/30">/</span>
                <button 
                  onClick={() => setLang('en')} 
                  className={`transition-colors cursor-pointer ${lang === 'en' ? 'text-brand-teal' : 'text-text-muted hover:text-text-primary'}`}
                >
                  EN
                </button>
              </div>

              {/* Divider */}
              <div className="w-[1px] h-3.5 dark:bg-white/10 bg-black/10 shrink-0" />

              {/* Theme toggle */}
              <button
                onClick={onToggleTheme}
                className="p-1 rounded-full text-text-muted hover:text-text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer shrink-0"
                aria-label="Toggle Theme"
              >
                <motion.div
                  key={theme}
                  initial={{ rotate: -30, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 30, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {theme === 'light' ? <Sun size={12} className="text-text-primary" /> : <Moon size={12} className="text-text-primary" />}
                </motion.div>
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        /* ========================================================
           UNSCROLLED STATE: Split Standalone Capsules
           ======================================================== */
        <div className="w-full flex items-center justify-between px-2 sm:px-8 pointer-events-none">
          {/* Logo Branding */}
          <div className="pointer-events-auto select-none">
            <div
              className="p-[1px] rounded-full transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
              style={{
                background: theme === 'dark' 
                  ? `linear-gradient(to right, rgba(64, 160, 192, 0.35), rgba(92, 180, 132, 0.35))`
                  : `linear-gradient(to right, rgba(19, 132, 165, 0.15), rgba(51, 188, 103, 0.15))`,
              }}
            >
              <div
                className="flex items-center gap-3 px-5 py-2.5 rounded-full backdrop-blur-2xl transition-all duration-500"
                style={{
                  backgroundColor: theme === 'dark' ? darkGlassBg : lightGlassBg,
                }}
              >
                <img 
                  src="/assets/Logo.png" 
                  alt="Akma Digital Logo" 
                  className="w-9 h-9 object-contain"
                />
                <span className="font-display font-bold tracking-tight text-text-primary text-sm sm:text-base pr-1">
                  Akma <span className="text-brand-green">Digital</span>
                </span>
              </div>
            </div>
          </div>

          {/* Menu Pages (Centered) */}
          <div className="absolute left-1/2 -translate-x-1/2 flex justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative pointer-events-auto transition-all duration-500"
            >
              <div
                className="p-[1px] rounded-full transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                style={{
                  background: theme === 'dark' 
                    ? `linear-gradient(to right, rgba(64, 160, 192, 0.25), rgba(92, 180, 132, 0.25))`
                    : `linear-gradient(to right, rgba(19, 132, 165, 0.15), rgba(51, 188, 103, 0.15))`,
                }}
              >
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
                            ? 'text-text-primary font-semibold'
                            : 'text-text-secondary/70 hover:text-text-primary'
                          }`}
                      >
                        {item.label}
                        {isActive && (
                          <motion.div
                            layoutId="nav-active-dot"
                            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-teal"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Actions (Language & Toggle) */}
          <div className="pointer-events-auto select-none">
            <div
              className="p-[1px] rounded-full transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
              style={{
                background: theme === 'dark' 
                  ? `linear-gradient(to right, rgba(64, 160, 192, 0.35), rgba(92, 180, 132, 0.35))`
                  : `linear-gradient(to right, rgba(19, 132, 165, 0.15), rgba(51, 188, 103, 0.15))`,
              }}
            >
              <div
                className="flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-2xl transition-all duration-500"
                style={{
                  backgroundColor: theme === 'dark' ? darkGlassBg : lightGlassBg,
                }}
              >
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                  <button 
                    onClick={() => setLang('id')} 
                    className={`transition-colors cursor-pointer ${lang === 'id' ? 'text-brand-teal' : 'text-text-muted hover:text-text-primary'}`}
                  >
                    ID
                  </button>
                  <span className="text-text-muted/30">/</span>
                  <button 
                    onClick={() => setLang('en')} 
                    className={`transition-colors cursor-pointer ${lang === 'en' ? 'text-brand-teal' : 'text-text-muted hover:text-text-primary'}`}
                  >
                    EN
                  </button>
                </div>

                <div className="w-[1px] h-3.5 dark:bg-white/10 bg-black/10 shrink-0" />

                <button
                  onClick={onToggleTheme}
                  className="p-1 rounded-full text-text-muted hover:text-text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer shrink-0"
                  aria-label="Toggle Theme"
                >
                  <motion.div
                    key={theme}
                    initial={{ rotate: -30, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 30, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {theme === 'light' ? <Sun size={14} className="text-text-primary" /> : <Moon size={14} className="text-text-primary" />}
                  </motion.div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
