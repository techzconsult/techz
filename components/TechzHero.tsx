'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  Calendar,
  Code2,
  Network,
  GraduationCap,
  Layers,
  X,
  ShieldCheck,
  Briefcase,
  Globe2,
} from 'lucide-react';
import sriLankaMap from '@/public/assets/aistudio/sri_lanka_map_cutout.png';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ClientsMarquee from '@/components/ClientsMarquee';
import TestimonialsSection from '@/components/TestimonialsSection';
import EnterpriseImpactSection from '@/components/EnterpriseImpactSection';
import NewsSection from '@/components/NewsSection';
import {
  SERVICES_LIST,
  INNOVATION_HUB_IMAGE,
  type ServiceItem,
} from '@/lib/services-data';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Architecture Blueprint',
    description:
      'We audit your business workflows, technical bottlenecks, and growth goals to design a clear, ROI-backed transformation roadmap.',
  },
  {
    number: '02',
    title: 'Agile Engineering & AI Integration',
    description:
      'Our full-stack and AI engineering pods build scalable applications, intelligent automation pipelines, and custom digital platforms.',
  },
  {
    number: '03',
    title: 'Quality Assurance & Team Enablement',
    description:
      'We run rigorous security, load, and compliance testing while upskilling your internal teams through structured corporate training.',
  },
  {
    number: '04',
    title: 'Scale & 24/7 Managed Operations',
    description:
      'We deploy to production with zero downtime and provide continuous monitoring, BPO support, and iterative optimization.',
  },
];

const STRATEGIC_PILLAR_META: Record<
  ServiceItem['slug'],
  { kicker: string; pillarTitle: string; longBody: string }
> = {
  'full-stack-engineering': {
    kicker: 'PILLAR 01 — FULL STACK ENGINEERING',
    pillarTitle: 'Engineering Scalable Digital Platforms',
    longBody:
      'Full Stack Engineering is the core software foundation of Techzconsult. We architect modern web, mobile, and distributed cloud applications with clean code discipline, zero-downtime CI/CD, and enterprise security built to scale alongside your business.',
  },
  'ai-engineering': {
    kicker: 'PILLAR 02 — AI ENGINEERING',
    pillarTitle: 'Deploying Audited Production AI',
    longBody:
      'Modern digital leadership requires moving beyond experimental demos. Our AI Engineering practice builds private RAG pipelines, autonomous workflow agents, and predictive machine learning systems grounded in your proprietary enterprise data.',
  },
  'corporate-training-development': {
    kicker: 'PILLAR 03 — 10X LEADERSHIP ACADEMY',
    pillarTitle: 'Develop People. Create 10X Results.',
    longBody:
      'Through our 10X Leadership Academy and signature Psychological Safety in the Workplace programme, we help business owners, executives, HR professionals, and teams build trust, lead performance, strengthen emotional intelligence, and deliver exceptional customer experiences.',
  },
  'business-process-outsourcing': {
    kicker: 'PILLAR 04 — BPO & OPERATIONS',
    pillarTitle: 'Multi-Function Business Outsourcing',
    longBody:
      'We go far beyond IT outsourcing—delivering dedicated, professionally governed specialists across Business Development, Human Resources, Finance, Administration, Customer Care, and Digital operations for onsite, hybrid, or remote structures.',
  },
};

function ServiceIcon({
  iconType,
  className = 'w-10 h-10',
}: {
  iconType: ServiceItem['iconType'];
  className?: string;
}) {
  if (iconType === 'code') {
    return <Code2 className={`${className} stroke-[2]`} />;
  }
  if (iconType === 'ai') {
    return <Network className={`${className} stroke-[1.85]`} />;
  }
  if (iconType === 'training') {
    return <GraduationCap className={`${className} stroke-[1.85]`} />;
  }
  return <Layers className={`${className} stroke-[1.9]`} />;
}

