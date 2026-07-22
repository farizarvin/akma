/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
  AnimatePresence
} from 'motion/react';
import { Sun, Moon, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenPlanner: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const BORDER_DARK = 'linear-gradient(to right, rgba(64,160,192,0.32), rgba(92,180,132,0.32))';
const BORDER_LIGHT = 'linear-gradient(to right, rgba(19,132,165,0.18), rgba(51,188,103,0.18))';

function CapsuleWrap({
  theme, shadow = true, children,
}: { theme: string; shadow?: boolean; children: React.ReactNode }) {
  return (
    <div
      className="p-[1px] rounded-full"
      style={{
        background: theme === 'dark' ? BORDER_DARK : BORDER_LIGHT,
        boxShadow: shadow ? '0 6px 28px rgba(0,0,0,0.07)' : 'none',
      }}
    >
      {children}
    </div>
  );
}

export default function Navbar({
  activeSection, onNavigate, theme, onToggleTheme,
}: NavbarProps) {
  const [lang, setLang] = useState<'id' | 'en'>('en');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track scroll position
  const { scrollY } = useScroll();

  // Raw 0→1 over first 80px of page scroll - very responsive
  const rawProgress = useTransform(scrollY, [0, 80], [0, 1], { clamp: true });

  const progress: MotionValue<number> = useSpring(rawProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  useEffect(() => {
    return progress.on('change', (v) => setIsScrolled(v > 0.5));
  }, [progress]);

  const sideOpacity = useTransform(progress, [0, 0.5], [1, 0]);

  const wingOpacity  = useTransform(progress, [0.2, 0.7], [0, 1]);
  const logoWingW    = useTransform(progress, [0.2, 0.7], [0, 185]);
  const actionsWingW = useTransform(progress, [0.2, 0.7], [0, 145]);

  const innerPx = useTransform(progress, [0, 1], [36, 20]);
  const innerGap = useTransform(progress, [0, 1], [32, 18]);

  const navItems = [
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact',   label: 'Contact'   },
  ];

  const glassBg = theme === 'dark' ? 'rgba(6,10,16,0.92)' : 'rgba(255,255,255,0.92)';

  const Divider = () => (
    <div 
      className="w-px h-4 shrink-0 mx-1.5 sm:mx-2" 
      style={{ 
        backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)' 
      }} 
    />
  );

  const LangButtons = ({ small = false }: { small?: boolean }) => (
    <div className={`flex items-center gap-1 font-mono font-bold ${small ? 'text-xs' : 'text-xs'}`}>
      <button
        onClick={() => setLang('id')}
        className={`cursor-pointer transition-colors duration-200 ${lang === 'id' ? 'text-brand-teal font-extrabold' : 'text-text-muted hover:text-text-primary'}`}
      >ID</button>
      <span className="text-text-muted/30">/</span>
      <button
        onClick={() => setLang('en')}
        className={`cursor-pointer transition-colors duration-200 ${lang === 'en' ? 'text-brand-teal font-extrabold' : 'text-text-muted hover:text-text-primary'}`}
      >EN</button>
    </div>
  );

  const ThemeBtn = ({ size = 16 }: { size?: number }) => (
    <button
      onClick={onToggleTheme}
      className="p-1.5 rounded-full text-text-muted hover:text-text-primary transition-colors cursor-pointer shrink-0"
      aria-label="Toggle Theme"
    >
      <motion.div
        key={theme}
        initial={{ rotate: -20, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {theme === 'light'
          ? <Sun  size={size} className="text-text-primary" />
          : <Moon size={size} className="text-text-primary" />}
      </motion.div>
    </button>
  );

  const handleMobileNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      
      {/* ═════════════════════════════════════════════════════════
          MOBILE NAVBAR (< md / < 768px): Single Clean Floating Capsule
          ═════════════════════════════════════════════════════════ */}
      <div className="md:hidden w-full px-4 py-3 pointer-events-auto">
        <CapsuleWrap theme={theme}>
          <div
            className="flex items-center justify-between px-4 h-[46px] rounded-full backdrop-blur-xl"
            style={{ backgroundColor: glassBg }}
          >
            {/* Left: Brand Logo */}
            <div 
              onClick={() => handleMobileNavClick('hero')} 
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src="/assets/Logo.png"
                alt="Akma Digital Logo"
                className="w-5 h-5 object-contain shrink-0"
              />
              <span className="font-display font-bold tracking-tight text-text-primary text-xs whitespace-nowrap">
                Akma <span className="text-brand-green">Digital</span>
              </span>
            </div>

            {/* Right: Lang, Theme & Hamburger */}
            <div className="flex items-center gap-1.5">
              <LangButtons small />
              <Divider />
              <ThemeBtn size={15} />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 rounded-full text-text-primary hover:bg-surface-container transition-colors cursor-pointer shrink-0"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </CapsuleWrap>

        {/* Mobile Dropdown Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 p-4 rounded-2xl border border-border-subtle bg-surface-card shadow-2xl backdrop-blur-2xl pointer-events-auto space-y-2"
              style={{ backgroundColor: glassBg }}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleMobileNavClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'bg-brand-teal text-white shadow-sm'
                        : 'text-text-primary hover:bg-surface-container'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═════════════════════════════════════════════════════════
          DESKTOP NAVBAR (≥ md): 3-Capsule Merging Glassbar
          ═════════════════════════════════════════════════════════ */}
      <div className="hidden md:flex relative w-full items-center justify-between px-8 sm:px-10 py-5">

        {/* ════ LEFT: Logo Capsule ════ */}
        <motion.div
          style={{ opacity: sideOpacity }}
          className={isScrolled ? 'pointer-events-none' : 'pointer-events-auto'}
        >
          <CapsuleWrap theme={theme} shadow={false}>
            <motion.div
              className="flex items-center gap-3 px-5 rounded-full h-[46px] justify-center"
              style={{
                backgroundColor: glassBg,
                backdropFilter: useTransform(progress, [0, 0.5], ['blur(16px)', 'blur(0px)']),
                WebkitBackdropFilter: useTransform(progress, [0, 0.5], ['blur(16px)', 'blur(0px)'])
              }}
            >
              <img
                src="/assets/Logo.png"
                alt="Akma Digital Logo"
                className="w-6 h-6 object-contain flex-shrink-0"
              />
              <span className="font-display font-bold tracking-tight text-text-primary text-sm whitespace-nowrap">
                Akma <span className="text-brand-green">Digital</span>
              </span>
            </motion.div>
          </CapsuleWrap>
        </motion.div>

        {/* ════ CENTER: Nav Capsule ════ */}
        <div className="absolute left-1/2 top-0 h-full flex items-center -translate-x-1/2 pointer-events-auto">
          <CapsuleWrap theme={theme}>
            <div
              className="flex items-center rounded-full backdrop-blur-2xl overflow-hidden h-[46px]"
              style={{ backgroundColor: glassBg }}
            >

              {/* Logo wing */}
              <motion.div
                style={{ maxWidth: logoWingW, opacity: wingOpacity }}
                className="overflow-hidden flex-shrink-0"
              >
                <div className="flex items-center gap-2.5 pl-5 pr-1 whitespace-nowrap">
                  <img
                    src="/assets/Logo.png"
                    alt=""
                    className="w-5 h-5 object-contain flex-shrink-0"
                  />
                  <span className="font-display font-bold text-text-primary text-xs tracking-tight">
                    Akma <span className="text-brand-green">Digital</span>
                  </span>
                  <Divider />
                </div>
              </motion.div>

              {/* Nav links */}
              <motion.div
                className="flex items-center whitespace-nowrap"
                style={{
                  paddingLeft: innerPx,
                  paddingRight: innerPx,
                  gap: innerGap,
                }}
              >
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`relative font-sans text-xs sm:text-sm tracking-wide transition-colors
                        duration-200 cursor-pointer select-none whitespace-nowrap py-1
                        ${isActive
                          ? 'text-text-primary font-bold'
                          : 'text-text-secondary/70 hover:text-text-primary'}`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-dot"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-teal"
                          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        />
                      )}
                    </button>
                  );
                })}
              </motion.div>

              {/* Actions wing */}
              <motion.div
                style={{ maxWidth: actionsWingW, opacity: wingOpacity }}
                className="overflow-hidden flex-shrink-0"
              >
                <div className="flex items-center gap-2 pl-1 pr-5 whitespace-nowrap">
                  <Divider />
                  <LangButtons small />
                  <Divider />
                  <ThemeBtn size={14} />
                </div>
              </motion.div>

            </div>
          </CapsuleWrap>
        </div>

        {/* ════ RIGHT: Actions Capsule ════ */}
        <motion.div
          style={{ opacity: sideOpacity }}
          className={isScrolled ? 'pointer-events-none' : 'pointer-events-auto'}
        >
          <CapsuleWrap theme={theme} shadow={false}>
            <motion.div
              className="flex items-center gap-3 px-5 rounded-full h-[46px] justify-center"
              style={{
                backgroundColor: glassBg,
                backdropFilter: useTransform(progress, [0, 0.5], ['blur(16px)', 'blur(0px)']),
                WebkitBackdropFilter: useTransform(progress, [0, 0.5], ['blur(16px)', 'blur(0px)'])
              }}
            >
              <LangButtons />
              <Divider />
              <ThemeBtn size={16} />
            </motion.div>
          </CapsuleWrap>
        </motion.div>

      </div>
    </header>
  );
}
