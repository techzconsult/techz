import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuthorizationHeader } from '@/lib/admin-auth';
import { deleteNewsArticleBySlug, readNewsArticleBySlug } from '@/lib/news-store';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'Invalid article slug.' }, { status: 400 });
  }
  const article = await readNewsArticleBySlug(slug);
  if (!article) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = verifyAdminAuthorizationHeader(req.headers.get('authorization'));
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized. Admin sign-in required.' }, { status: 401 });
  }

  const { slug } = await context.params;
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'Invalid article slug.' }, { status: 400 });
  }

  const deleted = await deleteNewsArticleBySlug(slug);
  if (!deleted) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, slug });
}
