/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Clock, 
  Sparkles, 
  Copy, 
  Check, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface ProjectPlannerProps {
  onClose?: () => void;
}

export default function ProjectPlanner({ onClose }: ProjectPlannerProps) {
  const [selectedService, setSelectedService] = useState<string>('Software Engineering');
  const [selectedBudget, setSelectedBudget] = useState<string>('25 - 50 Jt');
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const servicesList = [
    'Software Engineering',
    'AI & Data Integration',
    'Web & Mobile App',
    'UI/UX Design System',
    'Full Package Bundle'
  ];

  const budgetTiers = [
    '< Rp 25 Jt',
    'Rp 25 - 50 Jt',
    'Rp 50 - 100 Jt',
    '> Rp 100 Jt'
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@akmadigital.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contactInfo) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setContactInfo('');
    setMessage('');
  };

  return (
    <div id="planner-section" className="relative w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Direct Contact Info & Trust Badges */}
        <div className="lg:col-span-5 space-y-6">
          {/* Status & Free Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for New Projects
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Sparkles size={13} className="text-amber-500" />
              Konsultasi 100% Gratis
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-text-primary tracking-tight">
              Mari Bicara Tentang Proyek Anda
            </h3>
            <p className="text-xs md:text-sm text-text-secondary mt-2 leading-relaxed">
              Punya ide produk, kebutuhan integrasi sistem, atau ingin berkonsultasi? Diskusi awal & analisis estimasi proyek bersama tim kami <span className="font-semibold text-brand-teal">100% gratis tanpa komitmen apapun</span>.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="space-y-3 pt-2">
            {/* Email Card */}
            <div className="p-4 rounded-xl border border-border-subtle bg-surface-card flex items-center justify-between hover:border-brand-teal/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase block">Email Konsultasi</span>
                  <a href="mailto:hello@akmadigital.com" className="text-xs md:text-sm font-semibold text-text-primary hover:text-brand-teal transition-colors">
                    hello@akmadigital.com
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-container transition-all cursor-pointer"
                title="Salin Email"
              >
                {copiedEmail ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="p-4 rounded-xl border border-border-subtle bg-surface-card flex items-center justify-between hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase block">WhatsApp Fast Response</span>
                  <span className="text-xs md:text-sm font-semibold text-text-primary">
                    +62 812-3456-7890
                  </span>
                </div>
              </div>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer"
              >
                Chat WA &rarr;
              </a>
            </div>

            {/* Location & Hours Card */}
            <div className="p-4 rounded-xl border border-border-subtle bg-surface-card space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface-container text-text-muted flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-[11px] text-text-muted font-mono uppercase block">Studio & Office</span>
                  <span className="text-xs font-semibold text-text-primary">Jakarta, Indonesia (Hybrid / Remote)</span>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-border-subtle/50 text-xs text-text-muted">
                <Clock size={14} className="text-brand-teal" />
                <span>Waktu Respon: &lt; 2 Jam (Senin - Sabtu)</span>
              </div>
            </div>
          </div>

          {/* Guarantees Badges */}
          <div className="pt-2 flex flex-wrap gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-brand-teal" />
              Kerahasiaan NDA Terjamin
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles size={15} className="text-brand-teal" />
              Konsultasi Awal Gratis
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Shadcn UI Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-border-subtle bg-surface-card shadow-level-1 p-6 md:p-8">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                /* Success View */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="font-display font-bold text-2xl text-text-primary">
                    Pesan Berhasil Terkirim!
                  </h4>
                  <p className="text-xs md:text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
                    Terima kasih telah menghubungi Akma Digital. Tim engineer kami akan mempelajari kebutuhan Anda dan merespon dalam waktu kurang dari 2 jam.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-lg text-xs font-semibold text-brand-teal bg-brand-teal/10 hover:bg-brand-teal/20 transition-all cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Form View */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="border-b border-border-subtle pb-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-bold text-lg text-text-primary">
                        Formulir Konsultasi Proyek
                      </h4>
                      <p className="text-xs text-text-muted mt-0.5">
                        Isi detail kebutuhan Anda. Diskusi awal & estimasi proyek <span className="text-emerald-500 font-medium">100% Gratis</span>.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0 hidden sm:inline-block">
                      100% Free
                    </span>
                  </div>

                  {/* Name & Contact Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-text-primary mb-1.5">
                        Nama Lengkap / Perusahaan <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Budi Pratama (PT Teknologi)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg text-xs bg-surface-container/60 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-teal transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-text-primary mb-1.5">
                        Email / No. WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="email@perusahaan.com / 081234..."
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg text-xs bg-surface-container/60 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-teal transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Need Chips */}
                  <div>
                    <label className="block text-xs font-semibold text-text-primary mb-2">
                      Layanan yang Dibutuhkan
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {servicesList.map((service) => {
                        const isSelected = selectedService === service;
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => setSelectedService(service)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-brand-teal text-white shadow-sm'
                                : 'bg-surface-container/60 text-text-secondary border border-border-subtle hover:text-text-primary'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Tier Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-text-primary mb-2">
                      Estimasi Anggaran Proyek
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetTiers.map((tier) => {
                        const isSelected = selectedBudget === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setSelectedBudget(tier)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium text-center transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-brand-teal/10 text-brand-teal border border-brand-teal/40 font-semibold'
                                : 'bg-surface-container/40 text-text-secondary border border-border-subtle hover:text-text-primary'
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label className="block text-xs font-semibold text-text-primary mb-1.5">
                      Detail / Ringkasan Kebutuhan
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Jelaskan secara singkat gambaran proyek, target waktu, atau fitur yang ingin dibangun..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-xs bg-surface-container/60 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-teal transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-lg text-sm font-semibold text-white bg-brand-teal hover:bg-brand-teal/90 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Mengirim Pesan...</span>
                      ) : (
                        <>
                          <span>Kirim Konsultasi Gratis</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-text-muted mt-2">
                      ✓ Tanpa biaya tersembunyi • 100% Bebas komitmen • Kerahasiaan NDA terjamin
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
