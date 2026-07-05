/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code2, 
  Cpu, 
  Smartphone, 
  Sparkles, 
  ArrowUpRight, 
  CloudLightning 
} from 'lucide-react';
import { ServiceItem } from '../types';

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'core-eng',
    title: 'Bespoke Software Engineering',
    description: 'We construct high-integrity backend architectures, resilient microservices, and distributed systems designed for infinite scalability and ultra-low latency.',
    iconName: 'Code2',
    techTags: ['Go', 'Rust', 'TypeScript', 'gRPC', 'Kubernetes'],
    category: 'engineering',
    featured: true
  },
  {
    id: 'ai-automation',
    title: 'Cognitive AI & Automation',
    description: 'Empower your operations with state-of-the-art LLM orchestration, intelligent agent architectures, predictive data models, and computer vision.',
    iconName: 'Cpu',
    techTags: ['Gemini Pro', 'PyTorch', 'Vector Search', 'LangChain'],
    category: 'strategy',
    featured: true
  },
  {
    id: 'high-perf-web',
    title: 'High-Performance Platforms',
    description: 'Fast-loading, accessibility-rigorous, and structurally pristine front-end apps built using React and native compile targets.',
    iconName: 'Smartphone',
    techTags: ['React 19', 'Vite', 'Tailwind v4', 'iOS/Android'],
    category: 'engineering',
    featured: false
  },
  {
    id: 'product-design',
    title: 'Kinetic Brand Systems',
    description: 'Design language mapping that aligns product architecture with your visual identity. Interactive fluid design systems built for developers.',
    iconName: 'Sparkles',
    techTags: ['Figma API', 'Design Tokens', 'Tailwind Theme', 'Motion'],
    category: 'design',
    featured: false
  }
];

const iconMap: Record<string, React.ComponentType<any>> = {
  Code2,
  Cpu,
  Smartphone,
  Sparkles
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'engineering' | 'design' | 'strategy'>('all');

  const filteredServices = SERVICES_DATA.filter(service => 
    activeCategory === 'all' || service.category === activeCategory
  );

  return (
    <section id="services" className="relative py-28 px-4 max-w-7xl mx-auto z-10">
      {/* Background radial accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-teal/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full">
          Core Capabilities
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl dark:text-white text-text-primary mt-4 tracking-tight">
          Engineering the <span className="text-gradient">Next Dimension</span> of Software
        </h2>
        <p className="font-sans dark:text-gray-400 text-text-secondary mt-4 text-base md:text-lg leading-relaxed">
          We combine structural rigidity with fluid performance to deliver products that redefine corporate and consumer expectations.
        </p>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {(['all', 'engineering', 'design', 'strategy'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-display font-medium tracking-wide border transition-all duration-300 capitalize cursor-pointer
                ${activeCategory === cat
                  ? 'bg-gradient-to-r from-brand-teal to-brand-green text-white border-transparent shadow-[0_4px_15px_rgba(19,132,165,0.25)]'
                  : 'bg-surface-card-grad-start text-text-secondary border-border-subtle hover:text-text-primary hover:border-brand-teal/30'
                }`}
            >
              {cat === 'all' ? 'All Services' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredServices.map((service, index) => {
          const IconComponent = iconMap[service.iconName] || Code2;
          return (
            <motion.div
              layout
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-2xl bg-gradient-to-b from-surface-card-grad-start to-surface-card-grad-end border border-border-subtle p-8 overflow-hidden flex flex-col justify-between hover:border-brand-teal/40 shadow-level-1 hover:shadow-level-2 transition-all duration-500
                ${service.featured ? 'md:col-span-2 md:p-10' : ''}`}
            >
              {/* Highlight Gradient Border on Hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-teal to-brand-green transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />

              <div>
                {/* Icon Circle */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(19,132,165,0.4)]">
                    <IconComponent size={22} className="group-hover:rotate-6 transition-transform" />
                  </div>
                  <div className="text-text-muted group-hover:text-text-primary transition-colors duration-300">
                    <ArrowUpRight size={20} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>

                <h3 className="font-display font-semibold text-xl md:text-2xl text-text-primary tracking-tight group-hover:text-brand-teal transition-colors">
                  {service.title}
                </h3>
                
                <p className="font-sans text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Service Tech Chips (Dynamic with 10% opacity) */}
              <div className="mt-8">
                <div className="flex flex-wrap gap-2">
                  {service.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-sans font-medium tracking-wide bg-brand-teal/10 text-brand-teal border border-brand-teal/10 transition-colors hover:bg-brand-teal/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative faint background vector */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tr from-brand-green/5 to-transparent rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
            </motion.div>
          );
        })}
      </div>

      {/* Tech Stack Trust Banner */}
      <div className="mt-16 bg-surface-container/40 rounded-2xl border border-border-subtle p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
            <CloudLightning size={20} className="animate-pulse" />
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-text-primary tracking-wide">
              Engineering Excellence Audit Guarantee
            </h4>
            <p className="font-sans text-xs text-text-secondary mt-1">
              Every system is audited for zero security vulnerability leaks and 99.99% uptime compliance.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 items-center justify-center text-text-muted font-mono text-xs tracking-wider uppercase">
          <span>ISO-27001</span>
          <span className="text-brand-teal">•</span>
          <span>SLA 99.99%</span>
          <span className="text-brand-teal">•</span>
          <span>CICD HARDENED</span>
        </div>
      </div>
    </section>
  );
}
