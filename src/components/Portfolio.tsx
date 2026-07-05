/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Star, TrendingUp } from 'lucide-react';
import { PortfolioItem } from '../types';

const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'aether',
    title: 'Aether Cloud Control Platform',
    description: 'A cloud infrastructure automation dashboard built for enterprise teams managing multi-region clusters. Features real-time telemetry streaming and single-key compliance rollbacks.',
    category: 'Enterprise / Cloud',
    imageUrl: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #111e2f 100%)', // custom backdrop pattern
    techTags: ['React 19', 'WebSockets', 'Redis Cluster', 'Go', 'GCP Run'],
    stats: [
      { label: 'Uptime SLA', value: '99.999%' },
      { label: 'Latency Drop', value: '-65%' },
      { label: 'Peak Throughput', value: '180K rps' }
    ],
    year: '2025'
  },
  {
    id: 'veloce',
    title: 'Veloce Real-time Analytics Engine',
    description: 'A high-throughput event ingestion and modeling pipeline processing millions of concurrent telemetry streams. Integrates predictive anomaly warning engines.',
    category: 'AI & Data Platforms',
    imageUrl: 'linear-gradient(135deg, #0c0a09 0%, #1c1917 50%, #1c1e2f 100%)',
    techTags: ['Golang', 'Apache Kafka', 'PostgreSQL', 'PyTorch Core'],
    stats: [
      { label: 'Ingestion Volume', value: '12 TB/hr' },
      { label: 'Query Response', value: '< 8ms' },
      { label: 'Accuracy Score', value: '99.8%' }
    ],
    year: '2026'
  },
  {
    id: 'luminary',
    title: 'Luminary Autonomous CRM',
    description: 'The first cognitive customer support intelligence suite, leveraging generative model clusters to draft contextual resolution playbooks for global logistics providers.',
    category: 'Intelligent SaaS',
    imageUrl: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #1a2f2c 100%)',
    techTags: ['TypeScript', 'Gemini Pro SDK', 'FastAPI', 'NextJS Core'],
    stats: [
      { label: 'Resolution Rate', value: '82%' },
      { label: 'Draft Time Delta', value: '-90%' },
      { label: 'Active Seat Count', value: '2.4M' }
    ],
    year: '2025'
  }
];

export default function Portfolio() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="portfolio" className="relative py-28 px-4 bg-surface-container/10 border-t border-b border-border-subtle z-10">
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-brand-green/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-green bg-brand-green/10 px-3 py-1 rounded-full">
              Selected Work
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-4 tracking-tight">
              Engineered for <span className="text-gradient">Measurable Impact</span>
            </h2>
            <p className="font-sans text-text-secondary mt-4 text-sm md:text-base leading-relaxed">
              We do not build speculative products. Every line of code is measured by its latency, safety boundaries, and the performance value it drives to our clients.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-text-muted border border-border-subtle bg-surface-card px-4 py-2 rounded-xl shadow-sm">
            <Star size={12} className="text-brand-green animate-pulse" />
            <span>3 Major Live Deployments</span>
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="flex flex-col bg-gradient-to-b from-surface-card-grad-start to-surface-card-grad-end border border-border-subtle rounded-3xl p-5 hover:border-brand-teal/30 shadow-level-1 hover:shadow-level-2 transition-all duration-500 overflow-hidden relative group"
              >
                {/* Left Side: Interactive CSS Tech Showcase Mockup */}
                <div className="relative h-64 rounded-2xl overflow-hidden flex flex-col justify-between p-5 border border-border-subtle shadow-inner mb-6"
                  style={{ background: item.imageUrl }}
                >
                  {/* Mock browser header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/50" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
                      <span className="w-2 h-2 rounded-full bg-green-500/50" />
                      <span className="text-[9px] font-mono text-slate-300 ml-2 bg-white/10 px-2 py-0.5 rounded border border-white/10 uppercase">
                        {item.year}
                      </span>
                    </div>
                    <div className="text-gray-400">
                      <Eye size={12} className="opacity-60" />
                    </div>
                  </div>

                  {/* Centered Decorative Abstract Visual Layout */}
                  <div className="relative my-2 flex items-center justify-center flex-grow">
                    {item.id === 'aether' && (
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <div className="absolute inset-0 border border-brand-teal/20 rounded-full animate-[spin_12s_linear_infinite]" />
                        <div className="absolute inset-2 border border-dashed border-brand-green/30 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
                        <div className="absolute inset-8 bg-gradient-to-tr from-brand-teal/10 to-brand-green/10 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/5">
                          <TrendingUp size={20} className="text-brand-green" />
                        </div>
                      </div>
                    )}

                    {item.id === 'veloce' && (
                      <div className="flex flex-col gap-2 w-full max-w-[160px]">
                        {[0.7, 0.4, 0.9, 0.55].map((w, i) => (
                          <div key={i} className="h-3 bg-slate-950/60 rounded border border-white/5 overflow-hidden relative">
                            <div 
                              className="h-full bg-gradient-to-r from-brand-teal to-brand-green rounded-r transition-all duration-1000"
                              style={{ width: `${w * 100}%` }}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {item.id === 'luminary' && (
                      <div className="relative w-full max-w-[180px] bg-slate-950/60 rounded-xl border border-white/5 p-3 font-mono text-[9px] text-brand-green space-y-1.5 shadow-xl">
                        <div className="text-brand-teal flex items-center justify-between">
                          <span>&gt; COGNITIVE ENGINE</span>
                        </div>
                        <div className="text-slate-300 border-l border-brand-teal/30 pl-2 py-0.5 text-[8px]">
                          llm_cluster.orch()
                          <br />
                          state: OPTIMAL
                        </div>
                        <div className="h-1 w-full bg-brand-green/20 rounded overflow-hidden">
                          <div className="h-full bg-brand-green w-[85%] animate-pulse" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mock browser status footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[8px] font-mono text-slate-400">
                    <span>REG: AP-SOUTHEAST-1</span>
                    <span>SECURE PIPELINE</span>
                  </div>
                </div>

                {/* Right Side: Copy & Telemetry Stats */}
                <div className="flex flex-col flex-grow justify-between">
                  <div>
                    {/* Header line */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-semibold tracking-wider text-brand-teal uppercase">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-text-primary tracking-tight group-hover:text-brand-green transition-colors duration-300">
                      {item.title}
                    </h3>

                    <p className="font-sans text-text-secondary mt-3 text-xs leading-relaxed min-h-[64px]">
                      {item.description}
                    </p>

                    {/* Tech Stacks */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {item.techTags.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono font-medium tracking-wide bg-surface-container border border-border-subtle text-text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Core Metrics Grid */}
                  <div className="mt-6 pt-5 border-t border-border-subtle">
                    <div className="grid grid-cols-3 gap-2">
                      {item.stats.slice(0, 3).map((stat) => (
                        <div key={stat.label} className="bg-surface-container/40 border border-border-subtle rounded-xl p-2 text-center flex flex-col justify-center">
                          <span className="text-[8px] font-mono text-text-muted uppercase tracking-wider block mb-1">
                            {stat.label.replace('Volume', '').replace('Throughput', '').replace(' SLA', '').replace(' Count', '')}
                          </span>
                          <span className="font-display font-bold text-xs text-gradient-cyan-blue">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Button */}
                    <button className="w-full mt-5 py-2.5 rounded-xl bg-text-primary text-bg-base font-display font-bold text-xs hover:bg-brand-teal hover:text-white transition-all duration-300 cursor-pointer">
                      Inspect Architecture
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
