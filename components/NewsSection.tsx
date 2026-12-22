'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  Flame,
  Clock,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  CheckCircle2,
  X,
  Facebook,
  Instagram,
  Linkedin,
  Tag,
} from 'lucide-react';
import {
  NEWS_ARTICLES,
  NEWS_CATEGORIES,
  resolveNewsImage,
  type NewsArticle,
  type NewsCategory,
} from '@/lib/news-data';

interface NewsSectionProps {
  isFullPage?: boolean;
  initialArticles?: NewsArticle[];
}

type SortOption = 'latest' | 'trending' | 'shortest';

export default function NewsSection({
  isFullPage = false,
  initialArticles,
}: NewsSectionProps) {
  const [articles, setArticles] = useState<NewsArticle[]>(initialArticles ?? NEWS_ARTICLES);
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [trendingOnly, setTrendingOnly] = useState(false);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/news', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.articles)) {
          setArticles(data.articles);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = articles.filter((article) => {
      if (
        selectedCategory !== 'All' &&
        article.category !== selectedCategory &&
        !article.secondaryCategories?.includes(selectedCategory)
      ) {
        return false;
      }
      if (trendingOnly && !article.trending) return false;
      if (q) {
        const secondaryText = article.secondaryCategories?.join(' ') ?? '';
        const tagsText = article.tags?.join(' ') ?? '';
        const hay = `${article.title} ${article.subtitle} ${article.excerpt} ${article.category} ${secondaryText} ${tagsText} ${article.reportLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'trending') {
        if (a.trending !== b.trending) return Number(b.trending) - Number(a.trending);
        return b.dateISO.localeCompare(a.dateISO);
      }
      if (sortBy === 'shortest') {
        return a.readMinutes - b.readMinutes;
      }
      return b.dateISO.localeCompare(a.dateISO);
    });
  }, [articles, selectedCategory, searchQuery, sortBy, trendingOnly]);

  const isFiltered =
    selectedCategory !== 'All' || searchQuery.trim() !== '' || trendingOnly;
  const displayedArticles =
    isFullPage || isFiltered ? filteredArticles : filteredArticles.slice(0, 12);
  const expandedArticle: NewsArticle | undefined = displayedArticles.find(
    (a) => a.slug === expandedSlug
  );

  const hasActiveFilters =
    selectedCategory !== 'All' || searchQuery.trim() !== '' || trendingOnly || sortBy !== 'latest';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('latest');
    setTrendingOnly(false);
    setExpandedSlug(null);
  };

  return (
    <section
      id="news"
      className="w-full bg-white text-[#081226] py-20 sm:py-24 lg:py-28 border-t border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b47d0f] mb-3">
              TECHZCONSULT NEWS &amp; RESEARCH
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#081226] tracking-[-0.025em] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Latest insights, research reports &amp; company news.
            </h2>
          </div>

          {!isFullPage && (
            <Link
              href="/news"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-[0_8px_24px_-6px_rgba(200,147,26,0.45)] whitespace-nowrap self-start lg:self-auto"
            >
              <span>Explore All News</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* ADVANCED FILTER TOOLBAR */}
        <div className="rounded-2xl bg-[#f5f8fd] border border-slate-200 p-4 sm:p-5 mb-10 space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-lg">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword, project, or topic..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#081226] placeholder:text-slate-400 focus:border-[#0b63f6] focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setTrendingOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  trendingOnly
                    ? 'bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] border-[#c8931a] text-[#020b1f]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-[#c8931a] hover:text-[#081226]'
                }`}
              >
                <Flame className={`w-3.5 h-3.5 ${trendingOnly ? 'text-[#020b1f]' : 'text-[#b47d0f]'}`} />
                <span>Trending Only</span>
              </button>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-700">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0b63f6]" />
                <label htmlFor="news-sort" className="sr-only">
                  Sort articles
                </label>
                <select
                  id="news-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent text-[#081226] font-medium focus:outline-none cursor-pointer"
                >
                  <option value="latest" className="bg-white text-[#081226]">
                    Sort: Latest First
                  </option>
                  <option value="trending" className="bg-white text-[#081226]">
                    Sort: Trending First
                  </option>
                  <option value="shortest" className="bg-white text-[#081226]">
                    Sort: Shortest Read
                  </option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-[#081226] hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="News Categories">
              {NEWS_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setExpandedSlug(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] shadow-sm'
                        : 'text-slate-600 hover:text-[#081226] hover:bg-slate-200/70'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-500 tabular-nums">
              Showing <span className="text-[#081226] font-semibold">{displayedArticles.length}</span> of{' '}
              <span className="text-[#081226] font-semibold">{filteredArticles.length}</span> stories
            </p>
          </div>
        </div>

        {/* CONSISTENT 4-COLUMN NEWS CARDS: UPPER = TEXT, LOWER = IMAGE */}
        {displayedArticles.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-[#f5f8fd] p-12 text-center space-y-4">
            <p className="text-lg font-semibold text-[#081226]">No news stories match your filters.</p>
            <p className="text-sm text-slate-600">
              Try clearing your search query or switching to another category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full text-xs font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedArticles.map((article) => {
                const isExpanded = expandedSlug === article.slug;
                return (
                  <article
                    key={article.slug}
                    onClick={() => setExpandedSlug(isExpanded ? null : article.slug)}
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isExpanded
                        ? 'bg-[#f0f6ff] border-[#0b63f6] ring-1 ring-[#0b63f6]/40 shadow-[0_22px_48px_-16px_rgba(11,99,246,0.25)] -translate-y-1'
                        : 'bg-white border-slate-200 hover:-translate-y-1.5 hover:border-[#0b63f6]/75 hover:shadow-[0_24px_48px_-18px_rgba(11,99,246,0.2)]'
                    }`}
                  >
                    {/* UPPER SECTION: Text */}
                    <div className="p-6 sm:p-7 flex flex-col justify-between min-h-[268px]">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0b63f6]">
                            {article.reportLabel}
                          </span>
                          {article.trending && (
                            <span className="text-[11px] font-semibold text-[#b47d0f] inline-flex items-center gap-1">
                              <Flame className="w-3 h-3" />
                              Trending
                            </span>
                          )}
                        </div>

                        <h3 className="text-[18.5px] font-semibold text-[#081226] leading-[1.3] tracking-[-0.01em] group-hover:text-[#0b63f6] transition-colors mb-2.5">
                          {article.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2 mb-3">
                          {article.excerpt || article.subtitle}
                        </p>

                        {article.tags && article.tags.length > 0 && (
                          <p className="text-[11px] font-medium text-slate-500 truncate mb-3">
                            <span className="text-[#0b63f6] font-semibold">Tags:</span>{' '}
                            {article.tags.join(' · ')}
                          </p>
                        )}
                      </div>

                      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span className="truncate">
                          {article.secondaryCategories?.length
                            ? `${article.category} · ${article.secondaryCategories[0]}`
                            : `${article.category} · ${article.readMinutes} min read`}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#081226] group-hover:text-[#0b63f6] font-semibold shrink-0 ml-2 transition-colors">
                          <span>{isExpanded ? 'Less' : 'Preview'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#b47d0f]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#0b63f6]" />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* LOWER SECTION: Image */}
                    <div className="relative w-full h-[220px] bg-slate-100 overflow-hidden border-t border-slate-200">
                      <Image
                        src={resolveNewsImage(article.coverImage)}
                        alt={article.coverImageAlt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020612]/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-white/95">
                        <span>{article.date}</span>
                        <Link
                          href={`/news/${article.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-semibold text-[#f4d26d] hover:underline"
                        >
                          <span>Full Story</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* EXPANDABLE PREVIEW PANEL */}
            <AnimatePresence>
              {expandedArticle && (
                <motion.div
                  key={expandedArticle.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-8 rounded-2xl bg-[#f5f8fd] border border-[#0b63f6]/35 overflow-hidden shadow-[0_24px_50px_-20px_rgba(8,18,38,0.16)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                            <span className="font-bold uppercase tracking-[0.16em] text-[#0b63f6]">
                              {expandedArticle.reportLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{expandedArticle.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{expandedArticle.date}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#b47d0f]" />
                              {expandedArticle.readMinutes} min read
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedSlug(null)}
                            aria-label="Close expanded preview"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#081226] hover:bg-slate-200/80 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-[#081226] leading-snug mb-3">
                          {expandedArticle.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed mb-5">
                          {expandedArticle.subtitle || expandedArticle.excerpt}
                        </p>

                        {expandedArticle.tags && expandedArticle.tags.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-6">
                            <Tag className="w-3.5 h-3.5 text-[#0b63f6]" />
                            <span className="font-semibold text-[#081226]">
                              {expandedArticle.tags.join(' · ')}
                            </span>
                          </div>
                        )}

                        <div className="space-y-2.5 mb-6">
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b47d0f]">
                            Key Takeaways
                          </p>
                          {expandedArticle.keyTakeaways.map((point) => (
                            <div
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0b63f6] shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>

                        {expandedArticle.deeperUpdate && (
                          <div className="p-4 rounded-xl bg-white border border-slate-200/90 mb-6">
                            <p className="text-xs font-bold text-[#081226] mb-1">
                              {expandedArticle.deeperUpdate.heading}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {expandedArticle.deeperUpdate.content}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                          <span className="font-semibold text-[#081226]">Follow:</span>
                          <a
                            href="https://www.facebook.com/techzconsult"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#0b63f6] transition-colors font-medium"
                          >
                            <Facebook className="w-3.5 h-3.5" />
                            <span>Facebook</span>
                          </a>
                          <span aria-hidden="true">·</span>
                          <a
                            href="https://www.instagram.com/techzconsult/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#0b63f6] transition-colors font-medium"
                          >
                            <Instagram className="w-3.5 h-3.5" />
                            <span>Instagram</span>
                          </a>
                          <span aria-hidden="true">·</span>
                          <a
                            href="https://www.linkedin.com/company/techzconsult"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#0b63f6] transition-colors font-medium"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                            <span>LinkedIn</span>
                          </a>
                        </div>

                        <Link
                          href={`/news/${expandedArticle.slug}`}
                          className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 hover:-translate-y-0.5 transition-all shadow-[0_8px_24px_-6px_rgba(200,147,26,0.45)]"
                        >
                          <span>Read Full Article</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-slate-100">
                      <Image
                        src={resolveNewsImage(expandedArticle.coverImage)}
                        alt={expandedArticle.coverImageAlt}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
