import fs from 'node:fs/promises';
import path from 'node:path';
import { NEWS_ARTICLES, type NewsArticle } from '@/lib/news-data';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const ARTICLES_FILE = path.join(DATA_DIR, 'news-articles.json');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');

async function ensureStoreInitialized(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  try {
    await fs.access(ARTICLES_FILE);
  } catch {
    await fs.writeFile(ARTICLES_FILE, JSON.stringify(NEWS_ARTICLES, null, 2), 'utf8');
  }
}

export async function readAllNewsArticles(): Promise<NewsArticle[]> {
  try {
    await ensureStoreInitialized();
    const raw = await fs.readFile(ARTICLES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...NEWS_ARTICLES];
    }
    return parsed as NewsArticle[];
  } catch {
    return [...NEWS_ARTICLES];
  }
}

export async function readNewsArticleBySlug(slug: string): Promise<NewsArticle | undefined> {
  const articles = await readAllNewsArticles();
  return articles.find((a) => a.slug === slug);
}

export async function readTrendingNewsArticles(
  excludeSlug?: string,
  limit = 4
): Promise<NewsArticle[]> {
  const articles = await readAllNewsArticles();
  const pool = articles.filter((a) => a.slug !== excludeSlug);
  return [...pool]
    .sort((a, b) => {
      if (a.trending !== b.trending) return Number(b.trending) - Number(a.trending);
      return b.dateISO.localeCompare(a.dateISO);
    })
    .slice(0, limit);
}

export async function createNewsArticle(article: NewsArticle): Promise<NewsArticle> {
  const articles = await readAllNewsArticles();
  let finalSlug = article.slug;
  let counter = 2;
  while (articles.some((a) => a.slug === finalSlug)) {
    finalSlug = `${article.slug}-${counter}`;
    counter += 1;
  }

  const record: NewsArticle = { ...article, slug: finalSlug };
  const updated = [record, ...articles];
  await fs.writeFile(ARTICLES_FILE, JSON.stringify(updated, null, 2), 'utf8');
  return record;
}

async function safelyRemoveUpload(imageRef?: string): Promise<void> {
  if (!imageRef || !imageRef.startsWith('/api/uploads/')) return;
  const filename = imageRef.slice('/api/uploads/'.length);
  if (!/^[a-f0-9-]{36}\.(jpg|jpeg|png|webp)$/.test(filename)) return;
  const resolved = path.resolve(UPLOADS_DIR, filename);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) return;
  try {
    await fs.unlink(resolved);
  } catch {
    // Ignore if already absent
  }
}

export async function deleteNewsArticleBySlug(slug: string): Promise<boolean> {
  const articles = await readAllNewsArticles();
  const target = articles.find((a) => a.slug === slug);
  if (!target) return false;

  const remaining = articles.filter((a) => a.slug !== slug);
  await fs.writeFile(ARTICLES_FILE, JSON.stringify(remaining, null, 2), 'utf8');

  await safelyRemoveUpload(target.coverImage);
  await safelyRemoveUpload(target.secondaryImage);
  return true;
}
