/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronDown,
  Github,
  Mail,
  Linkedin
} from 'lucide-react';

import Navbar from './components/Navbar';
import ParticleCanvas from './components/ParticleCanvas';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import ProjectPlanner from './components/ProjectPlanner';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark'; // default is dark as shown in the screenshot
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Setup live UTC/Local Clock to represent engineering accuracy and style
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Track active scroll sections to underline navbar items automatically
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sections = ['services', 'portfolio', 'about', 'contact-planner'];
      
      // If we are near the top, mark as hero
      if (scrollY < 200) {
        setActiveSection('hero');
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 280;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            // Map our custom sections to nav items
            if (section === 'contact-planner') {
              setActiveSection('contact');
            } else {
              setActiveSection(section);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('hero');
      return;
    }

    const sectionId = id === 'contact' ? 'contact-planner' : id;
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = el.offsetTop - 110;
      window.scrollTo({ top: offset, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const handleOpenPlanner = () => {
    navigateToSection('contact');
    // Ensure scroll completes, then flash planner highlight
    const plannerEl = document.getElementById('planner-section');
    if (plannerEl) {
      plannerEl.classList.add('ring-2', 'ring-brand-green', 'ring-offset-2', 'ring-offset-slate-950');
      setTimeout(() => {
        plannerEl.classList.remove('ring-2', 'ring-brand-green', 'ring-offset-2', 'ring-offset-slate-950');
      }, 1500);
    }
  };

  return (
    <div className="relative min-h-screen bg-bg-base text-text-secondary selection:bg-brand-teal selection:text-white overflow-x-hidden transition-colors duration-400">
      {/* ═══════════════════════════════════════════════
          LAYER 0: Deep radial gradient background
          ═══════════════════════════════════════════════ */}
      <div className="fixed inset-0 hero-bg-gradient pointer-events-none z-0" />

      {/* ═══════════════════════════════════════════════
          LAYER 1: Ambient blurred lighting orbs
          ═══════════════════════════════════════════════ */}
      <div className="fixed top-[15%] left-[10%] w-[42rem] h-[42rem] rounded-full bg-[#40a0c0] blur-[180px] pointer-events-none dark:mix-blend-screen mix-blend-multiply animate-ambient-left z-0" />
      <div className="fixed bottom-[10%] right-[8%] w-[38rem] h-[38rem] rounded-full bg-[#5cb484] blur-[160px] pointer-events-none dark:mix-blend-screen mix-blend-multiply animate-ambient-right z-0" />

      {/* ═══════════════════════════════════════════════
          LAYER 2: Procedural particle mesh canvas
          ═══════════════════════════════════════════════ */}
      <ParticleCanvas />

      {/* ═══════════════════════════════════════════════
          LAYER 3: Cinematic noise/grain overlay
          ═══════════════════════════════════════════════ */}
      <div className="fixed inset-0 noise-overlay pointer-events-none z-20" />

      {/* ═══════════════════════════════════════════════
          LAYER 4: Center spotlight glow
          ═══════════════════════════════════════════════ */}
      <div className="fixed inset-0 hero-center-spotlight pointer-events-none z-0" />

      {/* ═══════════════════════════════════════════════
          LAYER 5: Glassmorphism Navigation
          ═══════════════════════════════════════════════ */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={navigateToSection}
        onOpenPlanner={handleOpenPlanner}
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
      />

      {/* ═══════════════════════════════════════════════
          LAYER 6: Hero Content (text, CTA)
          ═══════════════════════════════════════════════ */}
      <section 
        id="hero"
        className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20 pb-16 z-10 text-center overflow-hidden"
      >
        {/* Main Heading — word-by-word stagger reveal */}
        <motion.h1
          className="font-display font-semibold text-[48px] sm:text-[60px] md:text-[72px] lg:text-[80px] tracking-[-0.03em] text-gradient leading-[1.1] max-w-5xl select-none"
          aria-label="Crafting Digital Excellence"
        >
          {['Crafting', 'Digital'].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.39, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block"
          >
            Excellence
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans dark:text-slate-400 text-text-secondary text-sm sm:text-base md:text-[17px] mt-7 max-w-lg leading-relaxed font-normal select-none"
        >
          Bespoke software solutions tailored to drive<br className="hidden sm:block" /> your business forward.
        </motion.p>

        {/* CTA Button — consistent across themes */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mt-12"
        >
          <div className="relative pointer-events-auto group">
            {/* Backlighting glow */}
            <div className="absolute -inset-2.5 rounded-lg bg-gradient-to-r from-[#00e5ff] to-[#33bc67] opacity-0 group-hover:opacity-20 blur-[14px] transition-all duration-700 pointer-events-none" />
            
            {/* Gradient border wrapper */}
            <div className="p-[1px] rounded-lg bg-gradient-to-r from-gradient-start/50 to-gradient-end/50 group-hover:from-gradient-start/80 group-hover:to-gradient-end/80 transition-all duration-500">
              <button
                onClick={handleOpenPlanner}
                className="px-9 py-3 rounded-[7px] dark:bg-[#060a10]/60 bg-white/80 backdrop-blur-2xl text-[14px] font-sans tracking-wide dark:text-slate-300 text-text-primary dark:hover:text-white hover:text-text-primary transition-all duration-300 cursor-pointer font-medium"
              >
                Start a Project
              </button>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.5, duration: 1.2 }}
          onClick={() => navigateToSection('services')}
          className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-300"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] dark:text-slate-600 text-text-muted">Scroll</span>
          <ChevronDown size={14} className="dark:text-slate-600 text-text-muted animate-bounce" />
        </motion.div>
      </section>

      {/* CORE CAPABILITIES GRID SECTION */}
      <Services />

      {/* PORTFOLIO WORKS SHOWCASE */}
      <Portfolio />

      {/* ABOUT DIGITAL FOUNDRY NARRATIVE */}
      <About />

      {/* INTERACTIVE COMPREHENSIVE PROJECT BLUEPRINT PLANNER */}
      <section id="contact-planner" className="relative py-28 px-4 bg-surface-container/30 border-t border-border-subtle z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full">
              Project Starter
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-4 tracking-tight">
              Ready to <span className="text-gradient">Architect?</span>
            </h2>
            <p className="font-sans text-text-secondary mt-4 text-sm md:text-base leading-relaxed">
              Skip standard meeting taglines. Feed our system with your ideas, budget constraints, and expectations to generate an automated technical proposal blueprint instantly.
            </p>
          </div>

          {/* Planner component */}
          <ProjectPlanner />
        </div>
      </section>

      {/* PREMIUM INDUSTRIAL FOOTER */}
      <footer className="bg-surface-card border-t border-border-subtle py-16 px-4 z-10 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & Vision column */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-teal to-brand-green flex items-center justify-center text-white font-extrabold text-sm">
                K
              </div>
              <span className="font-display font-bold tracking-tight text-text-primary text-base">
                Kinetic<span className="text-brand-green">Logic</span>
              </span>
            </div>
            <p className="font-sans text-xs text-gray-500 leading-relaxed">
              Bespoke high-performance software systems and digital ecosystems engineered for forward-thinking enterprises.
            </p>
            <div className="flex items-center gap-3 pt-2 text-gray-500">
              <a href="#" className="hover:text-brand-teal transition-colors"><Github size={16} /></a>
              <a href="#" className="hover:text-brand-teal transition-colors"><Linkedin size={16} /></a>
              <a href="mailto:contact@kineticlogic.studio" className="hover:text-brand-teal transition-colors"><Mail size={16} /></a>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-text-primary">System Index</h4>
            <ul className="space-y-2 text-xs font-sans text-gray-500">
              <li><button onClick={() => navigateToSection('services')} className="hover:text-brand-teal transition-colors cursor-pointer text-left">Services Index</button></li>
              <li><button onClick={() => navigateToSection('portfolio')} className="hover:text-brand-teal transition-colors cursor-pointer text-left">Portfolio Registry</button></li>
              <li><button onClick={() => navigateToSection('about')} className="hover:text-brand-teal transition-colors cursor-pointer text-left">Capabilities Audit</button></li>
              <li><button onClick={() => navigateToSection('contact')} className="hover:text-brand-teal transition-colors cursor-pointer text-left">Blueprint Planner</button></li>
            </ul>
          </div>

          {/* Services Quicklinks */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-text-primary">Technical Nodes</h4>
            <ul className="space-y-2 text-xs font-sans text-gray-500">
              <li>Backend Cloud Engineering</li>
              <li>LLM Model Fine-Tuning</li>
              <li>High-Throughput Ingestion</li>
              <li>SLA 99.99% Node Auditing</li>
            </ul>
          </div>

          {/* Operational specs */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-text-primary">Node Properties</h4>
            <div className="space-y-3 font-mono text-[10px] text-gray-500 bg-surface-container/60 border border-border-subtle rounded-xl p-4">
              <div className="flex justify-between">
                <span>STATUS:</span>
                <span className="text-brand-green flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                  ONLINE
                </span>
              </div>
              <div className="flex justify-between">
                <span>PORT INGRESS:</span>
                <span>3000 // PROXY</span>
              </div>
              <div className="flex justify-between">
                <span>REDUNDANCY:</span>
                <span>FAILOVER OPTIMAL</span>
              </div>
              <div className="flex justify-between">
                <span>TIME LOCAL:</span>
                <span>{currentTime || '00:00:00'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="max-w-7xl mx-auto border-t border-border-subtle mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-600 gap-4">
          <span>&copy; {new Date().getFullYear()} Kinetic Logic Studio. All rights reserved.</span>
          <div className="flex gap-4 font-mono text-[10px]">
            <span className="text-gray-500">ISO-27001 SECURE</span>
            <span>•</span>
            <span className="text-gray-500">MADE WITH INDUSTRIAL PRIDE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
