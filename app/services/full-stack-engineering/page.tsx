'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Server,
  Cloud,
  ShieldCheck,
  Database,
  Gauge,
  CheckCircle2,
  GitBranch,
  Terminal,
  Smartphone,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SERVICES_LIST, INNOVATION_HUB_IMAGE } from '@/lib/services-data';

const ARCHITECTURE_LAYERS = [
  {
    id: 'frontend',
    code: '01',
    name: 'Experience & Frontend Systems',
    icon: Smartphone,
    headline: 'Sub-second interfaces crafted for enterprise scale and mobile precision.',
    description:
      'We architect accessible design systems, server-rendered web portals, and cross-platform mobile apps engineered for conversion, responsiveness, and zero visual friction.',
    stack: ['Next.js 15 & React 19', 'TypeScript Strict Mode', 'Design Systems & Tailwind', 'React Native / Flutter'],
    metricValue: '< 180ms',
    metricLabel: 'Target Interactive Time-to-First-Byte',
  },
  {
    id: 'backend',
    code: '02',
    name: 'Distributed APIs & Microservices',
    icon: Server,
    headline: 'Event-driven service meshes built to handle high concurrency cleanly.',
    description:
      'From GraphQL and REST gateways to asynchronous message brokers, our backend engineers decompose brittle monoliths into resilient, independently deployable services.',
    stack: ['Node.js, Go & Python', 'GraphQL & OpenAPI 3.1', 'Kafka & RabbitMQ Events', 'Domain-Driven Design'],
    metricValue: '10k+ req/s',
    metricLabel: 'Sustained API Gateway Throughput',
  },
  {
    id: 'cloud',
    code: '03',
    name: 'Cloud Infrastructure & DevSecOps',
    icon: Cloud,
    headline: 'Automated multi-region cloud foundations with security baked into CI/CD.',
    description:
      'We codify your entire infrastructure with Terraform, orchestrate workloads on Kubernetes, and enforce automated vulnerability scanning on every pull request.',
    stack: ['AWS, GCP & Azure', 'Kubernetes & Docker', 'Terraform IaC', 'Zero-Downtime Blue/Green CI/CD'],
    metricValue: '99.95%',
    metricLabel: 'Production Availability Benchmark',
  },
  {
    id: 'data',
    code: '04',
    name: 'Data Architecture & Observability',
    icon: Database,
    headline: 'High-integrity persistence with real-time telemetry and tracing.',
    description:
      'We design ACID-compliant relational schemas, read replicas, distributed caching layers, and OpenTelemetry dashboards so your team never flies blind in production.',
    stack: ['PostgreSQL & Cloud SQL', 'Redis Cluster Caching', 'OpenTelemetry & Grafana', 'Automated Disaster Recovery'],
    metricValue: '2.4x',
    metricLabel: 'Faster Release Velocity Post-Migration',
  },
];

const BENTO_CAPABILITIES = [
  {
    span: 'lg:col-span-7',
    icon: Layers,
    title: 'Greenfield Digital Product Engineering',
    description:
      'Transform bold product roadmaps into launch-ready SaaS platforms, customer portals, and B2B marketplaces. We pair product architects with senior full-stack squads from sprint zero to production.',
    points: ['Technical discovery & architecture blueprints', 'End-to-end UX engineering & design tokens', 'Production hardening & load benchmarking'],
    dark: true,
  },
  {
    span: 'lg:col-span-5',
    icon: GitBranch,
    title: 'Legacy Platform Modernization',
    description:
      'Incrementally strangle legacy ERP, banking, or monolith codebases into modular cloud-native services without disrupting live revenue.',
    points: ['Zero-downtime strangler-fig migrations', 'API abstraction & data synchronization'],
    dark: false,
  },
  {
    span: 'lg:col-span-5',
    icon: ShieldCheck,
    title: 'Enterprise Security & Compliance',
    description:
      'SOC 2, ISO 27001, and OWASP-aligned engineering practices integrated directly into source control and cloud runtime policies.',
    points: ['RBAC, SSO & OAuth2 identity federation', 'Automated SAST/DAST pipeline gates'],
    dark: false,
  },
  {
    span: 'lg:col-span-7',
    icon: Gauge,
    title: 'Dedicated High-Velocity Engineering Pods',
    description:
      'Scale your internal engineering capacity immediately with cross-functional Sri Lanka pods — principal architects, frontend/backend leads, and QA automation engineers working in your timezone.',
    points: ['Transparent agile sprint rituals & weekly demos', 'Full IP ownership and clean documentation', 'Seamless collaboration in Slack, Jira & GitHub'],
    dark: false,
  },
];

