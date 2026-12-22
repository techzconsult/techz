'use client';

import React, { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import impactFullstackImg from '@/src/assets/images/impact_fullstack_tech_1795976684095.jpg';
import impactAiImg from '@/src/assets/images/impact_ai_copilot_1795976684774.jpg';
import impactBpoImg from '@/src/assets/images/impact_bpo_workspace_1795976685128.jpg';

interface ImpactDossier {
  id: string;
  index: string;
  tabLabel: string;
  serviceHref: string;
  serviceName: string;
  clientSector: string;
  timeframe: string;
  headline: string;
  challenge: string;
  execution: string;
  primaryStat: string;
  primaryLabel: string;
  secondaryStat: string;
  secondaryLabel: string;
  image: StaticImageData | string;
  imageAlt: string;
  imagePosition?: string;
}

const IMPACT_DOSSIERS: ImpactDossier[] = [
  {
    id: 'fintech-platform',
    index: '01',
    tabLabel: 'Full Stack Modernization',
    serviceHref: '/services/full-stack-engineering',
    serviceName: 'Full Stack Engineering',
    clientSector: 'Financial Services Sector',
    timeframe: '18-Week Delivery',
    headline:
      'Re-architecting a legacy payment core into a cloud-native platform serving over 1.2M active users.',
    challenge:
      'A monolithic core caused 4-hour deployment freezes, rising maintenance overhead, and peak-hour latency across core payment channels.',
    execution:
      'Migrated core services into modular cloud-native microservices with automated delivery pipelines and zero-downtime blue/green releases.',
    primaryStat: '99.98%',
    primaryLabel: 'Sustained Production Availability',
    secondaryStat: '2.8×',
    secondaryLabel: 'Faster Release Cadence',
    image: impactFullstackImg,
    imageAlt: 'Modern glass enterprise cloud infrastructure and server corridor',
  },
  {
    id: 'enterprise-ai',
    index: '02',
    tabLabel: 'Enterprise AI Copilot',
    serviceHref: '/services/ai-engineering',
    serviceName: 'AI Engineering',
    clientSector: 'Logistics & Trade Sector',
    timeframe: '9-Week Production Launch',
    headline:
      'Deploying a private document intelligence engine across 14 operating branches.',
    challenge:
      'Operations analysts spent over 18 hours per week manually reconciling customs manifests, bills of lading, and vendor compliance clauses.',
    execution:
      'Built a private retrieval-augmented generation pipeline with strict source citations, role-based access control, and human-in-the-loop verification.',
    primaryStat: '68%',
    primaryLabel: 'Reduction in Turnaround Time',
    secondaryStat: '99.2%',
    secondaryLabel: 'Verified Extraction Accuracy',
    image: impactAiImg,
    imageAlt: 'Enterprise AI computing architecture core in glass and sapphire blue',
  },
  {
    id: 'leadership-academy',
    index: '03',
    tabLabel: '10X Leadership Academy',
    serviceHref: '/services/corporate-training-development',
    serviceName: 'Corporate Training & Development',
    clientSector: 'Corporate Enterprises & Growth Organisations',
    timeframe: 'Executive & Team Cohorts',
    headline:
      'Building psychological safety, executive clarity, and speak-up cultures across scaling teams.',
    challenge:
      'Rapid company growth introduced departmental silos, hesitation to surface operational risks early, and uneven managerial alignment.',
    execution:
      'Delivered our signature Psychological Safety in the Workplace and 10X Leadership Academy cohorts through applied workplace scenarios and action plans.',
    primaryStat: '5',
    primaryLabel: 'Signature 10X Programmes',
    secondaryStat: '100%',
    secondaryLabel: 'Workplace-Applied Curriculum',
    image: '/assets/impact/leadership-10x.jpeg',
    imageAlt: '10X Leadership Academy live corporate leadership training session',
    imagePosition: 'object-top',
  },
  {
    id: 'managed-bpo',
    index: '04',
    tabLabel: 'Multi-Function BPO',
    serviceHref: '/services/business-process-outsourcing',
    serviceName: 'Business Process Outsourcing',
    clientSector: 'Multi-Sector Commercial Enterprises',
    timeframe: 'Structured Role Onboarding',
    headline:
      'Building dedicated commercial, HR, finance, and customer operations teams without hiring drag.',
    challenge:
      'Expanding organisations faced slow recruitment cycles and fragmented oversight when staffing non-core business departments.',
    execution:
      'Assembled vetted multi-function specialists aligned directly to client KPIs and workflows across onsite, hybrid, and remote operating models.',
    primaryStat: 'Onsite',
    primaryLabel: 'Hybrid & Remote Operating Models',
    secondaryStat: 'End-to-End',
    secondaryLabel: 'Multi-Department Coverage',
    image: impactBpoImg,
    imageAlt: 'Modern architectural corporate operations workspace floor overlooking coastal skyline',
  },
];

export default function EnterpriseImpactSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = IMPACT_DOSSIERS[activeIndex];

  return (
    <section
      id="impact"
      aria-label="Proven Enterprise Impact"
      className="w-full bg-white text-[#091326] py-20 sm:py-24 lg:py-28 border-b border-slate-200/80"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Clean Editorial Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-slate-200">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
              Proven Enterprise Impact
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] tracking-[-0.028em] text-[#091326]"
              style={{ textWrap: 'balance' }}
            >
              Structured execution. Built to deliver measurable enterprise outcomes.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-5">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md lg:text-right">
              Selected engagements demonstrating how our engineering, AI, leadership, and operations practices translate directly into lasting business value.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all shadow-[0_8px_22px_-6px_rgba(200,147,26,0.45)] whitespace-nowrap"
            >
              <span>Discuss Your Initiative</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Main 12-Column Editorial Index + Case Study Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12">
          {/* Left Column: Clean Numbered Practice Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div
              role="tablist"
              aria-label="Enterprise Impact Engagements"
              className="divide-y divide-slate-200 border-b border-slate-200"
            >
              {IMPACT_DOSSIERS.map((item, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group w-full text-left py-6 px-4 sm:px-5 transition-all duration-300 flex items-start justify-between gap-4 cursor-pointer rounded-xl ${
                      isSelected
                        ? 'bg-[#f4f7fc] text-[#091326] shadow-xs'
                        : 'bg-transparent hover:bg-slate-50 hover:translate-x-1 text-slate-600'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`text-sm font-bold tabular-nums pt-0.5 transition-colors ${
                          isSelected
                            ? 'text-[#0044ff]'
                            : 'text-slate-400 group-hover:text-[#0044ff]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-base sm:text-lg font-bold tracking-[-0.015em] transition-colors ${
                            isSelected
                              ? 'text-[#091326]'
                              : 'text-[#091326]/75 group-hover:text-[#0044ff]'
                          }`}
                        >
                          {item.tabLabel}
                        </p>
                        <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-snug">
                          {item.serviceName} · {item.timeframe}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1.5 transition-all duration-300 ${
                        isSelected
                          ? 'text-[#0044ff] translate-x-0.5'
                          : 'text-slate-300 group-hover:text-[#0044ff] group-hover:translate-x-1'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Quiet Delivery Principles Note */}
            <div className="mt-8 pt-6 border-t border-slate-100 hidden lg:grid grid-cols-2 gap-6 text-xs text-slate-500">
              <div>
                <p className="font-bold text-[#091326] uppercase tracking-[0.14em] mb-1">
                  Delivery Discipline
                </p>
                <p className="leading-relaxed">
                  Integrated engineering, AI, leadership, and operations practices aligned to clear business goals.
                </p>
              </div>
              <div>
                <p className="font-bold text-[#091326] uppercase tracking-[0.14em] mb-1">
                  Engagement Standard
                </p>
                <p className="leading-relaxed">
                  Clear milestones, dedicated senior oversight, and measurable accountability from day one.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Case Study Dossier Sheet */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Clean Framed Photography */}
                <div className="group relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover group-hover:scale-105 transition-transform duration-700 ${current.imagePosition ?? 'object-center'}`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Quiet Caption Metadata Bar Below Photo */}
                <div className="flex flex-wrap items-center justify-between gap-2 py-4 border-b border-slate-200 text-xs text-slate-500">
                  <span className="font-semibold text-[#091326]">{current.clientSector}</span>
                  <span>
                    {current.serviceName} · {current.timeframe}
                  </span>
                </div>

                {/* Case Study Title */}
                <h3 className="text-2xl sm:text-[28px] font-bold text-[#091326] leading-[1.24] tracking-[-0.02em] mt-6 mb-7">
                  {current.headline}
                </h3>

                {/* Structured Two-Column Challenge / Execution Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pb-8 border-b border-slate-200">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 mb-2">
                      The Challenge
                    </p>
                    <p className="text-sm text-slate-600 leading-[1.7]">{current.challenge}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0044ff] mb-2">
                      Techzconsult Execution
                    </p>
                    <p className="text-sm text-slate-700 leading-[1.7]">{current.execution}</p>
                  </div>
                </div>

                {/* Outcome Figures + Direct Practice Link */}
                <div className="pt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="flex items-start gap-8 sm:gap-12">
                    <div>
                      <p className="text-3xl sm:text-4xl font-extrabold text-[#091326] tabular-nums tracking-tight leading-none">
                        {current.primaryStat}
                      </p>
                      <p className="text-xs text-slate-500 mt-2 max-w-[160px] leading-snug">
                        {current.primaryLabel}
                      </p>
                    </div>
                    <div className="h-12 w-[1px] bg-slate-200 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-3xl sm:text-4xl font-extrabold text-[#0044ff] tabular-nums tracking-tight leading-none">
                        {current.secondaryStat}
                      </p>
                      <p className="text-xs text-slate-500 mt-2 max-w-[160px] leading-snug">
                        {current.secondaryLabel}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={current.serviceHref}
                    className="group inline-flex items-center gap-2 text-sm font-bold text-[#091326] hover:text-[#0044ff] transition-colors whitespace-nowrap"
                  >
                    <span>Explore {current.serviceName}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
