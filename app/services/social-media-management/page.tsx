'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Megaphone,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  BarChart3,
  MessageSquare,
  Target,
  CheckCircle2,
  FileDown,
  TrendingUp,
  Linkedin,
  Instagram,
  Facebook,
  Video,
  Award,
  Layers,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SERVICES_LIST, COMPANY_PROFILE_URL } from '@/lib/services-data';

const SOCIAL_OPERATING_STAGES = [
  {
    step: '01',
    title: 'Brand Strategy & Positioning',
    icon: Target,
    summary:
      'Define a sharp brand voice, audience segments, content pillars, and competitive positioning across every platform so every post reinforces trust and commercial goals.',
    specs: [
      'Channel audit, competitor benchmarking & audience persona mapping',
      'Monthly content pillars aligned to business offers and campaigns',
      'Tone-of-voice playbooks and visual grid direction for brand consistency',
    ],
    benchmark: 'Clear, unified brand messaging across every touchpoint',
  },
  {
    step: '02',
    title: 'Content Creation & Scheduling',
    icon: Calendar,
    summary:
      'Plan and produce scroll-stopping graphics, carousels, short-form videos, executive articles, and captions delivered through structured monthly publishing calendars.',
    specs: [
      'Designed carousels, campaign visuals, reels & story sequences',
      'Persuasive copywriting tailored to LinkedIn, Instagram & Facebook',
      'Approval workflows and optimal-timing publishing calendars',
    ],
    benchmark: 'Consistent, on-time publishing without scrambling for ideas',
  },
  {
    step: '03',
    title: 'Community & Reputation Management',
    icon: MessageSquare,
    summary:
      'Turn passive followers into active relationships through timely comment responses, inbox triage, direct-message lead handoffs, and proactive brand care.',
    specs: [
      'Active comment moderation and responsive DM engagement',
      'Lead qualification routing straight to your sales or support team',
      'Reputation protection and escalation protocols for sensitive queries',
    ],
    benchmark: 'Faster response times and higher audience loyalty',
  },
  {
    step: '04',
    title: 'Paid Social & Growth Analytics',
    icon: BarChart3,
    summary:
      'Amplify top-performing organic stories with disciplined Meta and LinkedIn ad campaigns, conversion tracking, and clear monthly performance reports tied to business ROI.',
    specs: [
      'Full-funnel Meta (Facebook/Instagram) & LinkedIn campaign setup',
      'A/B creative testing, retargeting audiences & budget pacing',
      'Monthly KPI scorecards covering reach, engagement & qualified leads',
    ],
    benchmark: 'Data-backed optimisation focused on real commercial returns',
  },
];

const CHANNEL_CAPABILITIES = [
  {
    icon: Linkedin,
    channel: 'B2B & Executive Authority',
    title: 'LinkedIn Company & Leadership Growth',
    description:
      'Build credibility with decision-makers through thought leadership posts, company milestone spotlights, carousel briefs, and executive personal branding.',
    focus: 'Pipeline authority & corporate partnerships',
  },
  {
    icon: Instagram,
    channel: 'Visual Storytelling',
    title: 'Instagram Content, Reels & Grid Craft',
    description:
      'Curate cohesive brand aesthetics, engaging short-form reels, interactive stories, and campaign highlights designed to capture attention and convert profile visits.',
    focus: 'Brand recall, reach & community growth',
  },
  {
    icon: Facebook,
    channel: 'Mass Reach & Local Conversion',
    title: 'Facebook Pages, Campaigns & Lead Generation',
    description:
      'Run high-converting community updates, event promotions, Messenger-first lead funnels, and local or international paid advertising campaigns.',
    focus: 'Event turnout, awareness & direct inquiries',
  },
  {
    icon: Video,
    channel: 'Short-Form Production',
    title: 'Reels, Event Coverage & Launch Creatives',
    description:
      'Transform product launches, corporate training moments, client milestones, and brand stories into crisp, platform-ready video and motion assets.',
    focus: 'Higher watch time & shareable momentum',
  },
  {
    icon: Award,
    channel: 'Founder & Team Visibility',
    title: 'Executive Personal Branding',
    description:
      'Ghostwritten posts, visual templates, and posting cadences that position founders and leadership teams as trusted voices in their industries.',
    focus: 'Inbound trust & speaking opportunities',
  },
  {
    icon: Layers,
    channel: 'Full-Funnel Amplification',
    title: 'Paid Social & Retargeting Systems',
    description:
      'Pair organic storytelling with structured retargeting ads that bring interested website visitors and engaged followers back to submit inquiries.',
    focus: 'Lower acquisition cost & measurable ROI',
  },
];