export default function TechzHero() {
  const [selectedPillar, setSelectedPillar] = useState<ServiceItem | null>(null);
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0f172a] relative overflow-x-hidden">
      <SiteHeader />

      <main className="flex-1 flex flex-col bg-white">
        {/* =====================================================================
            SECTION 1: HERO SECTION (Exact layout preserved)
           ===================================================================== */}
        <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-8 pb-14 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-6 sm:mb-7"
              >
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[12px] sm:text-[13px] font-bold tracking-[0.16em] text-[#0f172a] uppercase">
                  <span>TECHNOLOGY</span>
                  <span className="text-[#0f172a]/70 font-normal text-xs" aria-hidden="true">
                    ×
                  </span>
                  <span>PEOPLE</span>
                  <span className="text-[#0f172a]/70 font-normal text-xs" aria-hidden="true">
                    ×
                  </span>
                  <span>OPERATIONS</span>
                  <span className="text-[#0f172a]/70 font-normal text-xs" aria-hidden="true">
                    ×
                  </span>
                  <span>GROWTH</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="text-[40px] sm:text-[54px] xl:text-[62px] leading-[1.12] tracking-[-0.025em] font-light text-[#0f172a] mb-6"
              >
                <span className="block">Techzconsult,</span>
                <span className="block bg-gradient-to-r from-[#0051ff] via-[#0077ff] to-[#00bfff] bg-clip-text text-transparent font-normal">
                  Your Next Gen
                </span>
                <span className="block">
                  Technology Partner
                  <span className="text-[#0044ff] font-normal">.</span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="font-body text-[16.5px] sm:text-[18.5px] leading-[1.6] text-[#1e293b] max-w-[630px] mb-9 font-normal"
              >
                We empower businesses to build, innovate and scale through modern
                technology, artificial intelligence, professional development and
                business process solutions.
              </motion.p>

              {/* 4 Capability Pillars */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="w-full max-w-[690px] grid grid-cols-2 sm:grid-cols-4 mb-10"
              >
                {SERVICES_LIST.map((pillar, index) => {
                  const isSelected = selectedPillar?.slug === pillar.slug;
                  return (
                    <button
                      key={pillar.slug}
                      type="button"
                      onClick={() =>
                        setSelectedPillar(isSelected ? null : pillar)
                      }
                      className={`group text-left flex flex-col items-start py-2.5 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50/55 cursor-pointer ${
                        index === 0
                          ? 'pr-4 sm:pr-5 pl-2'
                          : index === SERVICES_LIST.length - 1
                          ? 'pl-4 sm:pl-6 pr-2 border-l border-slate-300'
                          : 'px-4 sm:px-6 border-l border-slate-300'
                      } ${index >= 2 ? 'mt-6 sm:mt-0' : ''}`}
                    >
                      <div
                        className={`mb-3.5 h-11 flex items-center group-hover:scale-110 transition-transform duration-300 ${
                          pillar.iconType === 'training' ? 'text-[#00b4ff]' : 'text-[#0033ff]'
                        }`}
                      >
                        <ServiceIcon iconType={pillar.iconType} />
                      </div>

                      <div
                        className={`text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.28] tracking-[-0.01em] transition-colors ${
                          isSelected
                            ? 'text-[#0044ff]'
                            : 'text-[#0f172a] group-hover:text-[#0055ff]'
                        }`}
                      >
                        {pillar.titleLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </motion.div>

              {/* Interactive Pillar Detail Drawer */}
              <AnimatePresence>
                {selectedPillar && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="w-full max-w-[680px] overflow-hidden mb-8"
                  >
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#0055ff]">
                            {selectedPillar.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedPillar(null)}
                            className="sm:hidden text-slate-400 hover:text-slate-700"
                            aria-label="Close Pillar Details"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {selectedPillar.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          href={selectedPillar.href}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] text-xs font-bold hover:brightness-105 transition-all whitespace-nowrap"
                        >
                          <span>View Service</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setSelectedPillar(null)}
                          className="hidden sm:inline-flex p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200/60 cursor-pointer"
                          aria-label="Dismiss detail panel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dual Pill CTA Row — Gold Gradient + Glassmorphism Gold Accent */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="flex flex-wrap items-center gap-4 sm:gap-5"
              >
                <a
                  href="#about"
                  className="group inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-4 rounded-full text-[15.5px] sm:text-[16.5px] font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-6px_rgba(200,147,26,0.65)] active:scale-[0.99] transition-all duration-300 shadow-[0_12px_28px_-6px_rgba(200,147,26,0.55)] whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.3] group-hover:translate-x-1 transition-transform" />
                </a>

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-4 rounded-full text-[15.5px] sm:text-[16.5px] font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a]/15 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#c8931a]/60 hover:bg-[#e5b53b]/30 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-8px_rgba(200,147,26,0.45)] active:scale-[0.99] transition-all duration-300 shadow-[0_8px_20px_-8px_rgba(200,147,26,0.3)] whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-5 h-5 text-[#b47d0f] stroke-[2.2] group-hover:scale-110 transition-transform" />
                  <span>Talk to Our Experts</span>
                </Link>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Glowing Sri Lanka Network Map Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 flex items-center justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[460px] sm:max-w-[520px] lg:max-w-[560px] aspect-[615/809]">
                <Image
                  src={sriLankaMap}
                  alt="Glowing Sri Lanka Digital Innovation & Connectivity Network Map featuring Colombo Lotus Tower, coastal beaches, and lush tea highlands"
                  fill
                  className="object-contain select-none"
                  priority
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================================
            BELOW-HERO DELIVERY FOOTPRINT STRIP (100+ Projects · 7 Countries)
           ===================================================================== */}
        <section
          aria-label="Techzconsult Global Delivery Footprint"
          className="w-full bg-[#f8fafc] border-t border-slate-200/90"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 py-10 sm:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200/90">
              <div className="group flex items-center gap-6 sm:gap-8 pb-8 md:pb-0 md:pr-12">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/90 text-[#0044ff] group-hover:bg-[#0044ff] group-hover:text-white group-hover:border-[#0044ff] group-hover:scale-105 transition-all duration-300 flex items-center justify-center shrink-0 shadow-[0_6px_18px_-10px_rgba(2,11,31,0.14)]">
                  <Briefcase className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#091326] group-hover:text-[#0044ff] transition-colors tabular-nums tracking-[-0.03em] leading-none">
                    100+
                  </span>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-[#091326] leading-snug">
                      Projects Completed
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Successfully delivered across digital solutions, AI, training &amp; operations
                    </p>
                  </div>
                </div>
              </div>

              <div className="group flex items-center gap-6 sm:gap-8 pt-8 md:pt-0 md:pl-12">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/90 text-[#0044ff] group-hover:bg-[#0044ff] group-hover:text-white group-hover:border-[#0044ff] group-hover:scale-105 transition-all duration-300 flex items-center justify-center shrink-0 shadow-[0_6px_18px_-10px_rgba(2,11,31,0.14)]">
                  <Globe2 className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#0044ff] group-hover:scale-105 transition-transform origin-left tabular-nums tracking-[-0.03em] leading-none">
                    7
                  </span>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-[#091326] leading-snug">
                      Delivered Across 7 Countries
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Serving organisations across Sri Lanka and international markets
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: BELOW-HERO DARK BLUE STATEMENT SECTION
           ===================================================================== */}
        <section className="relative w-full bg-[#020b1f] text-white overflow-hidden border-t border-[#0d2558]/60">
          <div
            className="pointer-events-none absolute -bottom-32 right-0 w-[620px] h-[620px] rounded-full bg-radial from-[#0044ff]/20 via-[#002266]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[320px] rounded-full bg-radial from-[#0066ff]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 py-20 sm:py-24 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-[16px] sm:text-[18px] font-medium text-[#1d7dfa] tracking-[-0.01em] mb-4">
                    Techzconsult
                  </p>
                  <h2
                    className="text-[34px] sm:text-[44px] xl:text-[50px] font-semibold text-white leading-[1.14] tracking-[-0.025em] max-w-[500px]"
                    style={{ textWrap: 'balance' }}
                  >
                    Is your business ready to build, innovate and scale?
                  </h2>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <p className="text-[20px] sm:text-[23px] xl:text-[25px] font-normal text-white/95 leading-[1.52] tracking-[-0.01em] mb-12">
                  Techzconsult brings together technology, artificial intelligence, professional development and operational expertise to help businesses overcome challenges and unlock new opportunities. From engineering powerful digital solutions to developing skilled teams and streamlining business operations, we help turn business ambitions into measurable progress.
                </p>

                <div className="w-full h-[1px] bg-white/15 mb-8" aria-hidden="true" />

                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="text-[14px] sm:text-[15px] leading-[1.45] text-slate-400/90 font-normal">
                    <p>Where Technology Builds</p>
                    <p>Measurable Business Progress</p>
                  </div>

                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-4 pl-7 pr-2.5 py-2.5 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 active:scale-[0.99] text-[#020b1f] text-[15px] font-bold transition-all shadow-[0_0_28px_rgba(229,181,59,0.4)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Contact Us</span>
                    <span className="w-9 h-9 rounded-full bg-[#020b1f] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 2B: OUR CLIENTS — SLOW LEFTWARD LOGO MARQUEE
           ===================================================================== */}
        <ClientsMarquee />

        {/* =====================================================================
            SECTION 2C: CLIENT TESTIMONIALS (4 Positive Testimonials)
           ===================================================================== */}
        <TestimonialsSection />

        {/* =====================================================================
            SECTION 3: "OUR FOUR STRATEGIC SERVICES" (Matches Screenshot 1
            layout in Techzconsult Blue Theme with Golden Gradient Buttons!)
           ===================================================================== */}
        <section id="about" className="w-full bg-[#f4f7fc] border-b border-slate-200/80 py-20 sm:py-24 lg:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            {/* Top Heading & Intro (View All Services button removed) */}
            <div className="mb-14 max-w-3xl">
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#020b1f] mb-5">
                OUR FOUR STRATEGIC SERVICES
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Techzconsult is built around four interconnected service pillars. Together, they represent our complete commitment to engineering resilient technology, applied AI, 10X leadership development, and multi-function business process outsourcing.
              </p>
            </div>

            {/* 4 Tall Elevated Rounded White Pillar Cards matching Screenshot 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {SERVICES_LIST.map((service) => {
                const meta = STRATEGIC_PILLAR_META[service.slug];
                return (
                  <div
                    key={service.slug}
                    className="group bg-white rounded-[28px] p-8 sm:p-9 shadow-[0_20px_50px_-22px_rgba(2,11,31,0.12)] border border-slate-200/70 hover:border-[#0044ff]/45 hover:-translate-y-2 hover:shadow-[0_28px_60px_-20px_rgba(0,68,255,0.22)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Large Bold Number in Techzconsult Blue */}
                      <p className="text-4xl sm:text-[44px] font-bold text-[#0033cc] group-hover:text-[#0055ff] transition-colors tabular-nums tracking-tight leading-none mb-5">
                        {service.number}
                      </p>

                      {/* Small Uppercase Gold Kicker */}
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b8860b] leading-snug mb-3.5">
                        {meta.kicker}
                      </p>

                      {/* Bold Card Heading */}
                      <h3 className="text-2xl font-bold text-[#020b1f] group-hover:text-[#0044ff] transition-colors leading-[1.22] tracking-[-0.015em] mb-4">
                        {meta.pillarTitle}
                      </h3>

                      {/* Detailed Readable Description */}
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.7] mb-8">
                        {meta.longBody}
                      </p>
                    </div>

                    {/* Golden Gradient Button at bottom of card */}
                    <div className="pt-2">
                      <Link
                        href={service.href}
                        className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 group-hover:shadow-[0_12px_26px_-6px_rgba(200,147,26,0.6)] active:scale-[0.99] transition-all duration-300 shadow-[0_8px_20px_-6px_rgba(200,147,26,0.45)]"
                      >
                        <span>Explore {service.titleLines[0]}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: "OUR PROCESS" — TRANSPARENT & AGILE DELIVERY PROCESS
           ===================================================================== */}
        <section id="process" className="w-full bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* LEFT COLUMN */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0044ff]">
                    Our Process
                  </span>
                </div>

                <h2
                  className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0f172a] leading-[1.15] tracking-[-0.02em] mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Simple and transparent delivery process
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-10 max-w-md">
                  We handle every stage of digital engineering, AI deployment, corporate training, and operational scaling so you achieve measurable outcomes without friction.
                </p>

                <div className="relative pt-2 pb-8 sm:pb-12 pr-0 sm:pr-12">
                  <div className="group relative w-full sm:w-[88%] aspect-[4/3.6] rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-[#020b1f]">
                    <Image
                      src={INNOVATION_HUB_IMAGE}
                      alt="Techzconsult Global Innovation Headquarters at twilight"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/85 via-[#020b1f]/25 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white/90">
                      <span className="font-semibold tracking-wide">
                        Z Innovation Hub · Sri Lanka
                      </span>
                      <span className="font-bold text-[#00d4ff] tabular-nums">99.95% SLA</span>
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 sm:w-[260px] bg-white rounded-3xl p-6 shadow-[0_20px_50px_rgba(15,23,42,0.14)] hover:-translate-y-1.5 hover:shadow-[0_26px_60px_rgba(0,68,255,0.18)] border border-slate-200/90 hover:border-[#0044ff]/40 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0044ff] flex items-center justify-center mb-4">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0f172a] leading-snug mb-2">
                      Your project is protected
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      End-to-end IP protection, enterprise security compliance, and guaranteed milestone delivery at every stage.
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: 01 - 04 Numbered Process Steps */}
              <div className="lg:col-span-7 flex flex-col divide-y divide-slate-200 border-t border-b border-slate-200">
                {PROCESS_STEPS.map((step, index) => {
                  const isActive = activeProcessStep === index;
                  return (
                    <div
                      key={step.number}
                      onClick={() => setActiveProcessStep(index)}
                      className={`group py-7 sm:py-8 px-4 -mx-4 rounded-2xl flex items-center justify-between gap-6 cursor-pointer transition-all duration-300 ${
                        isActive ? 'bg-blue-50/45' : 'hover:bg-slate-50/90'
                      }`}
                    >
                      <div className="flex items-start gap-6 sm:gap-10">
                        <span
                          className={`text-xl sm:text-2xl font-bold tabular-nums transition-colors ${
                            isActive ? 'text-[#0044ff]' : 'text-slate-300 group-hover:text-[#0044ff]/70'
                          }`}
                        >
                          {step.number}
                        </span>
                        <div className="space-y-2 max-w-lg">
                          <h3
                            className={`text-lg sm:text-xl font-bold transition-colors ${
                              isActive
                                ? 'text-[#0f172a]'
                                : 'text-[#0f172a]/85 group-hover:text-[#0044ff]'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p className="text-sm text-slate-500 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`Inspect step ${step.number}: ${step.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveProcessStep(index);
                        }}
                        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'bg-[#0055ff] text-white shadow-[0_6px_20px_rgba(0,85,255,0.35)] scale-105'
                            : 'bg-[#0f172a] text-white group-hover:bg-[#0055ff] group-hover:scale-105'
                        }`}
                      >
                        <ArrowUpRight className="w-5 h-5 stroke-[2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: SOLUTIONS SECTION (Matches Screenshot 2 style: sharp
            4-column grid that flips to vibrant Techzconsult Blue on hover!)
           ===================================================================== */}
        <section className="w-full bg-[#f8fafc] py-20 sm:py-24 lg:py-28 border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            {/* Top Header Row matching Screenshot 2 */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
                  COMPREHENSIVE TECHNOLOGY &amp; ENTERPRISE SOLUTIONS
                </p>
                <h2
                  className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0b1224] leading-[1.06] tracking-[-0.03em]"
                  style={{ textWrap: 'balance' }}
                >
                  Digital solutions built around your business.
                </h2>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all shadow-[0_10px_24px_-6px_rgba(200,147,26,0.45)] whitespace-nowrap self-start lg:self-auto"
              >
                <span>Talk to Experts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 4-Column Sharp Architectural Grid with Blue Hover Flip (Screenshot 2 style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white">
              {SERVICES_LIST.map((service, idx) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className={`group relative min-h-[370px] p-8 sm:p-10 flex flex-col justify-between bg-white hover:bg-gradient-to-br hover:from-[#002bff] hover:via-[#0055ff] hover:to-[#0088ff] transition-all duration-300 overflow-hidden ${
                    idx < 3 ? 'border-b lg:border-b-0 lg:border-r border-slate-200' : ''
                  }`}
                >
                  {/* Top Row: Short horizontal rule + Oversized faint architectural number */}
                  <div className="flex items-start justify-between">
                    <span
                      className="w-8 h-[2px] bg-[#0f172a] group-hover:bg-white transition-colors mt-3"
                      aria-hidden="true"
                    />
                    <span className="text-6xl sm:text-7xl font-extrabold tabular-nums leading-none text-slate-100 group-hover:text-white/20 transition-colors select-none">
                      {service.number}
                    </span>
                  </div>

                  {/* Middle: Title + Description */}
                  <div className="my-8 relative z-10">
                    <h3 className="text-2xl font-bold text-[#0b1224] group-hover:text-white leading-[1.2] tracking-[-0.015em] mb-4 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 group-hover:text-white/90 leading-relaxed transition-colors">
                      {service.summary}
                    </p>
                  </div>

                  {/* Bottom Action Row: "EXPLORE SOLUTION ->" reveals smoothly on hover */}
                  <div className="flex items-center justify-between pt-4 relative z-10">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-transparent group-hover:text-white transition-colors">
                      EXPLORE SOLUTION
                    </span>
                    <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 6: PROVEN ENTERPRISE IMPACT (Redesigned Editorial Showcase)
           ===================================================================== */}
        <EnterpriseImpactSection />

        {/* =====================================================================
            SECTION 7: NEWS & RESEARCH SECTION (Matches Screenshot 3 with
            advanced filter, consistent upper text & down-side image, expandable
            click preview, and full standalone pages at /news/[slug])
           ===================================================================== */}
        <NewsSection />
      </main>

      <SiteFooter />
    </div>
  );
}