export default function FullStackEngineeringPage() {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const service = SERVICES_LIST[0];
  const currentLayer = ARCHITECTURE_LAYERS[activeLayerIdx];
  const CurrentLayerIcon = currentLayer.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <SiteHeader />

      <main className="flex-1">
        {/* =====================================================================
            VARIATION 1 HERO: Crisp White Architectural Split + Framed Studio Photo
           ===================================================================== */}
        <section className="w-full bg-white border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-14 sm:py-20 lg:py-24">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-8">
              <Link href="/" className="hover:text-[#0044ff] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#0044ff] font-semibold">Full Stack Engineering</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2.5 text-[#0044ff] text-xs font-bold uppercase tracking-[0.2em] mb-5">
                  <Code2 className="w-4 h-4" />
                  <span>Service 01 · Software &amp; Cloud Architecture</span>
                </div>

                <h1
                  className="text-4xl sm:text-5xl xl:text-[58px] font-bold text-[#0f172a] leading-[1.08] tracking-[-0.03em] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  Full Stack Engineering built for{' '}
                  <span className="bg-gradient-to-r from-[#0033ff] via-[#0077ff] to-[#00bfff] bg-clip-text text-transparent">
                    unbreakable scale.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
                  We architect, build, and modernize mission-critical web, mobile, and cloud-native platforms — combining clean code discipline with enterprise-grade security and rapid release cycles.
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_12px_28px_-6px_rgba(200,147,26,0.5)]"
                  >
                    <span>Start an Architecture Review</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#architecture-explorer"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a]/15 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#c8931a]/50 hover:bg-[#e5b53b]/30 transition-all"
                  >
                    <span>Inspect Tech Stack</span>
                  </a>
                </div>

                {/* Clean Unboxed Engineering Benchmarks */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-[#0f172a] tabular-nums">99.95%</p>
                    <p className="text-xs text-slate-500 mt-1">Production Uptime SLA</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-[#0044ff] tabular-nums">2.4x</p>
                    <p className="text-xs text-slate-500 mt-1">Faster Release Velocity</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-[#0f172a] tabular-nums">100%</p>
                    <p className="text-xs text-slate-500 mt-1">Client IP Ownership</p>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Framed Architectural Photo + Subtle Metric Overlay */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[16/11] rounded-3xl overflow-hidden shadow-[0_28px_70px_-20px_rgba(2,11,31,0.28)] border border-slate-200 bg-[#020b1f]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                    priority
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 text-white">
                    <div className="flex items-center gap-2.5">
                      <Terminal className="w-5 h-5 text-[#00d4ff]" />
                      <span className="text-sm font-semibold">
                        Distributed Cloud &amp; Modern Web Engineering
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#00d4ff]">
                      Zero-Downtime Delivery
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            INTERACTIVE ARCHITECTURE LAYER EXPLORER
           ===================================================================== */}
        <section
          id="architecture-explorer"
          className="w-full bg-[#f8fafc] py-20 sm:py-24 lg:py-28 border-b border-slate-200/80"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
                END-TO-END STACK MASTERY
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] tracking-tight mb-4">
                Interactive Architecture Explorer
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Select any layer of the modern full-stack blueprint to inspect our engineering patterns, production tooling, and performance guarantees.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Vertical Layer Selector */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {ARCHITECTURE_LAYERS.map((layer, idx) => {
                  const Icon = layer.icon;
                  const active = activeLayerIdx === idx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerIdx(idx)}
                      className={`group text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                        active
                          ? 'bg-[#020b1f] text-white border-[#020b1f] shadow-lg -translate-y-0.5'
                          : 'bg-white text-[#0f172a] border-slate-200 hover:border-[#0044ff]/60 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(0,68,255,0.18)]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                            active ? 'bg-[#0b63f6] text-white' : 'bg-blue-50 text-[#0044ff]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span
                            className={`text-[11px] font-bold tabular-nums uppercase tracking-wider block ${
                              active ? 'text-[#00d4ff]' : 'text-slate-400'
                            }`}
                          >
                            Layer {layer.code}
                          </span>
                          <span className="text-base font-semibold">{layer.name}</span>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          active ? 'text-[#00d4ff] translate-x-0.5' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Active Layer Blueprint Panel */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentLayer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-slate-200 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3 text-[#0044ff]">
                          <CurrentLayerIcon className="w-6 h-6" />
                          <span className="text-xs font-bold uppercase tracking-[0.18em]">
                            Layer {currentLayer.code} · {currentLayer.name}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-slate-400 tabular-nums">
                          {currentLayer.code} / 04
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a] leading-snug mb-4">
                        {currentLayer.headline}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                        {currentLayer.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                        {currentLayer.stack.map((tech) => (
                          <div
                            key={tech}
                            className="flex items-center gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm font-medium text-slate-800"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0044ff] shrink-0" />
                            <span>{tech}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-2xl font-bold text-[#0044ff] tabular-nums">
                          {currentLayer.metricValue}
                        </p>
                        <p className="text-xs text-slate-500">{currentLayer.metricLabel}</p>
                      </div>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_8px_20px_-6px_rgba(200,147,26,0.45)]"
                      >
                        <span>Discuss This Layer</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            ASYMMETRIC BENTO CAPABILITIES GRID
           ===================================================================== */}
        <section className="w-full bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
                  CORE ENGINEERING CAPABILITIES
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] tracking-tight">
                  From MVP Velocity to Global Enterprise Resilience
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044ff] hover:underline whitespace-nowrap"
              >
                <span>Request Technical Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {BENTO_CAPABILITIES.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`${card.span} group rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                      card.dark
                        ? 'bg-[#020b1f] text-white border border-[#0d2558] hover:border-[#00d4ff]/45 hover:shadow-[0_24px_50px_-20px_rgba(0,119,255,0.3)]'
                        : 'bg-[#f8fafc] text-[#0f172a] border border-slate-200/90 hover:bg-white hover:border-[#0044ff]/50 hover:shadow-[0_24px_50px_-20px_rgba(0,68,255,0.18)]'
                    }`}
                  >
                    <div>
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                          card.dark ? 'bg-[#0b63f6] text-white' : 'bg-white text-[#0044ff] border border-slate-200'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-bold tracking-tight mb-3">{card.title}</h3>
                      <p
                        className={`text-sm sm:text-base leading-relaxed mb-6 ${
                          card.dark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                    <ul className="space-y-2.5 pt-5 border-t border-current/10">
                      {card.points.map((pt) => (
                        <li
                          key={pt}
                          className={`text-xs sm:text-sm font-medium flex items-center gap-2.5 ${
                            card.dark ? 'text-slate-200' : 'text-slate-800'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              card.dark ? 'text-[#00d4ff]' : 'text-[#0044ff]'
                            }`}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            BOTTOM CROSS-SERVICE NAVIGATION & CTA BANNER
           ===================================================================== */}
        <section className="relative bg-[#020b1f] text-white py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src={INNOVATION_HUB_IMAGE}
              alt=""
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00d4ff] mb-2">
                NEXT SERVICE PRACTICE
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Ready to supercharge your platform with AI Engineering?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Explore how Techzconsult builds custom LLM agents, RAG pipelines, and enterprise intelligence systems.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/services/ai-engineering"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 text-[#020b1f] text-sm font-bold hover:brightness-105 transition-all"
              >
                <span>Next: AI Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 text-[#f4d26d] text-sm font-semibold hover:bg-[#e5b53b]/30 transition-all"
              >
                <span>Contact Our Architects</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
