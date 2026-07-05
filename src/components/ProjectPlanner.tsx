/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  ArrowRight, 
  Check, 
  ArrowLeft, 
  Cpu, 
  ShieldCheck, 
  DollarSign, 
  Calendar, 
  Layers, 
  MessageSquare, 
  Sparkles,
  RefreshCw,
  Mail,
  Send
} from 'lucide-react';
import { ProjectCategory, GeneratedProposal } from '../types';

interface ProjectPlannerProps {
  onClose?: () => void;
}

export default function ProjectPlanner({ onClose }: ProjectPlannerProps) {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<ProjectCategory>('saas');
  const [features, setFeatures] = useState<string[]>([]);
  const [budget, setBudget] = useState<number>(35000);
  const [timeline, setTimeline] = useState<number>(4);
  const [description, setDescription] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [proposal, setProposal] = useState<GeneratedProposal | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleFeature = (feat: string) => {
    if (features.includes(feat)) {
      setFeatures(features.filter(f => f !== feat));
    } else {
      setFeatures([...features, feat]);
    }
  };

  const featureOptions = [
    { id: 'auth', name: 'User Authentication', desc: 'Secure OAuth, session management & MFA' },
    { id: 'payments', name: 'Subscription / Payments', desc: 'Stripe integration, invoices & tier gating' },
    { id: 'realtime', name: 'Real-time WebSocket Sync', desc: 'Instant updates, chat, or collaboration' },
    { id: 'ai-core', name: 'Intelligent AI Core', desc: 'Custom LLM triggers, vector database, agent logic' },
    { id: 'admin', name: 'Admin Operations Panel', desc: 'Telemetry charts, user auditing & content moderation' },
    { id: 'mobile', name: 'Native iOS/Android Companion', desc: 'React Native compiling & cross-platform store deployment' }
  ];

  const handleGenerate = () => {
    setIsSubmitting(true);
    
    // Simulate high-performance local compilation of proposal based on user inputs
    setTimeout(() => {
      const computedStack: string[] = ['TypeScript', 'Tailwind v4', 'Vite'];
      const computedArch: string[] = ['Edge Content Delivery Network (Vercel/Cloudflare)'];

      if (category === 'saas') {
        computedStack.push('Next.js', 'Node.js', 'PostgreSQL', 'Prisma');
        computedArch.push('Stateless REST/GraphQL API Gateway', 'Relational DB with Connection Pooling');
      } else if (category === 'ai-ml') {
        computedStack.push('Python', 'FastAPI', 'Gemini Pro SDK', 'Pinecone Vector DB');
        computedArch.push('Asynchronous Task Worker Queues', 'Semantic Vector Embedding Search Layer');
      } else if (category === 'mobile') {
        computedStack.push('React Native', 'Expo', 'Go', 'MongoDB');
        computedArch.push('WebSocket Streaming Pipeline', 'S3-Compatible Object Storage');
      } else if (category === 'enterprise') {
        computedStack.push('Go (Golang)', 'Kubernetes', 'gRPC API', 'Redis Cache');
        computedArch.push('Load Balanced Microservice Mesh', 'Highly Redundant Spanner Database');
      } else {
        computedStack.push('Remix', 'Stripe SDK', 'MedusaJS', 'Postgres');
        computedArch.push('Distributed Inventory Synchronizer', 'Multi-region CDN Edge caching');
      }

      if (features.includes('realtime')) {
        computedStack.push('Socket.io', 'Redis Pub/Sub');
        computedArch.push('Persistent Event Broker Layer');
      }
      if (features.includes('ai-core') && !computedStack.includes('Gemini Pro SDK')) {
        computedStack.push('Gemini Pro SDK', 'Langchain');
      }

      // Generate realistic price ranges & phases
      const lowRange = Math.round(budget * 0.85);
      const highRange = Math.round(budget * 1.15);
      const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

      const newProposal: GeneratedProposal = {
        title: `Kinetic ${category.toUpperCase()} Technical Proposal`,
        recommendedArchitecture: computedArch,
        estimatedCostRange: `${currencyFormatter.format(lowRange)} - ${currencyFormatter.format(highRange)}`,
        estimatedTimeline: `${timeline} - ${timeline + 1} Months`,
        suggestedStack: Array.from(new Set(computedStack)),
        maintenanceRecommendation: budget > 80000 
          ? 'Recommended: Enterprise Tier (40hrs/mo priority security & load-balance reviews).' 
          : 'Recommended: Standard Tier (15hrs/mo patch monitoring and container optimization audits).',
        phases: [
          {
            name: 'Phase 1: Blueprint & Architecture mapping',
            duration: '2-3 Weeks',
            deliverables: ['Schema diagram', 'Wireframe flows', 'API payload specification contracts']
          },
          {
            name: 'Phase 2: Core Infrastructure & Backbones',
            duration: `${Math.max(1, Math.round(timeline * 0.4))} Months`,
            deliverables: ['Database provisioning', 'Auth services', 'API routes & features compilation']
          },
          {
            name: 'Phase 3: Front-End Convergence & AI Layering',
            duration: `${Math.max(1, Math.round(timeline * 0.35))} Months`,
            deliverables: ['High-performance client UI integration', 'LLM embedding routines', 'WebSockets sync testing']
          },
          {
            name: 'Phase 4: Security Audit, Penetration Test & Launch',
            duration: '2 Weeks',
            deliverables: ['Zero vulnerability patch testing', 'Lighthouse 100% tuning', 'Production load distribution rollouts']
          }
        ]
      };

      setProposal(newProposal);
      setIsSubmitting(false);
      setStep(4);
    }, 1200);
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setStep(1);
    setFeatures([]);
    setBudget(35000);
    setTimeline(4);
    setDescription('');
    setName('');
    setEmail('');
    setProposal(null);
    setIsSubmitted(false);
  };

  return (
    <div id="planner-section" className="bg-gradient-to-b from-surface-card-grad-start to-surface-card-grad-end border border-border-subtle rounded-3xl p-6 md:p-10 shadow-level-2 max-w-4xl mx-auto z-20 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-brand-teal/5 blur-3xl rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-green/5 blur-3xl rounded-full pointer-events-none animate-pulse" />

      {/* Header Info */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-6 mb-8">
        <div>
          <span className="font-mono text-[10px] text-brand-teal uppercase tracking-widest">Interactive Project Engine</span>
          <h2 className="font-display font-extrabold text-xl md:text-2xl text-text-primary tracking-tight mt-1 flex items-center gap-2">
            <Compass className="text-brand-green animate-spin-slow" size={22} />
            Kinetic Blueprint Planner
          </h2>
        </div>
        {step < 4 && (
          <div className="font-mono text-xs text-text-muted">
            Step <span className="text-text-primary font-bold">{step}</span> of 3
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: CATEGORY & FEATURES */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-display font-semibold text-text-primary mb-3">
                1. Select the Category of Your Platform
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {([
                  { id: 'saas', label: 'Web SaaS', desc: 'Product portal' },
                  { id: 'mobile', label: 'Mobile App', desc: 'iOS/Android' },
                  { id: 'ai-ml', label: 'AI Core', desc: 'LLM & Data' },
                  { id: 'e-commerce', label: 'E-Commerce', desc: 'Stores' },
                  { id: 'enterprise', label: 'Enterprise', desc: 'High scale' }
                ] as const).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`p-4 rounded-xl text-left border transition-all duration-300 flex flex-col justify-between h-24 cursor-pointer
                      ${category === cat.id
                        ? 'bg-brand-teal/10 border-brand-teal text-brand-teal shadow-[0_0_15px_rgba(19,132,165,0.2)] font-semibold'
                        : 'bg-surface-container/30 border-border-subtle text-text-secondary hover:border-brand-teal/30 hover:text-text-primary'
                      }`}
                  >
                    <span className="text-[10px] uppercase font-mono tracking-wider opacity-70">
                      {cat.desc}
                    </span>
                    <span className="text-xs font-display font-semibold mt-auto leading-tight text-text-primary">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-display font-semibold text-text-primary mb-3">
                2. Check Required Functional Capabilities
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featureOptions.map((feat) => {
                  const isChecked = features.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-4 rounded-xl text-left border transition-all duration-300 flex items-start gap-3 cursor-pointer
                        ${isChecked
                          ? 'bg-brand-green/10 border-brand-green text-text-primary shadow-[0_0_15px_rgba(51,188,103,0.15)]'
                          : 'bg-surface-container/30 border-border-subtle text-text-secondary hover:border-brand-green/20 hover:text-text-primary'
                        }`}
                    >
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors
                        ${isChecked ? 'bg-brand-green border-transparent text-white' : 'border-border-subtle bg-white'}`}>
                        {isChecked && <Check size={12} strokeWidth={3} />}
                      </div>
                      <div>
                        <span className="text-xs font-display font-semibold block">{feat.name}</span>
                        <span className="text-[10px] text-gray-500 block mt-0.5 leading-normal">{feat.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-full font-display text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-brand-teal to-brand-green hover:shadow-[0_0_20px_rgba(19,132,165,0.4)] transition-all cursor-pointer flex items-center gap-2 group"
              >
                Configure Budget
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: BUDGET & TIMELINE SLIDERS */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Custom Budget Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <label className="text-sm font-display font-semibold text-text-primary flex items-center gap-1.5">
                    <DollarSign size={16} className="text-brand-teal" />
                    Target Investment Budget
                  </label>
                  <p className="text-xs text-text-muted mt-0.5">Define your allocation threshold to map feature coverage.</p>
                </div>
                <span className="font-display font-extrabold text-xl text-brand-teal bg-brand-teal/10 px-4 py-1.5 rounded-xl border border-brand-teal/20">
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(budget)}
                </span>
              </div>
              <div className="relative pt-2">
                <input
                  type="range"
                  min="10000"
                  max="200000"
                  step="5000"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-brand-teal border border-border-subtle"
                />
                <div className="flex justify-between text-[10px] font-mono text-text-muted mt-2">
                  <span>$10,000 (MVP Core)</span>
                  <span>$100,000 (Growth Platform)</span>
                  <span>$200,000+ (Enterprise Scaled)</span>
                </div>
              </div>
            </div>

            {/* Custom Timeline Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <label className="text-sm font-display font-semibold text-text-primary flex items-center gap-1.5">
                    <Calendar size={16} className="text-brand-green" />
                    Target Implementation Timeline
                  </label>
                  <p className="text-xs text-text-muted mt-0.5">Accelerated or fully-optimized development cycles.</p>
                </div>
                <span className="font-display font-extrabold text-xl text-brand-green bg-brand-green/10 px-4 py-1.5 rounded-xl border border-brand-green/20">
                  {timeline} {timeline === 1 ? 'Month' : 'Months'}
                </span>
              </div>
              <div className="relative pt-2">
                <input
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={timeline}
                  onChange={(e) => setTimeline(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-brand-green border border-border-subtle"
                />
                <div className="flex justify-between text-[10px] font-mono text-text-muted mt-2">
                  <span>1 Month (Rapid Sprint)</span>
                  <span>6 Months (Balanced Stack)</span>
                  <span>12 Months (Complete Audit)</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-full font-display text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-full font-display text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-brand-teal to-brand-green hover:shadow-[0_0_20px_rgba(51,188,103,0.4)] transition-all cursor-pointer flex items-center gap-2 group"
              >
                Add Vision Details
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: VISION & CONTACT */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-display font-semibold text-text-primary block">
                3. Describe Your Product Core Vision
              </label>
              <p className="text-xs text-text-muted">Briefly explain what the software will achieve (e.g. "A dashboard that simplifies real estate portfolios").</p>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter core objectives and user targets..."
                rows={4}
                className="w-full bg-[#f8fafc] dark:bg-slate-950/60 border border-border-subtle rounded-2xl p-4 text-sm text-text-primary placeholder-gray-600 focus:outline-none focus:border-brand-teal transition-all shadow-inner focus:ring-4 focus:ring-brand-teal/10"
              />
            </div>

            {/* Quick Contact Form */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-display font-semibold text-text-primary block">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Connor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#f8fafc] dark:bg-slate-950/60 border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-teal transition-all focus:ring-4 focus:ring-brand-teal/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-display font-semibold text-text-primary block">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. sarah@skynet.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f8fafc] dark:bg-slate-950/60 border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-teal transition-all focus:ring-4 focus:ring-brand-teal/10"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2 rounded-full font-display text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                onClick={handleGenerate}
                disabled={isSubmitting || !name || !email}
                className="px-6 py-3 rounded-full font-display text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-brand-teal to-brand-green hover:shadow-[0_0_25px_rgba(51,188,103,0.5)] transition-all cursor-pointer flex items-center gap-2 group disabled:opacity-55 disabled:pointer-events-none"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="animate-spin" size={14} />
                    Calculating Architecture Blueprint...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="text-yellow-400" />
                    Compile Technical Blueprint
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: BLUEPRINT PROPOSAL DISPLAY */}
        {step === 4 && proposal && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Proposal Sheet */}
            <div className="bg-surface-card rounded-2xl border border-border-subtle p-6 md:p-8 space-y-6 relative overflow-hidden shadow-inner shadow-black/[0.03]">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/10 blur-xl rounded-full" />
              
              {/* Header Grid */}
              <div className="flex flex-col md:flex-row justify-between gap-6 border-b border-border-subtle pb-6">
                <div>
                  <span className="text-[10px] font-mono text-brand-green uppercase tracking-widest bg-brand-green/10 px-2.5 py-1 rounded-full border border-brand-green/10">
                    System Compiled Successfully
                  </span>
                  <h3 className="font-display font-extrabold text-lg md:text-2xl text-text-primary tracking-tight mt-3">
                    {proposal.title}
                  </h3>
                  <p className="font-sans text-xs text-text-secondary mt-1">
                    Compiled for <span className="text-text-primary font-medium">{name}</span> ({email}) on July 2026
                  </p>
                </div>
                <div className="flex flex-col md:items-end text-right">
                  <div>
                    <span className="text-[10px] font-mono text-text-muted uppercase block">Est. Cost Frame</span>
                    <span className="text-sm md:text-xl font-display font-extrabold text-brand-teal">
                      {proposal.estimatedCostRange}
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-[10px] font-mono text-text-muted uppercase block">Est. Timeline</span>
                    <span className="text-xs md:text-sm font-display font-bold text-text-primary">
                      {proposal.estimatedTimeline}
                    </span>
                  </div>
                </div>
              </div>

              {/* Grid 2 Columns: Tech Stack & Architecture */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="bg-surface-container/40 border border-border-subtle rounded-xl p-5">
                  <h4 className="text-xs font-display font-semibold text-text-primary tracking-wide mb-3 flex items-center gap-1.5">
                    <Layers size={14} className="text-brand-teal" />
                    Recommended Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {proposal.suggestedStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium tracking-wide bg-brand-teal/10 text-brand-teal border border-brand-teal/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container/40 border border-border-subtle rounded-xl p-5">
                  <h4 className="text-xs font-display font-semibold text-text-primary tracking-wide mb-3 flex items-center gap-1.5">
                    <Cpu size={14} className="text-brand-green" />
                    Infrastructure Mapping
                  </h4>
                  <ul className="text-xs text-text-secondary space-y-2 list-disc list-inside">
                    {proposal.recommendedArchitecture.map((arch, i) => (
                      <li key={i} className="leading-relaxed">
                        {arch}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Dev Phases */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-display font-semibold text-text-primary tracking-wide flex items-center gap-1.5">
                  <Calendar size={14} className="text-brand-teal" />
                  Development & Architecture Phases
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  {proposal.phases.map((ph, idx) => (
                    <div key={idx} className="bg-surface-container/40 border border-border-subtle rounded-xl p-4 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-brand-green font-bold">0{idx + 1}</div>
                        <h5 className="font-display text-xs font-semibold text-text-primary mt-1 leading-tight">{ph.name.replace(/Phase \d+: /, '')}</h5>
                        <ul className="text-[9px] text-text-muted mt-2 space-y-1 list-disc list-inside leading-normal">
                          {ph.deliverables.map((del, i) => (
                            <li key={i}>{del}</li>
                          ))}
                        </ul>
                      </div>
                      <span className="text-[9px] font-mono text-text-secondary bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded mt-3 inline-block self-start">
                        {ph.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle text-[10px] text-text-muted font-mono flex flex-col sm:flex-row justify-between gap-2">
                <span>{proposal.maintenanceRecommendation}</span>
                <span>UUID: PLAN-{category.toUpperCase()}-{budget.toString().substring(0,2)}</span>
              </div>
            </div>

            {/* Email Form Submit Section */}
            <div className="bg-gradient-to-r from-brand-teal/5 to-brand-green/5 border border-border-subtle rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-sm font-display font-semibold text-text-primary flex items-center gap-1.5">
                  <Mail size={16} className="text-brand-green" />
                  Save and Send Blueprint Proposal
                </h4>
                <p className="text-xs text-text-secondary mt-1">
                  We will dispatch the detailed PDF specs and arrange an engineering sync session.
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmitProposal} className="flex gap-2 w-full sm:w-auto shrink-0">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full font-display text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-brand-teal to-brand-green hover:shadow-[0_0_20px_rgba(19,132,165,0.4)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send size={12} />
                    Confirm Engineering Sync
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-green/10 border border-brand-green/20 rounded-full px-5 py-2.5 text-xs font-display font-semibold text-brand-green flex items-center gap-2 shrink-0"
                >
                  <ShieldCheck size={14} />
                  Sync Scheduled! Check your Inbox shortly.
                </motion.div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-full font-display text-xs text-text-muted hover:text-text-primary transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw size={12} /> Create Different Blueprint
              </button>
              {onClose && (
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-full font-display text-xs border border-border-subtle text-text-secondary hover:text-text-primary hover:border-white/10 transition-colors cursor-pointer"
                >
                  Close Planner
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
