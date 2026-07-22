/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Maximize2, 
  X, 
  Sparkles, 
  Layers, 
  Users, 
  Code, 
  Cpu, 
  Palette 
} from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  icon: React.ComponentType<any>;
  imageUrl: string;
  aspect: string;
  colSpan: string; // Tailwind grid col span for Bento Box
  rowSpan: string; // Tailwind grid row span for Bento Box
  description: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'engineering-lab',
    title: 'Main Engineering Lab',
    category: 'Culture & Environment',
    tag: 'Workspace',
    icon: Code,
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-video md:aspect-auto',
    colSpan: 'md:col-span-8',
    rowSpan: 'md:row-span-2',
    description: 'Ruang kerja utama tempat tim engineer merancang arsitektur backend, microservices, dan sistem terdistribusi.'
  },
  {
    id: 'design-studio',
    title: 'Design & Prototyping System',
    category: 'Product Design',
    tag: 'UI/UX Lab',
    icon: Palette,
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-square',
    colSpan: 'md:col-span-4',
    rowSpan: 'md:row-span-1',
    description: 'Sesi penyusunan Design System tokenized dan pengujian antarmuka pengguna interaktif.'
  },
  {
    id: 'code-review',
    title: 'Precision Code Auditing',
    category: 'Craftsmanship',
    tag: 'Quality Assurance',
    icon: Sparkles,
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-square md:aspect-auto',
    colSpan: 'md:col-span-4',
    rowSpan: 'md:row-span-1',
    description: 'Audit standar keamanan kode, optimasi memori, dan pengujian performa tinggi sebelum rilis.'
  },
  {
    id: 'server-nodes',
    title: 'Cloud & Infrastructure Nodes',
    category: 'Infrastructure',
    tag: 'DevOps & Edge',
    icon: Cpu,
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-square md:aspect-auto',
    colSpan: 'md:col-span-4',
    rowSpan: 'md:row-span-1',
    description: 'Kluster server edge dan arsitektur cloud dengan ketersediaan tinggi 99.99% SLA.'
  },
  {
    id: 'hackathon-sprint',
    title: 'Kinetic Code Sprint & Ideation',
    category: 'Events & Culture',
    tag: 'Team Hackathon',
    icon: Users,
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-video md:aspect-auto',
    colSpan: 'md:col-span-5',
    rowSpan: 'md:row-span-1',
    description: 'Sesi kolaborasi intensif dan eksplorasi teknologi baru dalam hackathon internal.'
  },
  {
    id: 'dev-setup',
    title: 'High-Throughput Workstations',
    category: 'Hardware',
    tag: 'Developer Setup',
    icon: Layers,
    imageUrl: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-square md:aspect-auto',
    colSpan: 'md:col-span-3',
    rowSpan: 'md:row-span-1',
    description: 'Lingkungan kerja multi-monitor yang dirancang khusus untuk kenyamanan dan produktivitas maksimal.'
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <section id="portfolio" className="relative py-24 px-4 max-w-7xl mx-auto z-10">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-teal/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3.5 py-1.5 rounded-full border border-brand-teal/20">
          <Camera size={14} />
          Portfolio & Showcase
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-3 tracking-tight">
          Featured <span className="text-gradient">Portfolio Showcase</span>
        </h2>
        <p className="text-sm md:text-base text-text-secondary mt-3 leading-relaxed">
          Kumpulan proyek unggulan, karya rekayasa perangkat lunak, dan dokumentasi studio digital Akma Digital.
        </p>
      </div>

      {/* Bento Box Grid (12 Columns Responsive Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {GALLERY_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => setSelectedImage(item)}
              className={`group relative rounded-2xl border border-border-subtle bg-surface-card overflow-hidden cursor-pointer shadow-level-1 hover:shadow-level-2 transition-all duration-300 ${item.colSpan} ${item.rowSpan} ${item.aspect}`}
            >
              {/* Image with zoom effect */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Top Category Tag Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-black/40 text-white backdrop-blur-md border border-white/20">
                  <Icon size={12} className="text-brand-teal" />
                  {item.tag}
                </span>
              </div>

              {/* Expand Icon Button on Hover */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-md transition-opacity duration-300">
                <Maximize2 size={14} />
              </div>

              {/* Bottom Caption Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-white transform group-hover:translate-y-0 transition-transform">
                <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                  {item.category}
                </span>
                <h3 className="font-display font-bold text-lg md:text-xl text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 mt-1 line-clamp-2 leading-relaxed opacity-90">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl bg-surface-card border border-border-subtle overflow-hidden shadow-2xl cursor-default"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white border border-white/20 flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Large Image View */}
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Modal Content Details */}
              <div className="p-6 md:p-8 bg-surface-card">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-brand-teal/10 text-brand-teal border border-brand-teal/20">
                    {selectedImage.tag}
                  </span>
                  <span className="text-xs font-mono text-text-muted">
                    {selectedImage.category}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-text-primary">
                  {selectedImage.title}
                </h3>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                  {selectedImage.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
