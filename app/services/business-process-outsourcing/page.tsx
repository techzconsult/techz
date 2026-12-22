'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  ArrowRight,
  Briefcase,
  Users,
  Calculator,
  Headphones,
  ClipboardCheck,
  Laptop,
  CheckCircle2,
  Building2,
  MapPin,
  Send,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SERVICES_LIST } from '@/lib/services-data';

const BPO_PRACTICE_DOMAINS = [
  {
    id: 'business-development',
    name: 'Business Development & Sales Operations',
    icon: Briefcase,
    tagline: 'Pipeline Growth & Client Acquisition Support',
    summary:
      'Dedicated business development executives, lead generation specialists, CRM administrators, and proposal coordinators who expand your commercial reach with executive polish.',
    roles: [
      'Business Development Representatives & Outbound Specialists',
      'Client Account Coordinators & Relationship Managers',
      'Market Research, Lead Qualification & CRM Analysts',
      'Proposal, Tender & Commercial Documentation Support',
    ],
  },
  {
    id: 'human-resources',
    name: 'Human Resources & Talent Operations',
    icon: Users,
    tagline: 'Recruitment, People Operations & HR Administration',
    summary:
      'End-to-end human resource outsourcing covering talent sourcing, candidate screening, employee onboarding, payroll administration, and HR compliance coordination.',
    roles: [
      'Talent Acquisition & Candidate Sourcing Specialists',
      'HR Coordinators & Employee Onboarding Administrators',
      'Attendance, Leave & Payroll Support Executives',
      'Learning Coordination & HR Documentation Analysts',
    ],
  },
  {
    id: 'finance-admin',
    name: 'Finance, Accounting & Administration',
    icon: Calculator,
    tagline: 'Structured Back-Office & Financial Accuracy',
    summary:
      'Dependable financial and administrative professionals managing accounts payable/receivable, bookkeeping, invoicing, vendor reconciliation, and executive assistance.',
    roles: [
      'Bookkeeping, Accounts Payable & Receivable Specialists',
      'Invoice Processing & Bank Reconciliation Analysts',
      'Executive Virtual Assistants & Scheduling Coordinators',
      'Procurement, Vendor & Compliance Administration Staff',
    ],
  },
  {
    id: 'customer-experience',
    name: 'Customer Experience & Multi-Channel Support',
    icon: Headphones,
    tagline: 'Professional Client Care Across Every Channel',
    summary:
      'Articulate, customer-focused teams trained in empathy, resolution discipline, and brand representation across voice, email, live chat, and CRM service desks.',
    roles: [
      'Dedicated Customer Support & Client Care Executives',
      'Order Management & Escalation Resolution Specialists',
      'Multi-Channel Chat, Email & Helpdesk Representatives',
      'Customer Feedback & Service Quality Analysts',
    ],
  },
  {
    id: 'operations-supply',
    name: 'Operations, Logistics & Compliance Coordination',
    icon: ClipboardCheck,
    tagline: 'Process Continuity & Documentation Governance',
    summary:
      'Methodical operational coordinators supporting supply chain scheduling, shipment tracking, quality auditing, legal documentation preparation, and reporting.',
    roles: [
      'Logistics, Dispatch & Inventory Tracking Coordinators',
      'Document Verification, KYC & Audit Support Staff',
      'Data Management, Reporting & MIS Specialists',
      'Contract & Operational Compliance Assistants',
    ],
  },
  {
    id: 'digital-it',
    name: 'Digital, Marketing & Technical Operations',
    icon: Laptop,
    tagline: 'Creative, Digital & IT Support Functions',
    summary:
      'Skilled digital coordinators, social media and content managers, QA analysts, and IT helpdesk personnel ready to integrate seamlessly into your modern workflows.',
    roles: [
      'Digital Marketing, Content & Social Media Coordinators',
      'Graphic Production & Brand Collateral Support',
      'IT Service Desk & Application Support Analysts',
      'Quality Assurance & Process Testing Specialists',
    ],
  },
];

const WORK_TYPES = ['Onsite', 'Hybrid', 'Remote'] as const;
type WorkType = (typeof WORK_TYPES)[number];

