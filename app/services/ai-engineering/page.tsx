'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Network,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Database,
  Shield,
  FileSearch,
  CheckCircle2,
  Eye,
  Workflow,
  Lock,
  Activity,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SERVICES_LIST } from '@/lib/services-data';

const AI_PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Data & Vector Engineering',
    icon: Database,
    summary:
      'Clean, index, and structure proprietary enterprise documents, ERP databases, and telemetry into high-precision vector & hybrid retrieval stores.',
    specs: [
      'Chunking optimization & semantic metadata enrichment',
      'Hybrid BM25 + dense embedding retrieval indexes',
      'Automated PII redaction & access-control inheritance',
    ],
    benchmark: '99.2% retrieval precision on domain benchmarks',
  },
  {
    step: '02',
    title: 'Custom LLMs & Private RAG',
    icon: FileSearch,
    summary:
      'Deploy domain-grounded reasoning engines with verifiable citations, zero hallucination guardrails, and full data privacy inside your VPC.',
    specs: [
      'Model routing across frontier & open-weight LLMs',
      'Inline source citations & confidence scoring',
      'Prompt versioning & domain fine-tuning pipelines',
    ],
    benchmark: '65% reduction in manual research & synthesis hours',
  },
  {
    step: '03',
    title: 'Autonomous Workflow Agents',
    icon: Workflow,
    summary:
      'Orchestrate multi-step AI agents that securely invoke internal APIs, process invoices, triage customer tickets, and escalate edge cases to humans.',
    specs: [
      'Deterministic tool calling & schema validation',
      'Human-in-the-loop approval checkpoints',
      'Multi-agent state persistence & retry resilience',
    ],
    benchmark: '4.1x increase in operational workflow throughput',
  },
  {
    step: '04',
    title: 'Evaluation & AI Governance',
    icon: Shield,
    summary:
      'Continuous automated red-teaming, latency monitoring, token cost telemetry, and compliance auditing for regulated enterprise environments.',
    specs: [
      'Automated regression & hallucination eval suites',
      'Real-time latency & token spend dashboards',
      'Audit logs aligned with ISO & SOC 2 governance',
    ],
    benchmark: '38% lower inference cost via intelligent routing',
  },
];

const AI_USE_CASES = [
  {
    icon: Layers,
    category: 'Enterprise Copilots',
    title: 'Private Knowledge & Legal Intelligence',
    description:
      'Instant, citation-backed answers across millions of internal SOPs, contracts, engineering docs, and financial records with strict role-based visibility.',
    impact: '68% faster executive & analyst synthesis',
  },
  {
    icon: Workflow,
    category: 'Process Automation',
    title: 'Document & Financial Operations Agents',
    description:
      'Autonomous extraction, reconciliation, and ERP posting for invoices, customs manifests, insurance claims, and onboarding KYC files.',
    impact: '99.4% field-level extraction accuracy',
  },
  {
    icon: Eye,
    category: 'Computer Vision & Predictive ML',
    title: 'Visual Inspection & Demand Forecasting',
    description:
      'Real-time anomaly detection, supply-chain demand modeling, and churn prediction integrated cleanly into existing operational dashboards.',
    impact: '22% improvement in inventory accuracy',
  },
];

