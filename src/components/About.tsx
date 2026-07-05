/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Award } from 'lucide-react';

interface MetricBarProps {
  key?: React.Key;
  label: string;
  percentage: number;
  description: string;
}

function MetricBar({ label, percentage, description }: MetricBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <div>
          <span className="font-display text-sm font-semibold text-text-primary tracking-tight">{label}</span>
          <p className="text-xs text-text-muted mt-0.5">{description}</p>
        </div>
        <span className="font-mono text-xs font-bold text-brand-green">{percentage}%</span>
      </div>
      <div className="h-2 bg-surface-container rounded-full overflow-hidden border border-border-subtle relative">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-brand-teal to-brand-green rounded-full"
        />
      </div>
    </div>
  );
}

export default function About() {
  const capabilities = [
    {
      label: 'Performance Engineering',
      percentage: 98,
      description: 'System speed optimization, server-side asset stripping, and caching layers.'
    },
    {
      label: 'Security & Auth Sandboxing',
      percentage: 99,
      description: 'Role-based access controls, encrypted environment handling, and security auditing.'
    },
    {
      label: 'Distributed Architecture Systems',
      percentage: 95,
      description: 'Microservices synchronization, multi-region Docker clusters, and failover channels.'
    },
    {
      label: 'Modular Frontend Engineering',
      percentage: 97,
      description: 'Strict type safety patterns, highly reusable components, and decoupled business hooks.'
    }
  ];

  return (
    <section id="about" className="relative py-28 px-4 max-w-7xl mx-auto z-10">
      {/* Background visual element */}
      <div className="absolute -bottom-20 left-10 w-96 h-96 bg-brand-teal/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left column: Text Content & Values */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full">
              Digital Craftsmanship
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-4 tracking-tight">
              Decoupling Code from <span className="text-gradient">Compromise</span>
            </h2>
            <p className="font-sans text-text-secondary mt-6 text-sm md:text-base leading-relaxed">
              At Kinetic Logic, we reject the notion that software must either be fast-tracked or robust. True engineering discipline accommodates both. We build secure, production-grade applications with modular structures, enabling fast iteration without introducing technical debt.
            </p>
          </div>

          {/* Key Value Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-text-primary">Pragmatic Optimization</h4>
                <p className="font-sans text-text-secondary mt-1 leading-relaxed">
                  We strip redundant runtimes to achieve extreme compression ratios and lightning load times.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-text-primary">Hardened Foundations</h4>
                <p className="font-sans text-text-secondary mt-1 leading-relaxed">
                  Every project features absolute security protocols, clean environment declarations, and standard CORS protection.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Shell terminal window to prove coding rigor - Always dark look intentional */}
          <div className="bg-slate-900 rounded-2xl border border-white/10 p-5 font-mono text-[11px] leading-relaxed text-gray-400 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-8 bg-slate-900 border-b border-white/5 px-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
              </div>
              <span className="text-[10px] text-gray-500 font-sans uppercase">rigor-terminal // audit</span>
            </div>
            <div className="pt-6 space-y-1.5 text-slate-300">
              <p className="text-gray-500"># Initializing performance analyzer...</p>
              <p className="text-brand-teal">$ npx kinetic-audit --target=production-cluster</p>
              <p className="text-gray-400">⚡ Analyzing bundle size... <span className="text-brand-green">OK (42KB gzip)</span></p>
              <p className="text-gray-400">🔒 Testing security rules... <span className="text-brand-green">OK (No open ports)</span></p>
              <p className="text-gray-400">📊 Lighthouse core web vitals:</p>
              <p className="text-brand-green pl-4">└ Performance: 100% | Accessibility: 100% | SEO: 100%</p>
              <p className="text-gray-500 animate-pulse">&gt; Idle. Ready to deploy.</p>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Capability Progress Bars */}
        <div className="lg:col-span-6 bg-gradient-to-b from-surface-card-grad-start to-surface-card-grad-end border border-border-subtle rounded-3xl p-8 md:p-10 space-y-8 relative overflow-hidden backdrop-blur-sm shadow-level-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 blur-2xl rounded-full pointer-events-none" />
          
          <div>
            <span className="font-mono text-[10px] text-brand-green uppercase tracking-wider block mb-1">
              Metric-Driven Engineering
            </span>
            <h3 className="font-display font-bold text-2xl text-text-primary tracking-tight">
              Rigorous Capabilities
            </h3>
            <p className="font-sans text-xs text-text-secondary mt-2">
              We define, measure, and optimize every core system metric throughout the software lifecycle. Here are our verified build-pipeline averages.
            </p>
          </div>

          {/* Capabilities Bars */}
          <div className="space-y-6">
            {capabilities.map((cap) => (
              <MetricBar
                key={cap.label}
                label={cap.label}
                percentage={cap.percentage}
                description={cap.description}
              />
            ))}
          </div>

          <div className="pt-6 border-t border-border-subtle flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Award size={16} className="text-brand-teal" />
              <span className="font-sans text-xs font-semibold text-text-primary">Certified High-Performance Node</span>
            </div>
            <span className="text-[10px] font-mono text-text-muted">ID: KL-US-WEST-1</span>
          </div>
        </div>
      </div>
    </section>
  );
}