export default function SocialMediaManagementPage() {
  const [activeStage, setActiveStage] = useState(0);
  const service = SERVICES_LIST[4];
  const currentStage = SOCIAL_OPERATING_STAGES[activeStage];

  return (
    <div className="min-h-screen flex flex-col bg-[#020918] text-white">
      <SiteHeader />

      <main className="flex-1">
        {/* =====================================================================
            HERO SECTION — Midnight Sapphire Editorial Showcase
           ===================================================================== */}
        <section className="relative w-full min-h-[620px] flex items-center overflow-hidden border-b border-white/10">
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
              <span className="text-[#f4d26d] font-semibold">Social Media Management</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2.5 text-[#00d4ff] text-xs font-bold uppercase tracking-[0.22em] mb-5">
                <Megaphone className="w-4 h-4" />
                <span>Service 05 · Digital Brand &amp; Social Growth</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl xl:text-[62px] font-semibold leading-[1.08] tracking-[-0.025em] text-white mb-6"
                style={{ textWrap: 'balance' }}
              >
                Social Media Management.{' '}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#0099ff] to-[#00d4ff] bg-clip-text text-transparent">
                  Built for real growth.
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
                From strategic content calendars and visual storytelling to active community engagement and paid social campaigns, we turn your brand channels into consistent engines for awareness, trust, and qualified leads.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(229,181,59,0.5)]"
                >
                  <span>Request a Social Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#social-framework"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-[#f4d26d] bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 hover:bg-[#e5b53b]/30 transition-all"
                >
                  <span>Explore Our Process</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================================
            INTERACTIVE 4-STAGE SOCIAL MEDIA OPERATING SYSTEM
           ===================================================================== */}
        <section
          id="social-framework"
          className="w-full bg-[#040d21] py-20 sm:py-24 lg:py-28 border-b border-white/10"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#00d4ff] mb-3">
                  OUR SOCIAL GROWTH FRAMEWORK
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  Four disciplined pillars behind every high-performing brand channel
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-sm">
                Select any stage below to review the deliverables and execution cadence we manage for your brand.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {SOCIAL_OPERATING_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const active = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`text-left p-6 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0b63f6] border-[#38bdf8]/60 text-white shadow-[0_12px_36px_-8px_rgba(11,99,246,0.55)]'
                        : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-bold tabular-nums tracking-wider ${
                          active ? 'text-white/90' : 'text-[#00d4ff]'
                        }`}
                      >
                        PILLAR {stage.step}
                      </span>
                      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-[#00d4ff]'}`} />
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">{stage.title}</h3>
                  </button>
                );
              })}
            </div>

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
                    Pillar {currentStage.step} Execution
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                    {currentStage.title}
                  </h3>
                  <p className="text-base text-slate-300 leading-relaxed mb-6">
                    {currentStage.summary}
                  </p>
                  <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#00d4ff]">
                    <TrendingUp className="w-4 h-4" />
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
            CRISP LIGHT CONTRAST SECTION: PLATFORMS & CAPABILITIES
           ===================================================================== */}
        <section className="w-full bg-white text-[#0f172a] py-20 sm:py-24 lg:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
                CHANNELS &amp; DELIVERABLES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Full-spectrum social presence tailored to your audience
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
              {CHANNEL_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-8 rounded-3xl bg-[#f8fafc] border border-slate-200 flex flex-col justify-between hover:border-[#0044ff]/50 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(0,68,255,0.2)] transition-all duration-300"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#020b1f] text-[#00d4ff] flex items-center justify-center mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0044ff] mb-2">
                        {cap.channel}
                      </p>
                      <h3 className="text-xl font-bold text-[#0f172a] mb-3">{cap.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {cap.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-200 text-xs font-bold text-[#020b1f]">
                      Focus: <span className="text-[#0044ff]">{cap.focus}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Action Bar */}
            <div className="rounded-3xl bg-[#020b1f] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d26d] mb-2">
                  ELEVATE YOUR BRAND PRESENCE
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  Ready to turn social engagement into lasting business growth?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your goals or download our company profile to explore how Techzconsult combines technology, strategy, and creative execution under one partner.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 text-[#020b1f] text-sm font-bold transition-all"
                >
                  <span>Start a Campaign</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 hover:bg-[#e5b53b]/30 text-[#f4d26d] text-sm font-semibold transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Company Profile (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