export default function AiEngineeringPage() {
  const [activeStage, setActiveStage] = useState(0);
  const service = SERVICES_LIST[1];
  const currentStage = AI_PIPELINE_STAGES[activeStage];

  return (
    <div className="min-h-screen flex flex-col bg-[#020918] text-white">
      <SiteHeader />

      <main className="flex-1">
        {/* =====================================================================
            VARIATION 2 HERO: Full-Bleed Midnight Sapphire Cinematic Dark Hero
           ===================================================================== */}
        <section className="relative w-full min-h-[620px] flex items-center overflow-hidden border-b border-white/10">
          {/* Full-bleed background photograph with measured dark-blue contrast scrim */}
          <div className="absolute inset-0">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-cover opacity-55"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020918] via-[#020918]/88 to-[#020918]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020918] via-transparent to-[#020918]/60" />
          </div>

          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-16 py-20 lg:py-28">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-8">
              <Link href="/" className="hover:text-[#f4d26d] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#f4d26d] font-semibold">AI Engineering</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2.5 text-[#00d4ff] text-xs font-bold uppercase tracking-[0.22em] mb-5">
                <Network className="w-4 h-4" />
                <span>Service 02 · Applied Artificial Intelligence</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl xl:text-[62px] font-semibold leading-[1.08] tracking-[-0.025em] text-white mb-6"
                style={{ textWrap: 'balance' }}
              >
                Production AI Engineering.{' '}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#0099ff] to-[#00d4ff] bg-clip-text text-transparent">
                  Beyond prototypes.
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
                We turn artificial intelligence from experimental demos into secure, audited, high-ROI enterprise systems — building custom LLM agents, private RAG pipelines, and predictive ML at scale.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(229,181,59,0.5)]"
                >
                  <span>Book an AI Discovery Workshop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#ai-pipeline"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-[#f4d26d] bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 hover:bg-[#e5b53b]/30 transition-all"
                >
                  <span>Explore AI Pipeline</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================================
            INTERACTIVE 4-STAGE PRODUCTION AI PIPELINE
           ===================================================================== */}
        <section id="ai-pipeline" className="w-full bg-[#040d21] py-20 sm:py-24 lg:py-28 border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#00d4ff] mb-3">
                  THE PRODUCTION AI LIFECYCLE
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  Four stages from proprietary data to autonomous intelligence
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-sm">
                Click any pipeline stage below to inspect the engineering controls and measurable benchmarks we deliver.
              </p>
            </div>

            {/* Horizontal 4-Stage Stepper Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {AI_PIPELINE_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const active = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`group text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#0b63f6] border-[#38bdf8]/60 text-white shadow-[0_12px_36px_-8px_rgba(11,99,246,0.55)] -translate-y-0.5'
                        : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07] hover:border-[#38bdf8]/40 hover:-translate-y-1 hover:shadow-[0_16px_36px_-14px_rgba(0,212,255,0.22)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-bold tabular-nums tracking-wider ${
                          active ? 'text-white/90' : 'text-[#00d4ff]'
                        }`}
                      >
                        STAGE {stage.step}
                      </span>
                      <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${active ? 'text-white' : 'text-[#00d4ff]'}`} />
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">{stage.title}</h3>
                  </button>
                );
              })}
            </div>

            {/* Expanded Pipeline Stage Blueprint */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl bg-[#071530] border border-white/12 p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className="lg:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00d4ff] mb-3">
                    Stage {currentStage.step} Architecture
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                    {currentStage.title}
                  </h3>
                  <p className="text-base text-slate-300 leading-relaxed mb-6">
                    {currentStage.summary}
                  </p>
                  <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#00d4ff]">
                    <Activity className="w-4 h-4" />
                    <span>{currentStage.benchmark}</span>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3.5">
                  {currentStage.specs.map((spec) => (
                    <div
                      key={spec}
                      className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00d4ff] shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-200 leading-snug">{spec}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =====================================================================
            CRISP LIGHT CONTRAST SECTION: HIGH-ROI ENTERPRISE AI USE CASES
           ===================================================================== */}
        <section className="w-full bg-white text-[#0f172a] py-20 sm:py-24 lg:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
                MEASURABLE DEPLOYMENTS
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Where AI Engineering delivers immediate business ROI
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {AI_USE_CASES.map((uc) => {
                const Icon = uc.icon;
                return (
                  <div
                    key={uc.title}
                    className="group p-8 rounded-3xl bg-[#f8fafc] border border-slate-200 flex flex-col justify-between hover:bg-white hover:border-[#0044ff]/50 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(0,68,255,0.2)] transition-all duration-300"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#020b1f] text-[#00d4ff] group-hover:bg-[#0044ff] group-hover:text-white group-hover:scale-105 transition-all duration-300 flex items-center justify-center mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0044ff] mb-2">
                        {uc.category}
                      </p>
                      <h3 className="text-xl font-bold text-[#0f172a] group-hover:text-[#0044ff] transition-colors mb-3">{uc.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {uc.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-200 text-xs font-bold text-[#020b1f]">
                      Outcome: <span className="text-[#0044ff]">{uc.impact}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Security & Governance Bar + Next Service Navigation */}
            <div className="rounded-3xl bg-[#020b1f] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="w-12 h-12 rounded-2xl bg-[#0b63f6]/25 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] shrink-0">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">
                    Private-by-Default Enterprise AI Governance
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Your proprietary data never trains public third-party models. We deploy inside your dedicated VPC with full encryption, auditability, and human-in-the-loop safety controls.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 text-[#020b1f] text-sm font-bold transition-all"
                >
                  <span>Start Your AI Initiative</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services/corporate-training-development"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 hover:bg-[#e5b53b]/30 text-[#f4d26d] text-sm font-semibold transition-all"
                >
                  <span>Next: Corporate Training</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
