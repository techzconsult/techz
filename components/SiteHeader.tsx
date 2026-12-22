'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Search,
  ArrowUpRight,
  ArrowRight,
  X,
  Menu,
  Code2,
  Network,
  GraduationCap,
  Layers,
} from 'lucide-react';
import blueLogo from '@/public/assets/aistudio/Techz_Consult_Blue_Logo_88d1c1ca.png';
import { SERVICES_LIST, type ServiceItem } from '@/lib/services-data';
import { NEWS_ARTICLES, type NewsArticle } from '@/lib/news-data';

function NavServiceIcon({ iconType }: { iconType: ServiceItem['iconType'] }) {
  if (iconType === 'code') return <Code2 className="w-4 h-4" />;
  if (iconType === 'ai') return <Network className="w-4 h-4" />;
  if (iconType === 'training') return <GraduationCap className="w-4 h-4" />;
  return <Layers className="w-4 h-4" />;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(NEWS_ARTICLES);

  useEffect(() => {
    if (!searchOpen) return;
    let cancelled = false;
    fetch('/api/news')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.articles)) {
          setNewsArticles(data.articles);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [searchOpen]);

  const filteredServices = SERVICES_LIST.filter(
    (s) =>
      !searchQuery.trim() ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredNews = newsArticles
    .filter(
      (n) =>
        searchQuery.trim() &&
        (n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.category.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .slice(0, 4);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md text-[#081226] border-b border-slate-200/90 shadow-[0_4px_24px_-12px_rgba(2,11,31,0.08)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 h-[80px] flex items-center justify-between gap-4">
          {/* Left: Color Company Logo + Subtle Divider */}
          <div className="flex items-center gap-6 lg:gap-8 shrink-0">
            <Link
              href="/"
              onClick={() => {
                setSolutionsOpen(false);
                setMobileMenuOpen(false);
              }}
              className="flex items-center focus:outline-none group"
              aria-label="Techzconsult Home"
            >
              <div className="relative h-[44px] sm:h-[48px] w-[148px] sm:w-[168px]">
                <Image
                  src={blueLogo}
                  alt="Techzconsult Logo"
                  fill
                  className="object-contain object-left group-hover:opacity-90 transition-opacity"
                  priority
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>

            <div className="hidden lg:block h-7 w-[1px] bg-slate-200" aria-hidden="true" />
          </div>

          {/* Center: Clean Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8 xl:gap-10 text-[14.5px] font-semibold text-[#081226]"
            aria-label="Primary Navigation"
          >
            <Link
              href="/"
              className={`relative py-2 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[2px] after:bg-[#0044ff] after:transition-all after:duration-300 ${
                pathname === '/' ? 'text-[#0044ff] after:w-full' : 'hover:text-[#0044ff] after:w-0 hover:after:w-full'
              }`}
            >
              Home
            </Link>

            <Link
              href="/who-we-are"
              className={`relative py-2 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[2px] after:bg-[#0044ff] after:transition-all after:duration-300 ${
                pathname === '/who-we-are' ? 'text-[#0044ff] after:w-full' : 'hover:text-[#0044ff] after:w-0 hover:after:w-full'
              }`}
            >
              Who We Are
            </Link>

            {/* Clean Smooth Dark Dropdown for Our Solutions (Strictly 4 services) */}
            <div
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSolutionsOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  solutionsOpen || pathname?.startsWith('/services')
                    ? 'text-[#0044ff]'
                    : 'hover:text-[#0044ff]'
                }`}
                aria-expanded={solutionsOpen}
              >
                <span>Our Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    solutionsOpen ? 'rotate-180 text-[#0044ff]' : 'text-slate-500'
                  }`}
                />
              </button>

              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[320px] z-50"
                  >
                    <div className="rounded-2xl bg-[#050d20]/96 backdrop-blur-xl border border-white/12 shadow-[0_28px_70px_-15px_rgba(2,11,31,0.65)] p-2 overflow-hidden">
                      <div className="space-y-0.5">
                        {SERVICES_LIST.map((service) => {
                          const isActive = pathname === service.href;
                          return (
                            <Link
                              key={service.slug}
                              href={service.href}
                              onClick={() => setSolutionsOpen(false)}
                              className={`group flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl transition-all duration-200 ${
                                isActive
                                  ? 'bg-[#0b63f6]/25 text-white'
                                  : 'text-slate-200 hover:bg-white/[0.08] hover:text-white hover:translate-x-0.5'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`shrink-0 transition-colors ${
                                    isActive
                                      ? 'text-[#38bdf8]'
                                      : 'text-slate-400 group-hover:text-[#38bdf8]'
                                  }`}
                                >
                                  <NavServiceIcon iconType={service.iconType} />
                                </span>
                                <span className="text-sm font-medium truncate">
                                  {service.title}
                                </span>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/news"
              className={`relative py-2 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[2px] after:bg-[#0044ff] after:transition-all after:duration-300 ${
                pathname?.startsWith('/news') ? 'text-[#0044ff] after:w-full' : 'hover:text-[#0044ff] after:w-0 hover:after:w-full'
              }`}
            >
              News
            </Link>

            <Link
              href="/contact"
              className={`relative py-2 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[2px] after:bg-[#0044ff] after:transition-all after:duration-300 ${
                pathname === '/contact' ? 'text-[#0044ff] after:w-full' : 'hover:text-[#0044ff] after:w-0 hover:after:w-full'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Search Icon + Gold Gradient Glass CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Techzconsult"
              className="p-2.5 text-slate-700 hover:text-[#0044ff] hover:scale-105 transition-all rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <Search className="w-[19px] h-[19px] stroke-[2]" />
            </button>

            <Link
              href="/contact"
              className="group hidden sm:inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-[13.5px] font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(200,147,26,0.65)] active:scale-[0.98] transition-all duration-300 shadow-[0_8px_22px_-6px_rgba(200,147,26,0.55)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2.5 text-[#081226] hover:text-[#0044ff] rounded-xl bg-slate-100/90 hover:bg-slate-200/80 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Ultra-Smooth Mobile-Friendly Drawer with Clean Dark Sub-Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-white border-t border-slate-200 overflow-hidden shadow-xl"
            >
              <div className="px-5 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
                <div className="flex flex-col space-y-1">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                      pathname === '/'
                        ? 'bg-blue-50 text-[#0044ff]'
                        : 'text-[#081226] hover:bg-slate-100'
                    }`}
                  >
                    Home
                  </Link>

                  <Link
                    href="/who-we-are"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                      pathname === '/who-we-are'
                        ? 'bg-blue-50 text-[#0044ff]'
                        : 'text-[#081226] hover:bg-slate-100'
                    }`}
                  >
                    Who We Are
                  </Link>

                  {/* Smooth Collapsible Dark Sub-Menu Accordion for Our Solutions */}
                  <div className="rounded-2xl overflow-hidden border border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between px-4 py-3.5 bg-[#050d20] text-white text-[15px] font-semibold cursor-pointer"
                      aria-expanded={mobileSolutionsOpen}
                    >
                      <span>Our Solutions</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-300 transition-transform duration-200 ${
                          mobileSolutionsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {mobileSolutionsOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="bg-[#07122b] px-2.5 pb-2.5 pt-1 space-y-1 overflow-hidden"
                        >
                          {SERVICES_LIST.map((service) => {
                            const active = pathname === service.href;
                            return (
                              <Link
                                key={service.slug}
                                href={service.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl transition-colors ${
                                  active
                                    ? 'bg-[#0b63f6]/30 text-white'
                                    : 'text-slate-200 hover:bg-white/[0.07] hover:text-white'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={`shrink-0 ${
                                      active ? 'text-[#38bdf8]' : 'text-slate-400'
                                    }`}
                                  >
                                    <NavServiceIcon iconType={service.iconType} />
                                  </span>
                                  <span className="text-sm font-medium truncate">
                                    {service.title}
                                  </span>
                                </div>
                                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="/news"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                      pathname?.startsWith('/news')
                        ? 'bg-blue-50 text-[#0044ff]'
                        : 'text-[#081226] hover:bg-slate-100'
                    }`}
                  >
                    News
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                      pathname === '/contact'
                        ? 'bg-blue-50 text-[#0044ff]'
                        : 'text-[#081226] hover:bg-slate-100'
                    }`}
                  >
                    Contact
                  </Link>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 shadow-[0_8px_22px_-6px_rgba(200,147,26,0.45)]"
                  >
                    <span>Get in Touch</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Quick Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 backdrop-blur-sm p-4 pt-20"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#0f172a] rounded-2xl max-w-xl w-full p-5 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <Search className="w-5 h-5 text-[#0044ff]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services or news articles..."
                  className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-2 max-h-[65vh] overflow-y-auto">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Our Solutions
                </p>
                {filteredServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    onClick={() => setSearchOpen(false)}
                    className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0044ff] flex items-center justify-center shrink-0">
                        <NavServiceIcon iconType={s.iconType} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0044ff]">
                          {s.title}
                        </p>
                        <p className="text-xs text-slate-500 line-clamp-1">{s.shortTag}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0044ff] shrink-0" />
                  </Link>
                ))}

                {filteredNews.length > 0 && (
                  <div className="pt-3 border-t border-slate-200 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Matching News
                    </p>
                    {filteredNews.map((article) => (
                      <Link
                        key={article.slug}
                        href={`/news/${article.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="w-full text-left p-3 rounded-xl hover:bg-slate-50 flex items-center justify-between group"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0044ff] line-clamp-1">
                            {article.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {article.category} · {article.date}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0044ff] shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
