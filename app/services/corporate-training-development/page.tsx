'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  ArrowRight,
  Users,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Award,
  MessageSquareHeart,
  Target,
  Briefcase,
  Compass,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SERVICES_LIST, INNOVATION_HUB_IMAGE } from '@/lib/services-data';
import { WHO_WE_ARE_IMAGE } from '@/lib/news-data';

const PSYCHOLOGICAL_SAFETY_OUTCOMES = [
  'Understand the importance of psychological safety in the workplace.',
  'Recognise the four stages of psychological safety.',
  'Demonstrate leadership behaviours that build trust and openness.',
  'Develop stronger, more collaborative and inclusive teams.',
  'Encourage open communication, constructive feedback and healthy disagreements.',
  'Identify and overcome barriers that prevent employees from speaking up.',
  'Promote a workplace culture that supports learning, innovation and accountability.',
  'Apply practical strategies to strengthen psychological safety within their organisations.',
];

const PSYCHOLOGICAL_SAFETY_AREAS = [
  'Psychological Safety in Leadership',
  'Building Trust and High-Performing Teams',
  'Open Communication and Employee Voice',
  'Creating a Speak-Up Culture',
  'Learning from Mistakes Without Blame',
  'Psychological Safety and Organisational Performance',
];

const TENX_PROGRAMMES = [
  {
    id: 'leadership-excellence',
    number: '01',
    shortName: 'Leadership Excellence',
    title: 'Leadership Excellence: From Managing People to Leading Performance',
    audience: 'Managers and senior leaders',
    focus:
      'Developing effective leaders who can inspire people, improve performance and achieve organisational goals.',
    icon: Compass,
    photo: WHO_WE_ARE_IMAGE,
    photoAlt: 'Senior leaders collaborating on business performance and leadership strategy',
    photoCaption: 'Empowering managers to inspire ownership and lead organisational results',
    isSignature: false,
    outcomes: [
      'Understand the difference between leadership and management.',
      'Apply appropriate leadership styles to different workplace situations.',
      'Build trust, accountability and ownership within teams.',
      'Improve delegation, decision-making and problem-solving.',
      'Motivate employees and manage performance effectively.',
    ],
  },
  {
    id: 'psychological-safety',
    number: '02',
    shortName: 'Psychological Safety',
    title: 'Psychological Safety at Work: Building Trust and a Speak-Up Culture',
    audience: 'Leaders, HR and all employees',
    focus:
      'Creating workplaces where employees feel safe to express ideas, raise concerns, challenge decisions and learn from mistakes.',
    icon: ShieldCheck,
    photo: SERVICES_LIST[2].image,
    photoAlt: 'Corporate team participating in a psychological safety workshop',
    photoCaption: 'Signature Programme under 10X Leadership Academy',
    isSignature: true,
    outcomes: [
      'Understand the importance of psychological safety at work.',
      'Recognise leadership behaviours that build or undermine trust.',
      'Encourage open communication and employee participation.',
      'Manage disagreements and feedback constructively.',
      'Develop practical strategies to establish a speak-up culture.',
    ],
  },
  {
    id: 'emotional-intelligence',
    number: '03',
    shortName: 'Emotional Intelligence',
    title: 'Emotional Intelligence and Workplace Communication',
    audience: 'All employees and managers',
    focus:
      'Strengthening emotional intelligence, interpersonal relationships and professional communication.',
    icon: MessageSquareHeart,
    photo: INNOVATION_HUB_IMAGE,
    photoAlt: 'Modern corporate setting focused on workplace empathy and communication',
    photoCaption: 'Building empathy, active listening, and constructive workplace dialogue',
    isSignature: false,
    outcomes: [
      'Understand the importance of emotional intelligence in professional relationships.',
      'Recognise and manage their emotions effectively.',
      'Demonstrate empathy and understand different perspectives.',
      'Apply active listening and effective communication techniques.',
      'Manage workplace conflicts and difficult conversations constructively.',
    ],
  },
  {
    id: 'customer-excellence',
    number: '04',
    shortName: 'Customer Excellence',
    title: 'Customer Excellence: Creating Exceptional Customer Experiences',
    audience: 'Frontline and customer-facing staff',
    focus:
      "Improving customer satisfaction, service quality and customer loyalty in Sri Lanka's competitive business environment.",
    icon: HeartHandshake,
    photo: SERVICES_LIST[3].image,
    photoAlt: 'Frontline business professionals delivering high-touch customer service',
    photoCaption: "Elevating service quality across Sri Lanka's competitive business landscape",
    isSignature: false,
    outcomes: [
      'Understand customer expectations and changing service demands.',
      'Demonstrate professional customer engagement skills.',
      'Handle customer complaints and difficult situations effectively.',
      'Apply effective communication and problem-solving techniques.',
      'Develop a customer-focused mindset that supports customer loyalty.',
    ],
  },
  {
    id: 'high-performance-teams',
    number: '05',
    shortName: 'High-Performance Teams',
    title: 'High-Performance Teams: Collaboration, Accountability and Results',
    audience: 'Team leaders and employees',
    focus:
      'Developing collaborative teams that take ownership, overcome workplace challenges and achieve shared objectives.',
    icon: Target,
    photo: SERVICES_LIST[0].image,
    photoAlt: 'Collaborative business team aligning around shared goals and accountability',
    photoCaption: 'Strengthening team cohesion, ownership, and collective execution',
    isSignature: false,
    outcomes: [
      'Understand the characteristics of high-performing teams.',
      'Identify individual roles, responsibilities and team expectations.',
      'Strengthen collaboration, trust and workplace relationships.',
      'Manage team conflicts and differences constructively.',
      'Improve accountability, ownership and collective performance.',
    ],
  },
];