export default function BusinessProcessOutsourcingPage() {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const service = SERVICES_LIST[3];
  const activeDomain = BPO_PRACTICE_DOMAINS[activeDomainIdx];
  const ActiveDomainIcon = activeDomain.icon;

  const [formState, setFormState] = useState({
    companyName: '',
    companyEmail: '',
    position: '',
    workType: 'Remote' as WorkType,
    compensation: '',
    hoursPerWeek: '',
    requirements: '',
    responsibilities: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/bpo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to submit your requirement. Please check all fields.');
      } else {
        setSubmittedRef(data.referenceId || 'BPO-CONFIRMED');
      }
    } catch {
      setErrorMsg('Network error while submitting your BPO inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
      <SiteHeader />

      <main className="flex-1">
        {/* =====================================================================
            HERO: EXECUTIVE MULTI-DOMAIN BPO (ZERO STATISTIC FIGURES)
           ===================================================================== */}
        <section className="relative w-full bg-[#020b1f] text-white border-b border-white/10 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-28 right-0 w-[620px] h-[480px] rounded-full bg-radial from-[#0055ff]/25 via-[#c8931a]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 pt-14 pb-20 lg:py-24">
            {/* Breadcrumb (No /services overview link) */}
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-8">
              <Link href="/" className="hover:text-[#f4d26d] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#f4d26d] font-semibold">Business Process Outsourcing</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2.5 text-[#f4d26d] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                  <Layers className="w-4 h-4" />
                  <span>Full-Spectrum Enterprise Outsourcing</span>
                </div>

                <h1
                  className="text-4xl sm:text-5xl xl:text-[56px] font-semibold leading-[1.09] tracking-[-0.025em] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  Strategic Business Process Outsourcing across every department.
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-9 max-w-xl">
                  Techzconsult goes far beyond IT and technical outsourcing. We build dedicated, professionally governed talent across{' '}
                  <span className="text-white font-semibold">
                    Business Development, Human Resources, Finance, Customer Operations, Administration, and Digital functions
                  </span>{' '}
                  — structured seamlessly for onsite, hybrid, or remote collaboration.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#bpo-requirement-form"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(229,181,59,0.5)]"
                  >
                    <span>Submit Staffing Requirements</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#bpo-domains"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-[#f4d26d] bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 hover:bg-[#e5b53b]/30 transition-all"
                  >
                    <span>Explore Service Domains</span>
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                    priority
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-xs text-white/95">
                    <span className="font-semibold">
                      Business Development · HR · Finance · Customer Care · Admin
                    </span>
                    <span className="text-[#f4d26d] font-bold">Onsite · Hybrid · Remote</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Clean Qualitative Pillars Strip (NO Statistic Figures) */}
            <div className="mt-14 pt-10 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Multi-Function Coverage',
                  detail: 'From Business Development and HR to Finance, Administration, and Operations.',
                  icon: Building2,
                },
                {
                  title: 'Flexible Work Models',
                  detail: 'Engage professionals onsite, in hybrid arrangements, or fully remote.',
                  icon: MapPin,
                },
                {
                  title: 'Vetted Talent Governance',
                  detail: 'Structured screening, role alignment, and dedicated management oversight.',
                  icon: ShieldCheck,
                },
                {
                  title: 'Cultural Alignment',
                  detail: 'Professionals trained to integrate cleanly with your brand and communication standards.',
                  icon: HeartHandshake,
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group space-y-2 p-4 -m-4 rounded-2xl hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <div className="flex items-center gap-2.5 text-[#f4d26d]">
                      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <h2 className="text-base font-semibold text-white">{pillar.title}</h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            MULTI-DOMAIN BPO PRACTICE EXPLORER (6 CORE BUSINESS FUNCTIONS)
           ===================================================================== */}
        <section
          id="bpo-domains"
          className="w-full bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200/80"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b47d0f] mb-3">
                BREADTH OF CAPABILITIES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#020b1f] tracking-tight mb-4">
                Wide-spectrum business functions managed with executive precision
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you are expanding commercial pipelines, strengthening human resources, streamlining finance, or elevating customer care, explore how Techzconsult staffs and manages every department.
              </p>
            </div>

            {/* 6 Domain Selector Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-10">
              {BPO_PRACTICE_DOMAINS.map((domain, idx) => {
                const Icon = domain.icon;
                const active = activeDomainIdx === idx;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveDomainIdx(idx)}
                    className={`group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-4 ${
                      active
                        ? 'bg-[#020b1f] text-white border-[#020b1f] shadow-lg -translate-y-0.5'
                        : 'bg-[#f8fafc] text-[#081226] border-slate-200 hover:border-[#0044ff]/60 hover:bg-white hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(0,68,255,0.2)]'
                    }`}
                  >
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-gradient-to-br from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f]'
                          : 'bg-white border border-slate-200 text-[#0044ff]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-snug">{domain.name}</p>
                      <p
                        className={`text-xs mt-0.5 truncate ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {domain.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Domain Deep-Dive Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="rounded-3xl border border-slate-200 bg-[#f5f8fd] p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#020b1f] text-[#f4d26d] flex items-center justify-center">
                    <ActiveDomainIcon className="w-7 h-7" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff]">
                    {activeDomain.tagline}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#020b1f]">
                    {activeDomain.name}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {activeDomain.summary}
                  </p>
                  <div className="pt-2">
                    <a
                      href="#bpo-requirement-form"
                      onClick={() =>
                        setFormState((prev) => ({
                          ...prev,
                          position: prev.position || activeDomain.name,
                        }))
                      }
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_8px_22px_-6px_rgba(200,147,26,0.45)]"
                    >
                      <span>Request Talent in This Function</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b47d0f] mb-5">
                    Representative Outsourced Roles
                  </p>
                  <ul className="space-y-4">
                    {activeDomain.roles.map((role) => (
                      <li
                        key={role}
                        className="flex items-start gap-3 text-sm sm:text-base font-medium text-slate-800"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#0044ff] shrink-0 mt-0.5" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =====================================================================
            SPECIAL BPO CLIENT REQUIREMENT FORM
            Fields: Company Name, Company Email, Requirements, Position,
            Responsibilities, Work Type (Onsite/Hybrid/Remote), Compensation,
            Hours of Work per Week
           ===================================================================== */}
        <section
          id="bpo-requirement-form"
          className="relative w-full bg-[#020b1f] text-white py-20 sm:py-24 lg:py-28 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -bottom-32 left-0 w-[560px] h-[460px] rounded-full bg-radial from-[#0051ff]/20 via-[#c8931a]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Advisory Guidance Column */}
              <div className="lg:col-span-4 space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f4d26d]">
                  TAILORED BPO BRIEF
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-white leading-[1.15] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Tell us the exact role and operational structure you need.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Complete this dedicated BPO specification form with your role profile, work arrangement, compensation range, and weekly hours. Our outsourcing specialists will review your brief and prepare a tailored talent and governance proposal.
                </p>

                <div className="space-y-4 pt-4 border-t border-white/15">
                  {[
                    'Business Development, HR, Finance, Customer Care & more',
                    'Flexible Onsite, Hybrid, or Remote placement',
                    'Confidential handling under Sri Lankan PDPA compliance',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#f4d26d] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Dedicated BPO Form Card */}
              <div className="lg:col-span-8 bg-white text-[#081226] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-2xl border border-slate-200">
                {submittedRef ? (
                  <div className="py-10 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-amber-50 border border-[#e5b53b] text-[#b47d0f] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47d0f]">
                      REFERENCE ID: {submittedRef}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#020b1f]">
                      BPO Requirement Brief Received
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-[#020b1f]">{formState.companyName}</span>. Our BPO advisory team has logged your{' '}
                      <span className="font-semibold text-[#0044ff]">{formState.workType}</span> requirement for{' '}
                      <span className="font-semibold text-[#020b1f]">{formState.position}</span> and will respond to{' '}
                      <span className="font-semibold text-[#0044ff]">{formState.companyEmail}</span> promptly.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setFormState({
                            companyName: '',
                            companyEmail: '',
                            position: '',
                            workType: 'Remote',
                            compensation: '',
                            hoursPerWeek: '',
                            requirements: '',
                            responsibilities: '',
                          });
                        }}
                        className="px-7 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all cursor-pointer"
                      >
                        Submit Another Requirement
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="pb-4 border-b border-slate-200">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#020b1f]">
                        Business Process Outsourcing Requirement Form
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        All fields marked with * are required for an accurate staffing proposal.
                      </p>
                    </div>

                    {errorMsg && (
                      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-medium">
                        {errorMsg}
                      </div>
                    )}

                    {/* Row 1: Company Name & Company Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="bpo-companyName"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Company Name *
                        </label>
                        <input
                          id="bpo-companyName"
                          type="text"
                          required
                          value={formState.companyName}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, companyName: e.target.value }))
                          }
                          placeholder="e.g. Horizon Holdings (Pvt) Ltd"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bpo-companyEmail"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Company Email *
                        </label>
                        <input
                          id="bpo-companyEmail"
                          type="email"
                          required
                          value={formState.companyEmail}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, companyEmail: e.target.value }))
                          }
                          placeholder="hiring@company.com"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Row 2: Position & Work Type Selector */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="bpo-position"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Position / Role Title *
                        </label>
                        <input
                          id="bpo-position"
                          type="text"
                          required
                          value={formState.position}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, position: e.target.value }))
                          }
                          placeholder="e.g. Business Development Executive, HR Coordinator"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                          Work Type *
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {WORK_TYPES.map((type) => {
                            const selected = formState.workType === type;
                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setFormState((p) => ({ ...p, workType: type }))}
                                className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] border-[#c8931a] shadow-sm'
                                    : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-[#0044ff]'
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Compensation & Hours of Work per Week */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="bpo-compensation"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Compensation / Budget Range *
                        </label>
                        <input
                          id="bpo-compensation"
                          type="text"
                          required
                          value={formState.compensation}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, compensation: e.target.value }))
                          }
                          placeholder="e.g. LKR / USD monthly or hourly budget"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bpo-hours"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Hours of Work per Week *
                        </label>
                        <input
                          id="bpo-hours"
                          type="text"
                          required
                          value={formState.hoursPerWeek}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, hoursPerWeek: e.target.value }))
                          }
                          placeholder="e.g. Full-time / Part-time weekly hours & timezone"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Row 4: Requirements */}
                    <div>
                      <label
                        htmlFor="bpo-requirements"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Requirements (Skills, Experience &amp; Qualifications) *
                      </label>
                      <textarea
                        id="bpo-requirements"
                        rows={3}
                        required
                        value={formState.requirements}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, requirements: e.target.value }))
                        }
                        placeholder="Describe required qualifications, industry experience, language proficiency, tools, or certifications..."
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all resize-y"
                      />
                    </div>

                    {/* Row 5: Responsibilities */}
                    <div>
                      <label
                        htmlFor="bpo-responsibilities"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Key Responsibilities *
                      </label>
                      <textarea
                        id="bpo-responsibilities"
                        rows={4}
                        required
                        value={formState.responsibilities}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, responsibilities: e.target.value }))
                        }
                        placeholder="Outline day-to-day duties, deliverables, reporting cadence, and team collaboration expectations..."
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all resize-y"
                      />
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        By submitting, you agree to our{' '}
                        <Link href="/privacy-policy" className="text-[#0044ff] hover:underline">
                          Privacy Policy
                        </Link>
                        .
                      </p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 active:scale-[0.99] disabled:opacity-60 transition-all shadow-[0_10px_28px_-6px_rgba(200,147,26,0.5)] cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>{submitting ? 'Submitting Brief...' : 'Submit BPO Requirement'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Cross-Service Navigation */}
        <section className="w-full bg-white py-16 border-t border-slate-200">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 mb-1">
                EXPLORE MORE PRACTICES
              </p>
              <p className="text-xl font-bold text-[#020b1f]">
                Pair your operations team with Full Stack or AI Engineering.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services/full-stack-engineering"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all"
              >
                <span>Full Stack Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/corporate-training-development"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a]/18 via-[#e5b53b]/22 to-[#f4d26d]/18 backdrop-blur-md border border-[#c8931a]/50 hover:bg-[#e5b53b]/30 transition-all"
              >
                <span>10X Leadership Academy</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
