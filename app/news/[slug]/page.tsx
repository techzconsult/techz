import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Flame,
  Calendar,
  Tag,
  Facebook,
  Instagram,
  Linkedin,
  BookOpen,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { resolveNewsImage } from '@/lib/news-data';
import {
  readNewsArticleBySlug,
  readTrendingNewsArticles,
} from '@/lib/news-store';

export const dynamic = 'force-dynamic';

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await readNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const trendingArticles = await readTrendingNewsArticles(article.slug, 4);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <SiteHeader />

      <main className="flex-1">
        {/* ARTICLE HEADER MASTHEAD */}
        <section className="w-full bg-[#020b1f] text-white pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-white/10">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#f4d26d] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to News &amp; Research</span>
              </Link>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#eab93c]">
                {article.reportLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-300 mb-5">
              <span className="font-semibold text-[#00d4ff]">
                {article.category}
                {article.secondaryCategories?.length
                  ? ` · ${article.secondaryCategories.join(' · ')}`
                  : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {article.date}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {article.readMinutes} min read
              </span>
            </div>

            <h1
              className="text-3xl sm:text-5xl font-bold text-white leading-[1.12] tracking-[-0.025em] mb-6"
              style={{ textWrap: 'balance' }}
            >
              {article.title}
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6">
              {article.subtitle}
            </p>

            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300 pt-5 border-t border-white/10">
                <Tag className="w-3.5 h-3.5 text-[#00d4ff] shrink-0" />
                <span className="font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Topics:
                </span>
                <span className="text-white/90 font-medium">
                  {article.tags.join(' · ')}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* HERO IMAGE + READABLE EDITORIAL BODY */}
        <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <figure className="mb-12">
            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-[#020b1f]">
              <Image
                src={resolveNewsImage(article.coverImage)}
                alt={article.coverImageAlt}
                fill
                className="object-cover object-center"
                priority
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption className="text-xs text-slate-500 mt-3">
              {article.coverImageAlt}
            </figcaption>
          </figure>

          {article.keyTakeaways.length > 0 && (
            <div className="rounded-2xl bg-[#f4f7fc] border border-slate-200 p-6 sm:p-8 mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47d0f] mb-4">
                Executive Key Takeaways
              </p>
              <ul className="space-y-3">
                {article.keyTakeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-800 font-medium leading-relaxed"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0044ff] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-12">
            {article.sections.map((sec, idx) => (
              <React.Fragment key={`${sec.heading}-${idx}`}>
                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] tracking-tight leading-snug">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((para, pIdx) => (
                    <p
                      key={`${idx}-${pIdx}`}
                      className="text-base sm:text-[17.5px] text-slate-700 leading-[1.8]"
                    >
                      {para}
                    </p>
                  ))}
                </section>

                {idx === 0 && article.secondaryImage && (
                  <figure className="my-10">
                    <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-[#020b1f]">
                      <Image
                        src={resolveNewsImage(article.secondaryImage)}
                        alt={article.secondaryImageAlt || article.title}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {article.secondaryImageCaption && (
                      <figcaption className="text-xs sm:text-sm text-slate-500 mt-3 leading-relaxed">
                        {article.secondaryImageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* DEEPER UPDATE CALLOUT */}
          {article.deeperUpdate && (
            <section className="mt-12 rounded-2xl bg-[#f4f7fc] border border-slate-200 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-2.5">
                <BookOpen className="w-4 h-4" />
                <span>Strategic Implementation Brief</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] mb-3">
                {article.deeperUpdate.heading}
              </h3>
              <p className="text-base text-slate-700 leading-[1.8]">
                {article.deeperUpdate.content}
              </p>
            </section>
          )}

          {/* NATURAL SOCIAL BACKLINKS & RELATED PRACTICE */}
          <section
            aria-label="Continue reading and connect with Techzconsult"
            className="mt-12 pt-8 border-t border-slate-200"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b47d0f] mb-2">
              STAY CONNECTED WITH TECHZCONSULT
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
              {article.socialPrompt ||
                'Explore more insights on practical AI engineering, modern web architecture, and business growth across our official community channels.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <a
                href="https://www.facebook.com/techzconsult"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-[#f8fafc] border border-slate-200 hover:bg-white hover:border-[#0044ff]/50 hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(0,68,255,0.2)] transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-[#0044ff] group-hover:bg-[#0044ff] group-hover:text-white transition-colors flex items-center justify-center">
                    <Facebook className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0f172a] group-hover:text-[#0044ff] transition-colors">
                      Facebook
                    </p>
                    <p className="text-xs text-slate-500">Updates &amp; discussions</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0044ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href="https://www.instagram.com/techzconsult/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-[#f8fafc] border border-slate-200 hover:bg-white hover:border-[#0044ff]/50 hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(0,68,255,0.2)] transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-[#0044ff] group-hover:bg-[#0044ff] group-hover:text-white transition-colors flex items-center justify-center">
                    <Instagram className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0f172a] group-hover:text-[#0044ff] transition-colors">
                      Instagram
                    </p>
                    <p className="text-xs text-slate-500">Visual highlights &amp; tips</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0044ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href="https://www.linkedin.com/company/techzconsult"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-[#f8fafc] border border-slate-200 hover:bg-white hover:border-[#0044ff]/50 hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(0,68,255,0.2)] transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-[#0044ff] group-hover:bg-[#0044ff] group-hover:text-white transition-colors flex items-center justify-center">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0f172a] group-hover:text-[#0044ff] transition-colors">
                      LinkedIn
                    </p>
                    <p className="text-xs text-slate-500">Enterprise briefings</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0044ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            <p className="text-xs text-slate-500">
              Related practices:{' '}
              <Link
                href="/services/ai-engineering"
                className="text-[#0044ff] font-semibold hover:underline"
              >
                AI Engineering
              </Link>{' '}
              ·{' '}
              <Link
                href="/services/full-stack-engineering"
                className="text-[#0044ff] font-semibold hover:underline"
              >
                Full Stack Engineering
              </Link>{' '}
              ·{' '}
              <Link
                href="/services/business-process-outsourcing"
                className="text-[#0044ff] font-semibold hover:underline"
              >
                Business Process Outsourcing
              </Link>
            </p>
          </section>

          <div className="mt-12 rounded-3xl bg-[#020b1f] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="max-w-lg">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#eab93c] mb-2">
                WORK WITH TECHZCONSULT
              </p>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                Want to apply these strategies in your organization?
              </h3>
              <p className="text-sm text-slate-300">
                Speak directly with our Sri Lanka engineering, AI, training, and operations leaders.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </article>

        {/* TRENDING NEWS BELOW THE ARTICLE */}
        {trendingArticles.length > 0 && (
          <section className="w-full bg-[#f5f8fd] text-[#081226] py-20 border-t border-slate-200">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#b47d0f] mb-2">
                    <Flame className="w-4 h-4" />
                    <span>TRENDING NOW</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#081226]">
                    Trending News
                  </h2>
                </div>

                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all"
                >
                  <span>View All News</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trendingArticles.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/news/${item.slug}`}
                    className="group flex flex-col justify-between rounded-2xl bg-white border border-slate-200 hover:-translate-y-1.5 hover:border-[#0044ff] hover:shadow-[0_24px_48px_-18px_rgba(0,68,255,0.22)] transition-all duration-300 overflow-hidden"
                  >
                    <div className="p-6 flex flex-col justify-between min-h-[220px]">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0044ff] mb-3">
                          {item.reportLabel}
                        </p>
                        <h3 className="text-lg font-semibold text-[#081226] leading-snug group-hover:text-[#0044ff] transition-colors mb-4">
                          {item.title}
                        </h3>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>
                          {item.category} · {item.readMinutes} min
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#b47d0f] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>

                    <div className="relative w-full h-[200px] bg-slate-100 overflow-hidden border-t border-slate-200">
                      <Image
                        src={resolveNewsImage(item.coverImage)}
                        alt={item.coverImageAlt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