const AUDIENCE_MATRIX = [
  { programme: 'Leadership Excellence', audience: 'Managers and senior leaders' },
  { programme: 'Psychological Safety', audience: 'Leaders, HR and all employees' },
  { programme: 'Emotional Intelligence', audience: 'All employees and managers' },
  { programme: 'Customer Excellence', audience: 'Frontline and customer-facing staff' },
  { programme: 'High-Performance Teams', audience: 'Team leaders and employees' },
];

export default function CorporateTrainingPage() {
  const [selectedIdx, setSelectedIdx] = useState(1); // Highlight Signature Programme first
  const service = SERVICES_LIST[2];
  const activeProgramme = TENX_PROGRAMMES[selectedIdx];
  const ActiveIcon = activeProgramme.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <SiteHeader />

      <main className="flex-1">
        {/* =====================================================================
            HERO: 10X LEADERSHIP ACADEMY & BUSINESS DEVELOPMENT MASTHEAD
           ===================================================================== */}
        <section className="relative w-full bg-[#f8fafc] border-b border-slate-200/80 pt-12 sm:pt-18 pb-20 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[360px] rounded-full bg-radial from-[#e5b53b]/15 via-[#0044ff]/8 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            {/* Breadcrumb (No /services overview link) */}
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500 mb-8">
              <Link href="/" className="hover:text-[#0044ff] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#0044ff] font-semibold">
                Corporate Training &amp; Development
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center max-w-4xl mx-auto mb-12"
            >
              <div className="inline-flex items-center gap-2 text-[#b47d0f] text-xs font-bold uppercase tracking-[0.22em] mb-4">
                <GraduationCap className="w-4 h-4" />
                <span>10X Leadership Academy · Business &amp; People Development</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[60px] font-bold text-[#020b1f] leading-[1.08] tracking-[-0.03em] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Develop People. Elevate Performance.{' '}
                <span className="bg-gradient-to-r from-[#0033ff] via-[#0066ff] to-[#00a6ff] bg-clip-text text-transparent">
                  Create 10X Results.
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mb-9">
                Business development starts with empowered people. Techzconsult&apos;s{' '}
                <span className="font-semibold text-[#020b1f]">10X Leadership Academy</span>{' '}
                equips business owners, executives, managers, HR professionals, and teams with practical leadership, workplace culture, communication, and customer excellence programmes.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_12px_28px_-6px_rgba(200,147,26,0.5)]"
                >
                  <span>Book a Corporate Programme</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#signature-programme"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a]/18 via-[#e5b53b]/22 to-[#f4d26d]/18 backdrop-blur-md border border-[#c8931a]/50 hover:bg-[#e5b53b]/30 transition-all"
                >
                  <BookOpen className="w-4 h-4 text-[#b47d0f]" />
                  <span>Explore Signature Programmes</span>
                </a>
              </div>
            </motion.div>

            {/* Wide Editorial Academy Photography Frame */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-[#020b1f]"
            >
              <div className="relative w-full aspect-[16/7.8]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover"
                  priority
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/85 via-[#020b1f]/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d26d] mb-1">
                      10X LEADERSHIP ACADEMY · SRI LANKA
                    </p>
                    <p className="text-lg sm:text-2xl font-semibold">
                      Interactive discussions, workplace scenarios, self-reflection &amp; actionable learning.
                    </p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-[#f4d26d]">
                    Leadership | Teams | Organisations
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================================
            FLAGSHIP SIGNATURE PROGRAMME SPOTLIGHT:
            PSYCHOLOGICAL SAFETY IN THE WORKPLACE
           ===================================================================== */}
        <section
          id="signature-programme"
          className="relative w-full bg-[#020b1f] text-white py-20 sm:py-24 lg:py-28 border-b border-white/10 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[520px] rounded-full bg-radial from-[#0055ff]/25 via-[#c8931a]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            {/* Spotlight Masthead */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#f4d26d] mb-4">
                  <Award className="w-4 h-4" />
                  <span>FLAGSHIP SIGNATURE PROGRAMME · 10X LEADERSHIP ACADEMY</span>
                </div>

                <h2
                  className="text-3xl sm:text-5xl font-bold text-white leading-[1.1] tracking-[-0.025em] mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  PSYCHOLOGICAL SAFETY IN THE WORKPLACE
                </h2>

                <p className="text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#00d4ff] mb-5">
                  Leadership &nbsp;|&nbsp; Teams &nbsp;|&nbsp; Organisations
                </p>

                <p className="text-xl sm:text-2xl font-medium text-[#f4d26d] mb-6">
                  Creating Trust. Encouraging Openness. Elevating Performance.
                </p>

                <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.05] backdrop-blur-md border border-white/12">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00d4ff] mb-2.5">
                    Programme Overview
                  </p>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    A practical and engaging training programme designed to help leaders and teams build trust, encourage open communication, overcome the fear of speaking up and create a positive workplace culture where people feel valued, respected and empowered to perform.
                  </p>
                </div>
              </div>

              {/* Right Column: Who Should Attend + Training Approach + Editorial Photo */}
              <div className="lg:col-span-5 space-y-5">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                  <Image
                    src={WHO_WE_ARE_IMAGE}
                    alt="Executive leaders building psychological safety and open communication"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/80 via-transparent to-transparent" />
                  <p className="absolute bottom-3.5 left-4 right-4 text-xs font-semibold text-[#f4d26d]">
                    Psychological Safety · Flagship 10X Leadership Academy Programme
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#071530]/90 border border-white/12 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f4d26d] mb-1.5">
                      <Users className="w-4 h-4" />
                      <span>Who Should Attend?</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      Business owners, CEOs, senior leaders, managers, HR professionals, team leaders and employees.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#00d4ff] mb-1.5">
                      <Briefcase className="w-4 h-4" />
                      <span>Training Approach</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      Interactive discussions, practical activities, workplace scenarios, self-reflection and actionable learning.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Learning Outcomes (1-8) + Key Training Areas (6 Pillars) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* 8 Learning Outcomes */}
              <div className="lg:col-span-7 rounded-3xl bg-[#06132b] border border-white/12 p-7 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d26d] mb-2">
                  LEARNING OUTCOMES
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                  By the end of this programme, participants will be able to:
                </h3>

                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PSYCHOLOGICAL_SAFETY_OUTCOMES.map((outcome, idx) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-[#f4d26d]/40 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-slate-200 leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 6 Key Training Areas */}
              <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#0a1d42] to-[#06132b] border border-[#0077ff]/35 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00d4ff] mb-2">
                    CORE CURRICULUM
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                    Key Training Areas
                  </h3>

                  <ul className="space-y-3.5 mb-8">
                    {PSYCHOLOGICAL_SAFETY_AREAS.map((area) => (
                      <li
                        key={area}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-white"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#f4d26d] shrink-0" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(229,181,59,0.5)]"
                >
                  <span>Bring Psychological Safety to Your Organisation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            10X LEADERSHIP ACADEMY — ALL 5 SIGNATURE PROGRAMMES EXPLORER
           ===================================================================== */}
        <section
          id="academy-programmes"
          className="w-full bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200/80"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b47d0f] mb-3">
                  10X LEADERSHIP ACADEMY CURRICULUM
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#020b1f] tracking-tight mb-3">
                  Five Core Business &amp; Leadership Programmes
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Select any programme below to review its strategic focus, target corporate audience, and detailed participant learning outcomes.
                </p>
              </div>
            </div>

            {/* Interactive 5-Programme Pill Tabs */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-10"
              role="tablist"
              aria-label="10X Leadership Academy Programmes"
            >
              {TENX_PROGRAMMES.map((prog, idx) => {
                const active = selectedIdx === idx;
                const Icon = prog.icon;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIdx(idx)}
                    className={`group text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3 ${
                      active
                        ? 'bg-[#020b1f] text-white border-[#020b1f] shadow-[0_14px_30px_-10px_rgba(2,11,31,0.45)] -translate-y-0.5'
                        : 'bg-[#f8fafc] text-[#081226] border-slate-200 hover:border-[#0044ff]/60 hover:bg-white hover:-translate-y-1 hover:shadow-[0_12px_28px_-14px_rgba(0,68,255,0.22)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          active ? 'text-[#f4d26d]' : 'text-[#0044ff]'
                        }`}
                      >
                        {prog.number}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${active ? 'text-[#00d4ff]' : 'text-slate-500'}`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-snug">{prog.shortName}</p>
                      {prog.isSignature && (
                        <span
                          className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-wider ${
                            active ? 'text-[#f4d26d]' : 'text-[#b47d0f]'
                          }`}
                        >
                          Signature Programme
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Programme Detail Showcase */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProgramme.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
              >
                {/* Left Executive Summary + Framed Photo */}
                <div className="lg:col-span-5 bg-[#020b1f] text-white rounded-3xl overflow-hidden flex flex-col justify-between border border-[#0d2558] shadow-xl">
                  <div className="p-8 sm:p-10 pb-6">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f4d26d]">
                        <ActiveIcon className="w-4 h-4" />
                        Programme {activeProgramme.number}
                      </span>
                      {activeProgramme.isSignature && (
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f]">
                          Signature
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold leading-snug mb-4">
                      {activeProgramme.title}
                    </h3>

                    <div className="mb-6">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#00d4ff] mb-1.5">
                        Programme Focus
                      </p>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {activeProgramme.focus}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/15 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Primary Corporate Audience
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {activeProgramme.audience}
                      </p>
                    </div>
                  </div>

                  {/* Framed Contextual Photo (No Syllabus PDF button) */}
                  <div className="px-6 pb-6">
                    <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/15">
                      <Image
                        src={activeProgramme.photo}
                        alt={activeProgramme.photoAlt}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/85 via-transparent to-transparent" />
                      <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#f4d26d]">
                        {activeProgramme.photoCaption}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Learning Outcomes Breakdown */}
                <div className="lg:col-span-7 bg-[#f8fafc] rounded-3xl p-8 sm:p-10 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0044ff] mb-3">
                      <Award className="w-4 h-4" />
                      <span>PARTICIPANT LEARNING OUTCOMES</span>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold text-[#020b1f] mb-6">
                      Participants will be able to:
                    </h4>

                    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                      {activeProgramme.outcomes.map((item, idx) => (
                        <div key={item} className="py-4 sm:py-5 flex items-start gap-4">
                          <span className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-[#0044ff] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums shadow-xs">
                            0{idx + 1}
                          </span>
                          <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed pt-1">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Customisable for half-day, full-day, or multi-session corporate cohorts.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_8px_20px_-6px_rgba(200,147,26,0.45)]"
                    >
                      <span>Enquire About This Programme</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =====================================================================
            PROGRAMME & PRIMARY CORPORATE AUDIENCE MATRIX TABLE
           ===================================================================== */}
        <section className="w-full bg-[#f4f7fc] py-20 sm:py-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47d0f] mb-3">
                PROGRAMME DIRECTORY
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#020b1f] tracking-tight">
                10X Leadership Academy Audience Matrix
              </h2>
            </div>

            <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm mb-16">
              <div className="grid grid-cols-12 bg-[#020b1f] text-white text-xs font-bold uppercase tracking-[0.18em]">
                <div className="col-span-5 sm:col-span-5 px-6 sm:px-8 py-4">Programme</div>
                <div className="col-span-7 sm:col-span-7 px-6 sm:px-8 py-4 border-l border-white/10 text-[#f4d26d]">
                  Primary Corporate Audience
                </div>
              </div>
              <div className="divide-y divide-slate-200">
                {AUDIENCE_MATRIX.map((row, idx) => (
                  <div
                    key={row.programme}
                    onClick={() => setSelectedIdx(idx)}
                    className="grid grid-cols-12 items-center hover:bg-blue-50/40 transition-colors cursor-pointer"
                  >
                    <div className="col-span-5 sm:col-span-5 px-6 sm:px-8 py-5 font-bold text-sm sm:text-base text-[#020b1f] flex items-center gap-3">
                      <span className="text-xs font-bold text-[#0044ff] tabular-nums hidden sm:inline">
                        0{idx + 1}
                      </span>
                      <span>{row.programme}</span>
                    </div>
                    <div className="col-span-7 sm:col-span-7 px-6 sm:px-8 py-5 border-l border-slate-200 text-sm sm:text-base text-slate-700">
                      {row.audience}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Cross-Service Callout */}
            <div className="flex flex-wrap items-center justify-between gap-6 pt-10 border-t border-slate-200">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">
                  CONTINUE EXPLORING
                </p>
                <p className="text-xl font-bold text-[#020b1f]">
                  Next Practice: Business Process Outsourcing
                </p>
              </div>
              <Link
                href="/services/business-process-outsourcing"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_8px_22px_-6px_rgba(200,147,26,0.45)]"
              >
                <span>Explore BPO Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
