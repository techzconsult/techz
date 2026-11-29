'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Flame,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  NEWS_CATEGORIES,
  PRESET_IMAGE_OPTIONS,
  resolveNewsImage,
  type NewsArticle,
  type NewsCategory,
} from '@/lib/news-data';

interface SectionDraft {
  heading: string;
  body: string;
}

const VALID_CATEGORIES = NEWS_CATEGORIES.filter((c): c is NewsCategory => c !== 'All');

export default function AdministratorNewsStudioPage() {
  // Session token kept strictly in React state memory (never localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<string | null>(null);
  const [setupRequired, setSetupRequired] = useState<boolean>(false);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);

  // Login / First-run setup form
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // News articles management
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loadingArticles, setLoadingArticles] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Create article form state
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Company News');
  const [reportLabel, setReportLabel] = useState('COMPANY NEWS');
  const [trending, setTrending] = useState(true);
  const [presetCoverImage, setPresetCoverImage] = useState<string>('hub');
  const [coverPhotoFile, setCoverPhotoFile] = useState<File | null>(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);
  const [secondaryPhotoFile, setSecondaryPhotoFile] = useState<File | null>(null);
  const [secondaryImageCaption, setSecondaryImageCaption] = useState('');
  const [takeawaysText, setTakeawaysText] = useState('');
  const [sections, setSections] = useState<SectionDraft[]>([
    { heading: '', body: '' },
  ]);
  const [publishing, setPublishing] = useState(false);

  const refreshArticles = useCallback(async () => {
    setLoadingArticles(true);
    try {
      const res = await fetch('/api/news', { cache: 'no-store' });
      const data = await res.json();
      if (Array.isArray(data.articles)) {
        setArticles(data.articles);
      }
    } catch {
      // ignore
    } finally {
      setLoadingArticles(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          setSetupRequired(Boolean(data.setupRequired));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAuthError('Unable to reach authentication service.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCheckingAuth(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!authToken) return;
    let cancelled = false;
    fetch('/api/news', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.articles)) {
          setArticles(data.articles);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setLoadingArticles(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authToken]);

  useEffect(() => {
    return () => {
      if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    };
  }, [coverPreviewUrl]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (setupRequired && passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: setupRequired ? 'setup' : 'login',
          username: usernameInput,
          password: passwordInput,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setAuthToken(data.token);
        setAdminUser(data.username);
        setSetupRequired(false);
        setPasswordInput('');
        setConfirmPasswordInput('');
      }
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCoverFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setCoverPhotoFile(file);
    setCoverPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleAddSection = () => {
    setSections((prev) => [...prev, { heading: '', body: '' }]);
  };

  const handleRemoveSection = (idx: number) => {
    setSections((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  };

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setStatusBanner(null);

    const formattedSections = sections
      .map((s) => ({
        heading: s.heading.trim(),
        paragraphs: s.body
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean),
      }))
      .filter((s) => s.heading.length > 0 && s.paragraphs.length > 0);

    if (formattedSections.length === 0) {
      setStatusBanner({
        type: 'error',
        message: 'Please fill in at least one sub-heading and article text block.',
      });
      return;
    }

    const keyTakeaways = takeawaysText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('subtitle', subtitle || excerpt);
    formData.append('excerpt', excerpt);
    formData.append('category', category);
    formData.append('reportLabel', reportLabel);
    formData.append('trending', String(trending));
    formData.append('presetCoverImage', presetCoverImage);
    formData.append('coverImageAlt', title);
    formData.append('secondaryImageCaption', secondaryImageCaption);
    formData.append('sections', JSON.stringify(formattedSections));
    formData.append('keyTakeaways', JSON.stringify(keyTakeaways));

    if (coverPhotoFile) {
      formData.append('coverPhoto', coverPhotoFile);
    }
    if (secondaryPhotoFile) {
      formData.append('secondaryPhoto', secondaryPhotoFile);
    }

    setPublishing(true);
    try {
      const res = await fetch('/api/news', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setAuthToken(null);
          setAuthError('Your session expired. Please sign in again.');
        }
        setStatusBanner({
          type: 'error',
          message: data.error || 'Could not publish the article.',
        });
      } else {
        setStatusBanner({
          type: 'success',
          message: `Published "${data.article.title}" live to Techzconsult News.`,
        });
        setTitle('');
        setSubtitle('');
        setExcerpt('');
        setTakeawaysText('');
        setSections([{ heading: '', body: '' }]);
        setCoverPhotoFile(null);
        if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
        setCoverPreviewUrl(null);
        setSecondaryPhotoFile(null);
        setSecondaryImageCaption('');
        await refreshArticles();
      }
    } catch {
      setStatusBanner({
        type: 'error',
        message: 'Network error while publishing article.',
      });
    } finally {
      setPublishing(false);
    }
  };

  const handleDeleteArticle = async (slug: string) => {
    if (!authToken) return;
    setDeletingSlug(slug);
    setStatusBanner(null);
    try {
      const res = await fetch(`/api/news/${slug}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setAuthToken(null);
          setAuthError('Your session expired. Please sign in again.');
        }
        setStatusBanner({
          type: 'error',
          message: data.error || 'Failed to delete article.',
        });
      } else {
        setArticles((prev) => prev.filter((a) => a.slug !== slug));
        setConfirmDeleteSlug(null);
        setStatusBanner({
          type: 'success',
          message: 'Article permanently removed from Techzconsult News.',
        });
      }
    } catch {
      setStatusBanner({ type: 'error', message: 'Network error while deleting article.' });
    } finally {
      setDeletingSlug(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8fd] text-[#081226]">
      <SiteHeader />

      <main className="flex-1">
        {!authToken ? (
          /* =================================================================
             SECURE ADMIN LOGIN / FIRST-RUN CLAIM GATE
            ================================================================= */
          <section className="max-w-lg mx-auto px-5 py-16 sm:py-24">
            <div className="rounded-3xl bg-[#020b1f] text-white p-8 sm:p-10 shadow-2xl border border-white/12">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] flex items-center justify-center mb-6">
                <Lock className="w-6 h-6" />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f4d26d] mb-2">
                TECHZCONSULT ADMINISTRATOR STUDIO
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                {checkingAuth
                  ? 'Checking access...'
                  : setupRequired
                  ? 'Claim Administrator Account'
                  : 'Administrator Sign In'}
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed mb-7">
                {setupRequired
                  ? 'Complete one-time administrator setup to set your server-hashed username and password for managing Techzconsult News.'
                  : 'Sign in with your administrator credentials to publish or remove Techzconsult News articles.'}
              </p>

              {authError && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-500/15 border border-red-400/40 text-xs sm:text-sm text-red-200 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {!checkingAuth && (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="admin-username"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Username
                    </label>
                    <input
                      id="admin-username"
                      type="text"
                      required
                      autoComplete="username"
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="Enter administrator username"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#f4d26d] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-password"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Password
                    </label>
                    <input
                      id="admin-password"
                      type="password"
                      required
                      autoComplete={setupRequired ? 'new-password' : 'current-password'}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder={setupRequired ? 'Minimum 8 characters' : 'Enter password'}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#f4d26d] focus:outline-none"
                    />
                  </div>

                  {setupRequired && (
                    <div>
                      <label
                        htmlFor="admin-confirm-password"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Confirm Password
                      </label>
                      <input
                        id="admin-confirm-password"
                        type="password"
                        required
                        autoComplete="new-password"
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#f4d26d] focus:outline-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 disabled:opacity-60 transition-all shadow-[0_10px_24px_-6px_rgba(229,181,59,0.5)] cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      {authBusy
                        ? 'Verifying...'
                        : setupRequired
                        ? 'Set Admin Credentials & Enter Studio'
                        : 'Sign In to News Studio'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </section>
        ) : (
          /* =================================================================
             AUTHENTICATED NEWS MANAGEMENT STUDIO
            ================================================================= */
          <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-10 sm:py-14 space-y-10">
            {/* Top Admin Header Bar */}
            <div className="rounded-3xl bg-[#020b1f] text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 border border-white/10 shadow-xl">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f4d26d] mb-1">
                  TECHZCONSULT CMS · SIGNED IN AS {adminUser?.toUpperCase()}
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  News &amp; Research Publishing Studio
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#f4d26d] bg-white/10 backdrop-blur-md border border-[#e5b53b]/50 hover:bg-white/15 transition-all"
                >
                  <span>View Live News</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setAuthToken(null);
                    setAdminUser(null);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {statusBanner && (
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between gap-4 text-sm font-medium ${
                  statusBanner.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {statusBanner.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  )}
                  <span>{statusBanner.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStatusBanner(null)}
                  className="p-1 rounded-lg hover:bg-black/5 cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              {/* LEFT: PUBLISH NEW ARTICLE FORM */}
              <div className="xl:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm">
                <div className="flex items-center gap-3 pb-5 mb-6 border-b border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#020b1f]">Publish New News Article</h2>
                    <p className="text-xs text-slate-500">
                      Upload new photos, add title, excerpt, sub-headings, and body text.
                    </p>
                  </div>
                </div>

                <form onSubmit={handlePublishArticle} className="space-y-6">
                  {/* News Title */}
                  <div>
                    <label
                      htmlFor="news-title"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      News Title *
                    </label>
                    <input
                      id="news-title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter compelling news headline"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:outline-none"
                    />
                  </div>

                  {/* Subtitle & Excerpt */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="news-subtitle"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Subtitle
                      </label>
                      <input
                        id="news-subtitle"
                        type="text"
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        placeholder="Supporting deck line on article page"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="news-label"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Badge / Report Label
                      </label>
                      <input
                        id="news-label"
                        type="text"
                        value={reportLabel}
                        onChange={(e) => setReportLabel(e.target.value)}
                        placeholder="e.g. COMPANY NEWS, RESEARCH REPORT"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="news-excerpt"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Excerpt (Short Preview Summary) *
                    </label>
                    <textarea
                      id="news-excerpt"
                      rows={2}
                      required
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      placeholder="Brief 1-2 sentence excerpt shown in news preview cards..."
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:outline-none resize-y"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label
                      htmlFor="news-category"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Category
                    </label>
                    <select
                      id="news-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as NewsCategory)}
                      className="w-full px-3.5 py-3 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#0044ff] focus:outline-none"
                    >
                      {VALID_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Cover Photo Upload OR Curated Preset */}
                  <div className="rounded-2xl bg-[#f5f8fd] border border-slate-200 p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#020b1f]">
                        <ImageIcon className="w-4 h-4 text-[#0044ff]" />
                        Cover Photo (Upload New Photo or Select Preset)
                      </span>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={trending}
                          onChange={(e) => setTrending(e.target.checked)}
                          className="rounded accent-[#c8931a]"
                        />
                        <Flame className="w-3.5 h-3.5 text-[#b47d0f]" />
                        <span>Mark as Trending</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <label className="flex flex-col items-center justify-center p-5 rounded-xl border-2 border-dashed border-slate-300 bg-white hover:border-[#0044ff] transition-colors cursor-pointer text-center">
                        <Upload className="w-5 h-5 text-[#0044ff] mb-1.5" />
                        <span className="text-xs font-bold text-[#020b1f]">
                          {coverPhotoFile ? coverPhotoFile.name : 'Upload New Cover Photo'}
                        </span>
                        <span className="text-[11px] text-slate-500 mt-0.5">
                          JPG, PNG, or WebP (max 4 MB)
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleCoverFileChange}
                          className="sr-only"
                        />
                      </label>

                      <div className="space-y-2">
                        <label
                          htmlFor="preset-cover"
                          className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
                        >
                          Or Choose Curated Editorial Photo
                        </label>
                        <select
                          id="preset-cover"
                          value={presetCoverImage}
                          onChange={(e) => setPresetCoverImage(e.target.value)}
                          disabled={Boolean(coverPhotoFile)}
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 bg-white disabled:opacity-50"
                        >
                          {PRESET_IMAGE_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.key}>
                              {opt.label}
                            </option>
                          ))}
                        </select>

                        {coverPhotoFile && (
                          <button
                            type="button"
                            onClick={() => {
                              setCoverPhotoFile(null);
                              if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
                              setCoverPreviewUrl(null);
                            }}
                            className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                          >
                            Remove uploaded file
                          </button>
                        )}
                      </div>
                    </div>

                    {coverPreviewUrl && (
                      <div className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-200">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={coverPreviewUrl}
                          alt="Uploaded cover preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Optional Secondary Inline Photo */}
                    <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Optional Inline Secondary Photo
                        </label>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => setSecondaryPhotoFile(e.target.files?.[0] ?? null)}
                          className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-white file:text-xs file:font-semibold file:text-[#020b1f] file:cursor-pointer"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="secondary-caption"
                          className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                        >
                          Secondary Photo Caption
                        </label>
                        <input
                          id="secondary-caption"
                          type="text"
                          value={secondaryImageCaption}
                          onChange={(e) => setSecondaryImageCaption(e.target.value)}
                          placeholder="Optional caption for inline image"
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:border-[#0044ff] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Sub-Headings & Article Body Sections */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Sub-Headings &amp; Article Text Sections *
                      </span>
                      <button
                        type="button"
                        onClick={handleAddSection}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Sub-Heading</span>
                      </button>
                    </div>

                    {sections.map((sec, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0044ff]">
                            Section 0{idx + 1}
                          </span>
                          {sections.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSection(idx)}
                              className="text-xs text-red-600 hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          required
                          value={sec.heading}
                          onChange={(e) =>
                            setSections((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, heading: e.target.value } : item
                              )
                            )
                          }
                          placeholder="Sub-heading title"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#0044ff] focus:outline-none"
                        />
                        <textarea
                          rows={4}
                          required
                          value={sec.body}
                          onChange={(e) =>
                            setSections((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, body: e.target.value } : item
                              )
                            )
                          }
                          placeholder="Write body paragraphs here (press Enter for new paragraphs)..."
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#0044ff] focus:outline-none resize-y"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Key Takeaways */}
                  <div>
                    <label
                      htmlFor="news-takeaways"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Key Takeaways (One per line, optional)
                    </label>
                    <textarea
                      id="news-takeaways"
                      rows={3}
                      value={takeawaysText}
                      onChange={(e) => setTakeawaysText(e.target.value)}
                      placeholder="Enter bullet highlights, one per line..."
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={publishing}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 disabled:opacity-60 transition-all shadow-[0_10px_28px_-6px_rgba(200,147,26,0.5)] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{publishing ? 'Publishing Article...' : 'Publish News Article'}</span>
                  </button>
                </form>
              </div>

              {/* RIGHT: EXISTING ARTICLES MANAGER (VIEW & DELETE) */}
              <div className="xl:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
                  <div>
                    <h2 className="text-xl font-bold text-[#020b1f]">Published Articles</h2>
                    <p className="text-xs text-slate-500">
                      {articles.length} live stories in Techzconsult News
                    </p>
                  </div>
                </div>

                {loadingArticles ? (
                  <p className="text-sm text-slate-500 py-8 text-center">Loading articles...</p>
                ) : articles.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    No published articles yet. Create one using the form.
                  </p>
                ) : (
                  <div className="space-y-4 max-h-[820px] overflow-y-auto pr-1">
                    {articles.map((article) => {
                      const isConfirming = confirmDeleteSlug === article.slug;
                      return (
                        <div
                          key={article.slug}
                          className="rounded-2xl border border-slate-200 p-4 hover:border-slate-300 transition-colors space-y-3"
                        >
                          <div className="flex items-start gap-3.5">
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                              <Image
                                src={resolveNewsImage(article.coverImage)}
                                alt={article.coverImageAlt}
                                fill
                                className="object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0044ff] mb-1">
                                <span>{article.category}</span>
                                {article.trending && (
                                  <span className="text-[#b47d0f] inline-flex items-center gap-0.5">
                                    <Flame className="w-3 h-3" />
                                    Trending
                                  </span>
                                )}
                              </div>
                              <h3 className="text-sm font-bold text-[#020b1f] leading-snug line-clamp-2">
                                {article.title}
                              </h3>
                              <p className="text-xs text-slate-500 mt-1">{article.date}</p>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-3">
                            <Link
                              href={`/news/${article.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0044ff] hover:underline"
                            >
                              <span>Open Page</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>

                            {isConfirming ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteArticle(article.slug)}
                                  disabled={deletingSlug === article.slug}
                                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 cursor-pointer"
                                >
                                  {deletingSlug === article.slug ? 'Deleting...' : 'Confirm Delete'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteSlug(null)}
                                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteSlug(article.slug)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
