/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Smartphone, Cpu, ShoppingCart, Building2, type LucideIcon } from 'lucide-react';

interface ServiceCategory {
  id: string;
  name: string;
  icon: LucideIcon;
  dotColor: string;
  textColor: string;
  services: string[];
}

const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'web-saas',
    name: 'Web SaaS',
    icon: Layers,
    dotColor: 'bg-brand-teal',
    textColor: 'text-brand-teal',
    services: ['Full-Stack SaaS Platform', 'Subscription & Billing System', 'Admin Dashboard', 'API & Third-Party Integrations', 'Multi-Tenant Architecture']
  },
  {
    id: 'mobile-app',
    name: 'Mobile App',
    icon: Smartphone,
    dotColor: 'bg-orange-500',
    textColor: 'text-orange-600 dark:text-orange-400',
    services: ['Full-Stack Mobile App', 'iOS Native Development', 'Android Native Development', 'Cross-Platform (React Native)', 'App Store Deployment']
  },
  {
    id: 'ai-core',
    name: 'AI Core',
    icon: Cpu,
    dotColor: 'bg-purple-500',
    textColor: 'text-purple-600 dark:text-purple-400',
    services: ['End-to-End AI Product', 'LLM Chatbot Integration', 'Computer Vision System', 'Predictive Analytics', 'Vector Search & RAG Pipeline']
  },
  {
    id: 'e-commerce',
    name: 'E-Commerce',
    icon: ShoppingCart,
    dotColor: 'bg-brand-green',
    textColor: 'text-brand-green',
    services: ['Full Online Store Build', 'Payment Gateway Integration', 'Inventory & Order Management', 'Headless Commerce Storefront', 'Marketplace Platform']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    dotColor: 'bg-indigo-500',
    textColor: 'text-indigo-600 dark:text-indigo-400',
    services: ['Enterprise System Modernization', 'Microservices Migration', 'Legacy System Integration', 'High-Availability Infrastructure', 'Security & Compliance Audit']
  }
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCategories = SERVICES_DATA.filter(
    cat => activeCategory === 'all' || cat.id === activeCategory
  );

  return (
    <section id="services" className="relative py-28 px-4 max-w-7xl mx-auto z-10">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[420px] bg-brand-teal/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full">
            Full-Stack Systems
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-4 tracking-tight">
            Systems We Build, <span className="text-gradient">End to End</span>
          </h2>
          <p className="font-sans text-text-secondary mt-4 text-sm md:text-base leading-relaxed">
            From a complete platform build to a single focused engagement, every service below can stand alone or combine into one delivery.
          </p>
        </div>

        {/* Tab Navigation Filter */}
        <div className="flex justify-center mb-10 overflow-x-auto no-scrollbar">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-surface-container/60 border border-border-subtle max-w-full">
            <button
              onClick={() => setActiveCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`min-h-11 px-4 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-surface-card text-text-primary shadow-sm border border-border-subtle font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              All Services
            </button>
            {SERVICES_DATA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`min-h-11 inline-flex items-center gap-2 px-3.5 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-surface-card text-text-primary shadow-sm border border-border-subtle font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${cat.dotColor}`} />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid — centered flex-wrap so a leftover row never hugs the left edge */}
        <div className="flex flex-wrap justify-center gap-6">
          {filteredCategories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] text-left bg-gradient-to-b from-surface-card-grad-start to-surface-card-grad-end border border-border-subtle rounded-3xl p-6 shadow-level-1 hover:shadow-level-2 hover:border-brand-teal/30 transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 shrink-0 rounded-xl bg-current/10 flex items-center justify-center ${cat.textColor}`}>
                    <Icon size={18} />
                  </div>
                  <h3 className={`font-display text-sm font-bold uppercase tracking-wider ${cat.textColor}`}>
                    {cat.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.services.map((service) => (
                    <span
                      key={service}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-surface-container text-text-primary border border-border-subtle/60 hover:border-brand-teal/30 transition-colors"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="text-xs italic text-text-muted mt-10 text-center">
          + and many more system builds available on request
        </p>
      </div>
    </section>
  );
}
