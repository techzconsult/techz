import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuthorizationHeader } from '@/lib/admin-auth';
import {
  NEWS_CATEGORIES,
  SEED_IMAGE_MAP,
  type NewsArticle,
  type NewsCategory,
} from '@/lib/news-data';
import { createNewsArticle, readAllNewsArticles, UPLOADS_DIR } from '@/lib/news-store';

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB

function detectImageExtension(buf: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return 'png';
  }
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

async function saveValidatedImageUpload(file: File): Promise<string> {
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image must be non-empty and under 4 MB.');
  }
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const ext = detectImageExtension(buffer);
  if (!ext) {
    throw new Error('Only valid JPEG, PNG, or WebP images are allowed.');
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const filename = `${crypto.randomUUID()}.${ext}`;
  const destination = path.resolve(UPLOADS_DIR, filename);
  if (!destination.startsWith(UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid file destination.');
  }

  await fs.writeFile(destination, buffer);
  return `/api/uploads/${filename}`;
}

function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72);
  return base || `article-${Date.now()}`;
}

function formatReadableDate(iso: string): string {
  const dateObj = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(dateObj.getTime())) return iso;
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export async function GET() {
  const articles = await readAllNewsArticles();
  return NextResponse.json({ articles });
}

export async function POST(req: NextRequest) {
  const session = verifyAdminAuthorizationHeader(req.headers.get('authorization'));
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized. Admin sign-in required.' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Expected multipart form submission.' }, { status: 400 });
  }

  const title = String(formData.get('title') ?? '').trim();
  const subtitle = String(formData.get('subtitle') ?? '').trim();
  const excerpt = String(formData.get('excerpt') ?? '').trim();
  const categoryRaw = String(formData.get('category') ?? 'Company News').trim();
  const reportLabel = String(formData.get('reportLabel') ?? 'NEWS UPDATE')
    .trim()
    .toUpperCase()
    .slice(0, 40);
  const trending = String(formData.get('trending') ?? 'false') === 'true';
  const coverImageAlt = String(formData.get('coverImageAlt') ?? title).trim().slice(0, 180);
  const secondaryImageCaption = String(formData.get('secondaryImageCaption') ?? '').trim().slice(0, 240);

  if (title.length < 4 || title.length > 200) {
    return NextResponse.json({ error: 'Title must be between 4 and 200 characters.' }, { status: 400 });
  }
  if (excerpt.length < 10 || excerpt.length > 500) {
    return NextResponse.json({ error: 'Excerpt must be between 10 and 500 characters.' }, { status: 400 });
  }

  const validCategories = NEWS_CATEGORIES.filter((c): c is NewsCategory => c !== 'All');
  const category: NewsCategory = validCategories.includes(categoryRaw as NewsCategory)
    ? (categoryRaw as NewsCategory)
    : 'Company News';

  let parsedSections: { heading: string; paragraphs: string[] }[] = [];
  try {
    const rawSections = JSON.parse(String(formData.get('sections') ?? '[]'));
    if (Array.isArray(rawSections)) {
      parsedSections = rawSections
        .map((s) => ({
          heading: typeof s?.heading === 'string' ? s.heading.trim().slice(0, 180) : '',
          paragraphs: Array.isArray(s?.paragraphs)
            ? s.paragraphs
                .filter((p: unknown): p is string => typeof p === 'string' && p.trim().length > 0)
                .map((p: string) => p.trim().slice(0, 4000))
            : [],
        }))
        .filter((s) => s.heading.length > 0 && s.paragraphs.length > 0);
    }
  } catch {
    return NextResponse.json({ error: 'Invalid sections format.' }, { status: 400 });
  }

  if (parsedSections.length === 0) {
    return NextResponse.json(
      { error: 'Please include at least one sub-heading and body paragraph.' },
      { status: 400 }
    );
  }

  let keyTakeaways: string[] = [];
  try {
    const rawTakeaways = JSON.parse(String(formData.get('keyTakeaways') ?? '[]'));
    if (Array.isArray(rawTakeaways)) {
      keyTakeaways = rawTakeaways
        .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
        .map((t) => t.trim().slice(0, 260))
        .slice(0, 8);
    }
  } catch {
    keyTakeaways = [];
  }
  if (keyTakeaways.length === 0) {
    keyTakeaways = [excerpt];
  }

  // Handle Cover Image upload or curated preset key
  let coverImage = 'hub';
  const coverPhotoEntry = formData.get('coverPhoto');
  const presetCoverKey = String(formData.get('presetCoverImage') ?? 'hub').trim();
  if (coverPhotoEntry instanceof File && coverPhotoEntry.size > 0) {
    try {
      coverImage = await saveValidatedImageUpload(coverPhotoEntry);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : 'Cover photo upload failed.' },
        { status: 400 }
      );
    }
  } else if (presetCoverKey in SEED_IMAGE_MAP) {
    coverImage = presetCoverKey;
  }

  // Handle Optional Secondary Image upload
  let secondaryImage: string | undefined;
  const secondaryPhotoEntry = formData.get('secondaryPhoto');
  if (secondaryPhotoEntry instanceof File && secondaryPhotoEntry.size > 0) {
    try {
      secondaryImage = await saveValidatedImageUpload(secondaryPhotoEntry);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : 'Secondary photo upload failed.' },
        { status: 400 }
      );
    }
  }

  const wordCount = parsedSections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const readMinutes = Math.max(2, Math.min(20, Math.ceil(wordCount / 180)));

  const todayISO = new Date().toISOString().slice(0, 10);
  const newArticle: NewsArticle = {
    slug: slugify(title),
    reportLabel: reportLabel || 'NEWS UPDATE',
    category,
    title,
    subtitle: subtitle || excerpt,
    excerpt,
    date: formatReadableDate(todayISO),
    dateISO: todayISO,
    readMinutes,
    trending,
    coverImage,
    coverImageAlt: coverImageAlt || title,
    ...(secondaryImage
      ? {
          secondaryImage,
          secondaryImageAlt: secondaryImageCaption || `${title} editorial visual`,
          secondaryImageCaption: secondaryImageCaption || title,
        }
      : {}),
    keyTakeaways,
    sections: parsedSections,
  };

  const saved = await createNewsArticle(newArticle);
  return NextResponse.json({ article: saved }, { status: 201 });
}
