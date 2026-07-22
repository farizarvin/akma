/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Layers, 
  Smartphone, 
  Cpu, 
  ShoppingCart, 
  Building2, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Award,
  type LucideIcon 
} from 'lucide-react';

interface ServiceCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  dotColor: string;
  badgeBg: string;
  textColor: string;
  deliverables: string[];
  tags: string[];
  colSpan?: string;
}

const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'web-saas',
    name: 'Web & SaaS Platforms',
    subtitle: 'Scalable Cloud Platforms',
    description: 'Pengembangan platform SaaS modern, sistem billing langganan, dashboard admin terpusat, dan integrasi API performa tinggi.',
    icon: Layers,
    dotColor: 'bg-brand-teal',
    badgeBg: 'bg-brand-teal/10 border-brand-teal/20 text-brand-teal',
    textColor: 'text-brand-teal',
    deliverables: [
      'Arsitektur Multi-Tenant & RBAC',
      'Integrasi Payment & Billing Gateway',
      'Dashboard Analitik & Monitoring Live',
      'API RESTful & GraphQL High Throughput'
    ],
    tags: ['Full-Stack SaaS', 'Billing System', 'Admin Panel', 'Multi-Tenant', 'API Gateway'],
    colSpan: 'lg:col-span-6'
  },
  {
    id: 'ai-core',
    name: 'Cognitive AI & Data Core',
    subtitle: 'Intelligence & Vector Search',
    description: 'Integrasi model AI (LLM), pipeline RAG dengan Vector Database, chatbot kustom, serta otomatisasi alur kerja cerdas bisnis Anda.',
    icon: Cpu,
    dotColor: 'bg-purple-500',
    badgeBg: 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400',
    textColor: 'text-purple-600 dark:text-purple-400',
    deliverables: [
      'Sistem RAG & Pencarian Vektor',
      'Chatbot & Agen AI Otonom Kustom',
      'Otomatisasi Ekstraksi & Pipeline Data',
      'Model Prediktif & Analisis Data'
    ],
    tags: ['AI Product', 'LLM Chatbot', 'Vector Search & RAG', 'Computer Vision', 'Predictive Analytics'],
    colSpan: 'lg:col-span-6'
  },
  {
    id: 'mobile-app',
    name: 'Mobile App Engineering',
    subtitle: 'iOS & Android Solutions',
    description: 'Aplikasi mobile berperforma tinggi untuk platform iOS dan Android dengan sinkronisasi data real-time dan standar UI/UX modern.',
    icon: Smartphone,
    dotColor: 'bg-orange-500',
    badgeBg: 'bg-orange-500/10 border-orange-500/20 text-orange-600 dark:text-orange-400',
    textColor: 'text-orange-600 dark:text-orange-400',
    deliverables: [
      'Pengembangan Lintas Platform (React Native/Flutter)',
      'Sinkronisasi Real-Time & Offline Storage',
      'Integrasi Push Notification & Sensor Native',
      'Publikasi App Store & Google Play'
    ],
    tags: ['iOS & Android', 'React Native / Flutter', 'Offline Sync', 'App Store Deploy'],
    colSpan: 'lg:col-span-6'
  },
  {
    id: 'e-commerce',
    name: 'Headless E-Commerce',
    subtitle: 'High-Conversion Storefronts',
    description: 'Pembangunan toko online skala besar, platform marketplace, integrasi inventaris otomatis, dan checkout super cepat.',
    icon: ShoppingCart,
    dotColor: 'bg-brand-green',
    badgeBg: 'bg-brand-green/10 border-brand-green/20 text-brand-green',
    textColor: 'text-brand-green',
    deliverables: [
      'Storefront Headless Cepat & Responsif',
      'Integrasi Payment Gateway & Kurir Lokal/Global',
      'Manajemen Inventaris & Pesanan Terpusat',
      'Optimasi Kecepatan Checkout & SEO'
    ],
    tags: ['Headless Storefront', 'Payment Gateway', 'Inventory Sync', 'Marketplace'],
    colSpan: 'lg:col-span-6'
  },
  {
    id: 'enterprise',
    name: 'Enterprise Modernization & Infrastructure',
    subtitle: 'High-Availability Systems',
    description: 'Modernisasi arsitektur legacy, migrasi microservices, keamanan infrastruktur cloud, dan pengujian keandalan sistem berkapasitas besar.',
    icon: Building2,
    dotColor: 'bg-indigo-500',
    badgeBg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-600 dark:text-indigo-400',
    textColor: 'text-indigo-600 dark:text-indigo-400',
    deliverables: [
      'Migrasi Monolith ke Microservices Tangguh',
      'Infrastruktur Kubernetes & Cloud Orchestration',
      'Audit Keamanan & Kepatuhan Standar Industri',
      'Garansi Availability SLA 99.99%'
    ],
    tags: ['Microservices', 'Kubernetes', 'Cloud Migration', 'Audit Security', 'SLA 99.99%'],
    colSpan: 'lg:col-span-12'
  }
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCategories = SERVICES_DATA.filter(
    cat => activeCategory === 'all' || cat.id === activeCategory
  );

  return (
    <section id="services" className="relative py-24 px-4 max-w-7xl mx-auto z-10">
      {/* Background Glow Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-brand-teal/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3.5 py-1.5 rounded-full border border-brand-teal/20">
            <Zap size={14} />
            End-to-End Capabilities
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-3 tracking-tight">
            Systems We Build, <span className="text-gradient">End to End</span>
          </h2>
          <p className="font-sans text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
            Solusi pengembangan perangkat lunak komprehensif. Mulai dari pembangunan sistem skala penuh hingga modul spesifik, dirancang untuk performa dan skalabilitas bisnis Anda.
          </p>
        </div>

        {/* Grand Master Bundle Card Container */}
        <div className="rounded-3xl border border-border-subtle bg-surface-card shadow-level-2 p-6 md:p-10 lg:p-12">
          
          {/* Top Value Metrics Bar Inside Card */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 mb-8 border-b border-border-subtle">
            <div className="p-4 rounded-2xl bg-surface-container/30 border border-border-subtle/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-muted uppercase block">Handover</span>
                <span className="text-xs md:text-sm font-bold text-text-primary">100% IP & Source Code</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container/30 border border-border-subtle/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                <Zap size={20} />
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-muted uppercase block">Availability</span>
                <span className="text-xs md:text-sm font-bold text-text-primary">99.99% SLA Uptime</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container/30 border border-border-subtle/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-muted uppercase block">Delivery</span>
                <span className="text-xs md:text-sm font-bold text-text-primary">Fast Sprint Cycle</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container/30 border border-border-subtle/50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Award size={20} />
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-muted uppercase block">Standards</span>
                <span className="text-xs md:text-sm font-bold text-text-primary">Enterprise Grade</span>
              </div>
            </div>
          </div>

          {/* Segmented Filter Control */}
          <div className="flex justify-center mb-10 overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-container/60 border border-border-subtle max-w-full">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-surface-card text-text-primary shadow-sm border border-border-subtle font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                All Systems ({SERVICES_DATA.length})
              </button>
              {SERVICES_DATA.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-surface-card text-text-primary shadow-sm border border-border-subtle font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${cat.dotColor}`} />
                  {cat.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Rich Desktop Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {filteredCategories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`p-6 md:p-8 rounded-2xl border border-border-subtle bg-surface-card hover:border-brand-teal/40 transition-all shadow-level-1 flex flex-col justify-between ${cat.colSpan || 'lg:col-span-6'}`}
                >
                  <div>
                    {/* Header info */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center shrink-0 border border-border-subtle ${cat.textColor}`}>
                          <Icon size={22} />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider block">
                            {cat.subtitle}
                          </span>
                          <h3 className="font-display font-bold text-xl md:text-2xl text-text-primary">
                            {cat.name}
                          </h3>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${cat.badgeBg} shrink-0 hidden sm:inline-block`}>
                        Available
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs md:text-sm text-text-secondary leading-relaxed mb-6">
                      {cat.description}
                    </p>

                    {/* Deliverables Checklist */}
                    <div className="mb-6">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                        Deliverables & Capabilities:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {cat.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-container/40 border border-border-subtle/60">
                            <Check size={16} className="text-brand-teal shrink-0 mt-0.5" />
                            <span className="text-xs text-text-primary font-medium leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Technology Chips Footer */}
                  <div className="pt-4 border-t border-border-subtle/60 flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {cat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg text-xs font-medium bg-surface-container text-text-secondary border border-border-subtle hover:text-text-primary transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#planner-section"
                      className="text-xs font-semibold text-brand-teal hover:underline inline-flex items-center gap-1 mt-2 sm:mt-0"
                    >
                      Konsultasikan &rarr;
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Card Summary CTA Banner */}
          <div className="mt-8 p-6 rounded-2xl bg-surface-container/50 border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h4 className="font-display font-bold text-base md:text-lg text-text-primary">
                Butuh Kombinasi Arsitektur Spesifik untuk Bisnis Anda?
              </h4>
              <p className="text-xs text-text-secondary mt-1">
                Semua layanan di atas dapat digabungkan ke dalam 1 paket arsitektur custom sesuai skala bisnis Anda.
              </p>
            </div>
            <a
              href="#planner-section"
              className="px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold text-white bg-brand-teal hover:bg-brand-teal/90 transition-all shadow-sm shrink-0 inline-flex items-center gap-2 cursor-pointer"
            >
              Konsultasikan Proyek (100% Gratis)
              <ArrowRight size={16} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
