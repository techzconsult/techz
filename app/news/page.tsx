import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import NewsSection from '@/components/NewsSection';
import { readAllNewsArticles } from '@/lib/news-store';

export const dynamic = 'force-dynamic';

export default async function NewsHubPage() {
  const articles = await readAllNewsArticles();
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081226]">
      <SiteHeader />
      <main className="flex-1">
        <NewsSection isFullPage initialArticles={articles} />
      </main>
      <SiteFooter />
    </div>
  );
}
