import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone, Mail, Linkedin, Instagram, Facebook } from 'lucide-react';
import whiteLogo from '@/public/assets/aistudio/techz_consult_white_transparent_9484d212.png';
import { SERVICES_LIST, CONTACT_INFO } from '@/lib/services-data';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/techzconsult',
    icon: Linkedin,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/techzconsult/',
    icon: Instagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/techzconsult',
    icon: Facebook,
  },
];

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#030914] text-white border-t border-white/10">
      {/* TOP HALF OF FOOTER */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-white/10">
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 xl:p-20 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.12] text-white mb-5 max-w-md">
              Ready to Transform Your Business?
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md mb-8">
              Partner with Techzconsult to engineer modern digital products, deploy enterprise AI, develop 10X leadership teams, and scale your business operations globally.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/45 text-[#030914] text-xs sm:text-sm font-bold hover:brightness-105 transition-all shadow-[0_8px_24px_-6px_rgba(229,181,59,0.5)]"
              >
                <span>Get Started Today</span>
                <span className="w-8 h-8 rounded-full bg-[#030914] text-[#f4d26d] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/#about"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-gradient-to-r from-[#c8931a]/20 via-[#e5b53b]/20 to-[#f4d26d]/15 backdrop-blur-md border border-[#e5b53b]/55 text-[#f4d26d] text-xs sm:text-sm font-semibold hover:bg-[#e5b53b]/30 transition-all"
              >
                <span>Our Core Pillars</span>
                <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#030914] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-4">
            <span>Tailored Architecture</span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span>10X Leadership Academy</span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span>Global Delivery</span>
          </div>
        </div>

        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 xl:p-20 relative overflow-hidden flex flex-col justify-between min-h-[340px]">
          <div className="self-end relative w-52 h-44 sm:w-64 sm:h-48 opacity-95">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0044ff]/25 via-[#00d4ff]/15 to-transparent rounded-tl-[48px] rounded-br-[48px] border border-white/15 backdrop-blur-md overflow-hidden flex items-center justify-center p-6">
              <div className="relative w-full h-24">
                <Image
                  src={whiteLogo}
                  alt="Techzconsult White Logo"
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-white mb-3">
              Dedicated Support
            </h3>
            <p className="text-sm sm:text-base text-slate-400 max-w-sm leading-relaxed">
              Available to support your engineering, AI infrastructure, corporate leadership development, and multi-function business process operations.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM HALF OF FOOTER */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 border-b border-white/10">
        <div className="md:col-span-3 p-8 sm:p-12 lg:px-16 border-b md:border-b-0 md:border-r border-white/10">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">
            Our Services
          </p>
          <ul className="space-y-3.5 text-sm text-slate-300">
            {SERVICES_LIST.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 p-8 sm:p-12 lg:px-16 border-b md:border-b-0 md:border-r border-white/10">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">
            Company &amp; Legal
          </p>
          <ul className="space-y-3.5 text-sm text-slate-300">
            <li>
              <Link href="/" className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link href="/who-we-are" className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                Who We Are
              </Link>
            </li>
            <li>
              <Link href="/news" className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                News &amp; Insights
              </Link>
            </li>
            <li>
              <Link href="/contact" className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                Contact Us
              </Link>
            </li>
            <li className="pt-2 border-t border-white/10">
              <Link href="/privacy-policy" className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="inline-block hover:text-[#f4d26d] hover:translate-x-1 transition-all duration-200">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-6 p-8 sm:p-12 lg:px-16 flex flex-col justify-between">
          <div>
            <div className="relative w-36 h-12 mb-6">
              <Image
                src={whiteLogo}
                alt="Techzconsult"
                fill
                className="object-contain object-left"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-5">
              Contact Us — {CONTACT_INFO.country}
            </p>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#f4d26d] shrink-0 mt-1" />
                <span>
                  {CONTACT_INFO.address}, {CONTACT_INFO.country}
                </span>
              </li>
              <li className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-[#f4d26d] shrink-0" />
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="hover:text-[#f4d26d] transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-[#f4d26d] shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#f4d26d] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>

            {/* Follow Us Social Media Links */}
            <div className="mt-8 pt-7 border-t border-white/10">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Follow Techzconsult
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Techzconsult on ${social.name}`}
                      className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/12 text-slate-200 hover:bg-white/[0.12] hover:border-[#38bdf8]/60 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(56,189,248,0.35)] hover:text-white transition-all duration-300 text-xs font-semibold"
                    >
                      <Icon className="w-4 h-4 text-slate-300 group-hover:text-[#38bdf8] group-hover:scale-110 transition-all" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Techzconsult. Powered by Z Innovation.</span>
            <div className="flex items-center gap-4">
              <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
