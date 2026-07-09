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
} from 'motion/react';
import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenPlanner: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const BORDER_DARK = 'linear-gradient(to right, rgba(64,160,192,0.32), rgba(92,180,132,0.32))';
const BORDER_LIGHT = 'linear-gradient(to right, rgba(19,132,165,0.18), rgba(51,188,103,0.18))';

// ── Shared capsule border wrapper ──────────────────────────────
function CapsuleWrap({
  theme, shadow = true, children, progressVal,
}: { theme: string; shadow?: boolean; children: React.ReactNode; progressVal?: any }) {
  // Linearly transition border and shadow colors out to transparent as scroll progress advances
  const borderOpacity = progressVal 
    ? useTransform(progressVal, [0, 0.45], [1, 0]) 
    : 1;

  const shadowOpacity = progressVal 
    ? useTransform(progressVal, [0, 0.35], [0.07, 0]) 
    : 0.07;

  const borderStyle = progressVal
    ? useTransform(
        progressVal,
        [0, 0.45],
        [
          theme === 'dark' ? BORDER_DARK : BORDER_LIGHT,
          'linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0))'
        ]
      )
    : (theme === 'dark' ? BORDER_DARK : BORDER_LIGHT);

  const shadowStyle = progressVal
    ? useTransform(
        progressVal,
        [0, 0.35],
        [
          `0 6px 28px rgba(0,0,0,0.07)`,
          `0 0px 0px rgba(0,0,0,0)`
        ]
      )
    : (shadow ? `0 6px 28px rgba(0,0,0,0.07)` : 'none');

  return (
    <motion.div
      className="p-[1px] rounded-full"
      style={{ 
        background: borderStyle,
        boxShadow: shadowStyle
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Navbar({
  activeSection, onNavigate, theme, onToggleTheme,
}: NavbarProps) {
  const [lang, setLang] = useState<'id' | 'en'>('en');
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position
  const { scrollY } = useScroll();

  // Raw 0→1 over first 80px of page scroll - very responsive
  const rawProgress = useTransform(scrollY, [0, 80], [0, 1], { clamp: true });

  // Extremely responsive scroll spring with higher stiffness and zero overshoot
  const progress: MotionValue<number> = useSpring(rawProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  // Track boolean state for pointer-events and content swap
  useEffect(() => {
    return progress.on('change', (v) => setIsScrolled(v > 0.85));
  }, [progress]);

  // ── Derived motion values ───────────────────────────────────
  // Fade out standalone capsules immediately at the end of the slide, no lingering half-opacity blur
  const sideOpacity  = useTransform(progress, [0, 0.8, 0.85], [1, 1, 0]);
  
  // Calculate window width safely
  const [winWidth, setWinWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setWinWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Distance from screen edges to center capsule edge
  // Kapsul kiri ada di px-8 (32px) dari kiri. Lebarnya ~120px. 
  // Center ada di 50% layar. Maka jarak geser kiri ke kanan = (winWidth / 2) - padding - half-capsule.
  const slideDistanceLeft = winWidth / 2 - 32 - 60;
  const slideDistanceRight = winWidth / 2 - 32 - 60;

  const leftX        = useTransform(progress, [0, 0.85], [0, slideDistanceLeft]);
  const rightX       = useTransform(progress, [0, 0.85], [0, -slideDistanceRight]);

  // Wings that grow inside the center capsule only at the very end of scroll
  const wingOpacity      = useTransform(progress, [0.85, 0.98, 1], [0, 0, 1]);
  const logoWingW        = useTransform(progress, [0.85, 1], [0, 158]);
  const actionsWingW     = useTransform(progress, [0.85, 1], [0, 128]);

  // Inner padding/gap of center capsule (contracts slightly to make room for wings)
  const innerPx = useTransform(progress, [0, 1], [28, 14]);
  const innerGap = useTransform(progress, [0, 1], [28, 13]);

  const navItems = [
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about',    label: 'About'    },
    { id: 'contact',  label: 'Contact'  },
  ];

  const glassBg = theme === 'dark' ? 'rgba(6,10,16,0.88)' : 'rgba(255,255,255,0.88)';

  // ── Micro helpers ───────────────────────────────────────────
  const Divider = () => (
    <div 
      className="w-px h-3.5 shrink-0 mx-1.5" 
      style={{ 
        backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)' 
      }} 
    />
  );

  const LangButtons = ({ small = false }: { small?: boolean }) => (
    <div className={`flex items-center gap-1 font-mono font-bold ${small ? 'text-[10px]' : 'text-xs'}`}>
      <button
        onClick={() => setLang('id')}
        className={`cursor-pointer transition-colors duration-200 ${lang === 'id' ? 'text-brand-teal' : 'text-text-muted hover:text-text-primary'}`}
      >ID</button>
      <span className="text-text-muted/30">/</span>
      <button
        onClick={() => setLang('en')}
        className={`cursor-pointer transition-colors duration-200 ${lang === 'en' ? 'text-brand-teal' : 'text-text-muted hover:text-text-primary'}`}
      >EN</button>
    </div>
  );

  const ThemeBtn = ({ size = 14 }: { size?: number }) => (
    <button
      onClick={onToggleTheme}
      className="p-1 rounded-full text-text-muted hover:text-text-primary transition-colors cursor-pointer shrink-0"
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

  // ── Render ──────────────────────────────────────────────────
  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      {/* Outer row — anchors left and right capsules */}
      <div className="relative w-full flex items-center justify-between px-8 sm:px-10 py-5">

        {/* ════ LEFT: Logo Capsule ════ */}
        <motion.div
          style={{
            opacity: sideOpacity,
            x: leftX,
          }}
          className={isScrolled ? 'pointer-events-none' : 'pointer-events-auto'}
        >
          <CapsuleWrap theme={theme} shadow={false} progressVal={progress}>
            <motion.div
              className="flex items-center gap-2.5 px-4 rounded-full h-[36px] justify-center"
              style={{ 
                backgroundColor: glassBg,
                // Dynamically fade out the backdrop filter blur as it nears the center
                backdropFilter: useTransform(progress, [0, 0.7], ['blur(16px)', 'blur(0px)']),
                WebkitBackdropFilter: useTransform(progress, [0, 0.7], ['blur(16px)', 'blur(0px)'])
              }}
            >
              <img
                src="/assets/Logo.png"
                alt="Akma Digital Logo"
                className="w-5 h-5 object-contain flex-shrink-0"
              />
              <span className="font-display font-bold tracking-tight text-text-primary text-[12px] whitespace-nowrap">
                Akma <span className="text-brand-green">Digital</span>
              </span>
            </motion.div>
          </CapsuleWrap>
        </motion.div>

        {/* ════ CENTER: Nav Capsule — permanently absolute-centered ════ */}
        <div className="absolute left-1/2 top-0 h-full flex items-center -translate-x-1/2 pointer-events-auto">
          <CapsuleWrap theme={theme}>
            <div
              className="flex items-center rounded-full backdrop-blur-2xl overflow-hidden h-[36px]"
              style={{ backgroundColor: glassBg }}
            >

              {/* ── Logo wing (slides in from left when merged) ── */}
              <motion.div
                style={{ maxWidth: logoWingW, opacity: wingOpacity }}
                className="overflow-hidden flex-shrink-0"
              >
                <div className="flex items-center gap-2 pl-4 pr-1 whitespace-nowrap">
                  <img
                    src="/assets/Logo.png"
                    alt=""
                    className="w-[18px] h-[18px] object-contain flex-shrink-0"
                  />
                  <span className="font-display font-bold text-text-primary text-[11px] tracking-tight">
                    Akma <span className="text-brand-green">Digital</span>
                  </span>
                  <Divider />
                </div>
              </motion.div>

              {/* ── Nav links (always visible, padding/gap animate) ── */}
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
                      className={`relative font-sans text-[11px] sm:text-[12px] tracking-wide transition-colors
                        duration-200 cursor-pointer select-none whitespace-nowrap
                        ${isActive
                          ? 'text-text-primary font-semibold'
                          : 'text-text-secondary/70 hover:text-text-primary'}`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-dot"
                          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-teal"
                          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        />
                      )}
                    </button>
                  );
                })}
              </motion.div>

              {/* ── Actions wing (slides in from right when merged) ── */}
              <motion.div
                style={{ maxWidth: actionsWingW, opacity: wingOpacity }}
                className="overflow-hidden flex-shrink-0"
              >
                <div className="flex items-center gap-2 pl-1 pr-4 whitespace-nowrap">
                  <Divider />
                  <LangButtons small />
                  <Divider />
                  <ThemeBtn size={10} />
                </div>
              </motion.div>

            </div>
          </CapsuleWrap>
        </div>

        {/* ════ RIGHT: Actions Capsule ════ */}
        <motion.div
          style={{
            opacity: sideOpacity,
            x: rightX,
          }}
          className={isScrolled ? 'pointer-events-none' : 'pointer-events-auto'}
        >
          <CapsuleWrap theme={theme} shadow={false} progressVal={progress}>
            <motion.div
              className="flex items-center gap-2.5 px-4 rounded-full h-[36px] justify-center"
              style={{ 
                backgroundColor: glassBg,
                // Dynamically fade out the backdrop filter blur as it nears the center
                backdropFilter: useTransform(progress, [0, 0.7], ['blur(16px)', 'blur(0px)']),
                WebkitBackdropFilter: useTransform(progress, [0, 0.7], ['blur(16px)', 'blur(0px)'])
              }}
            >
              <LangButtons />
              <Divider />
              <ThemeBtn size={12} />
            </motion.div>
          </CapsuleWrap>
        </motion.div>

      </div>
    </header>
  );
}
