import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  ShieldCheck,
  Target,
  Users,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { WHO_WE_ARE_IMAGE } from '@/lib/news-data';
import { SERVICES_LIST, INNOVATION_HUB_IMAGE, CONTACT_INFO } from '@/lib/services-data';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Engineering Precision',
    description:
      'We build systems meant to endure—prioritizing clean architecture, verifiable security, and measurable performance over shortcuts.',
  },
  {
    number: '02',
    title: 'Applied Innovation',
    description:
      'Powered by Z Innovation, we focus on practical artificial intelligence and modern engineering that move real business KPIs.',
  },
  {
    number: '03',
    title: 'People-First Enablement',
    description:
      'Technology only succeeds when teams master it. We invest heavily in corporate training and long-term capability transfer.',
  },
  {
    number: '04',
    title: 'Accountable Global Delivery',
    description:
      'Anchored in Sri Lanka and trusted worldwide, we operate with transparent communication, clear SLAs, and true ownership.',
  },
];

export default function WhoWeArePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative bg-[#020b1f] text-white py-20 sm:py-24 lg:py-28 overflow-hidden border-b border-white/10">
          <div
            className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[480px] rounded-full bg-radial from-[#0051ff]/25 via-[#002266]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#eab93c] mb-4">
                  WHO WE ARE · POWERED BY Z INNOVATION
                </p>
                <h1
                  className="text-4xl sm:text-5xl xl:text-[58px] font-semibold leading-[1.1] tracking-[-0.025em] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  Sri Lanka&apos;s Next Gen Technology Partner for Global Growth.
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-9 max-w-xl">
                  Techzconsult brings together technology, artificial intelligence, professional development, and business process expertise to help ambitious organizations build, innovate, and scale with confidence.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(229,181,59,0.45)]"
                  >
                    <span>Partner With Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/#about"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold text-[#f4d26d] bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 hover:bg-[#e5b53b]/30 transition-all"
                  >
                    <span>Explore Our 4 Services</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white/15">
                  <Image
                    src={WHO_WE_ARE_IMAGE}
                    alt="Techzconsult leadership and engineering team collaborating in Sri Lanka"
                    fill
                    className="object-cover"
                    priority
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020b1f]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-white/95">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <MapPin className="w-4 h-4 text-[#00d4ff]" />
                      Sri Lanka Engineering &amp; Innovation Hub
                    </span>
                    <span className="text-[#eab93c] font-bold">Powered by Z Innovation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Split */}
        <section className="w-full bg-[#f4f7fc] py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm hover:-translate-y-1 hover:border-[#0044ff]/40 hover:shadow-[0_24px_48px_-20px_rgba(0,68,255,0.18)] transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0044ff] flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b8860b] mb-2">
                  OUR MISSION
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mb-4">
                  Turning business ambitions into measurable technical &amp; operational progress.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We bridge the gap between strategy and execution—combining full-stack software engineering, applied AI systems, corporate upskilling, and managed business operations so organizations can innovate faster and operate leaner.
                </p>
              </div>

              <div className="bg-[#020b1f] text-white rounded-3xl p-8 sm:p-12 border border-[#0d2558] shadow-sm hover:-translate-y-1 hover:border-[#00d4ff]/40 hover:shadow-[0_24px_48px_-20px_rgba(0,212,255,0.22)] transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-[#0b63f6]/25 text-[#00d4ff] flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#eab93c] mb-2">
                  OUR VISION
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  Elevating Sri Lankan engineering excellence onto the global stage.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Rooted in Batticaloa and connected across Sri Lanka and international enterprise markets, we envision a future where Techzconsult stands as the premier partner for reliable AI, resilient digital platforms, and empowered technology teams.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values 4-Card Strip */}
        <section className="w-full bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
                HOW WE WORK
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] tracking-tight">
                Four principles behind every Techzconsult engagement
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.number}
                  className="group p-8 rounded-3xl bg-[#f8fafc] border border-slate-200/90 hover:bg-white hover:border-[#0044ff]/45 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-18px_rgba(0,68,255,0.18)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-4xl font-bold text-[#0033cc] group-hover:text-[#0055ff] transition-colors tabular-nums block mb-4">
                      {val.number}
                    </span>
                    <h3 className="text-xl font-bold text-[#0f172a] group-hover:text-[#0044ff] transition-colors mb-3">{val.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our 4 Practices + Sri Lanka Hub Showcase */}
        <section className="w-full bg-[#f4f7fc] py-20 sm:py-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                  <Image
                    src={INNOVATION_HUB_IMAGE}
                    alt="Techzconsult Global Delivery Architecture"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff]">
                  ONE UNIFIED PARTNER
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] tracking-tight">
                  Four integrated practices built to accelerate your roadmap
                </h2>
                <div className="space-y-3">
                  {SERVICES_LIST.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#0044ff] hover:translate-x-1 hover:shadow-[0_12px_28px_-14px_rgba(0,68,255,0.2)] transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#0044ff] shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#0f172a] group-hover:text-[#0044ff]">
                            {service.title}
                          </p>
                          <p className="text-xs text-slate-500">{service.shortTag}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0044ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0044ff]" />
                    {CONTACT_INFO.address}, {CONTACT_INFO.country}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#0044ff]" />
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
