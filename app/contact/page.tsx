'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Send,
  Globe,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { CONTACT_INFO } from '@/lib/services-data';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim() || !formState.phone.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
      <SiteHeader />

      {/* Main Contact Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Dark Blue Banner */}
        <section className="relative bg-[#020b1f] text-white py-14 sm:py-20 border-b border-[#0d2558]/60 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 right-10 w-[480px] h-[480px] rounded-full bg-radial from-[#0051ff]/20 via-[#002266]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />
          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#00d4ff] mb-3">
              GET IN TOUCH WITH TECHZCONSULT
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.15] max-w-2xl mb-4">
              Let&apos;s Build, Innovate and Scale Together.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Connect with our engineering, AI, corporate training, and business operations team in Sri Lanka to discuss how we can turn your business ambitions into measurable progress.
            </p>
          </div>
        </section>

        {/* Two-Column Split: Left = Sri Lanka Contact Info, Right = Contact Us Form */}
        <section className="max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* LEFT COLUMN: Sri Lanka Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-5 bg-[#020b1f] text-white rounded-3xl p-8 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden shadow-xl border border-[#0d2558]/70"
            >
              <div
                className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-radial from-[#0055ff]/25 to-transparent blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-[#00d4ff] text-xs font-bold uppercase tracking-[0.18em] mb-3">
                  <Globe className="w-4 h-4" />
                  <span>Regional Office</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
                  {CONTACT_INFO.country}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-10">
                  Reach out directly to our Sri Lanka office via phone, email, or visit us at our Batticaloa hub.
                </p>

                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0b63f6]/20 border border-[#1d7dfa]/40 flex items-center justify-center text-[#00d4ff] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Office Number
                      </p>
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="text-lg sm:text-xl font-semibold text-white hover:text-[#00d4ff] transition-colors"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0b63f6]/20 border border-[#1d7dfa]/40 flex items-center justify-center text-[#00d4ff] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-lg sm:text-xl font-semibold text-white hover:text-[#00d4ff] transition-colors break-all"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0b63f6]/20 border border-[#1d7dfa]/40 flex items-center justify-center text-[#00d4ff] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Address
                      </p>
                      <p className="text-base sm:text-lg font-medium text-white leading-snug">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-10 mt-10 border-t border-white/15 flex items-center justify-between text-xs text-slate-400">
                <span>Techzconsult · Powered by Z Innovation</span>
                <span>{CONTACT_INFO.country}</span>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Contact Us Form */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 lg:p-12 shadow-sm border border-slate-200 flex flex-col justify-center"
            >
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0044ff] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0f172a]">
                    Thank You for Contacting Techzconsult
                  </h3>
                  <p className="text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    We have received your message from{' '}
                    <span className="font-semibold text-slate-900">{formState.fullName}</span>. Our team will contact you at{' '}
                    <span className="font-semibold text-[#0044ff]">{formState.email}</span> or{' '}
                    <span className="font-semibold text-slate-900">{formState.phone}</span> shortly.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                        `Inquiry from ${formState.fullName} (${formState.email})`
                      )}&body=${encodeURIComponent(
                        `Name: ${formState.fullName}\nEmail: ${formState.email}\nPhone: ${formState.phone}\n\nMessage:\n${formState.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 transition-all shadow-md"
                    >
                      <span>Send Directly via Email (info@techzconsult.com)</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormState({ fullName: '', email: '', phone: '', message: '' });
                        setSubmitted(false);
                      }}
                      className="px-6 py-3.5 rounded-full text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0055ff] mb-2">
                      GET IN TOUCH · INFO@TECHZCONSULT.COM
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] tracking-tight">
                      Send Us a Message
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                      All messages submitted through this form are routed directly to{' '}
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="font-semibold text-[#0044ff] hover:underline"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      .
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+94 78 233 4112"
                          className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="How can Techzconsult help your business build, innovate and scale?"
                        className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-[#0044ff] focus:ring-2 focus:ring-[#0044ff]/15 focus:outline-none transition-all resize-y"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] ring-1 ring-inset ring-white/50 hover:brightness-105 active:scale-[0.99] transition-all shadow-[0_10px_28px_-6px_rgba(200,147,26,0.5)] cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
