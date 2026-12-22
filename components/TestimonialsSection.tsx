'use client';

import React from 'react';
import { Quote } from 'lucide-react';

const CLIENT_TESTIMONIALS = [
  {
    index: '01',
    quote:
      'Techzconsult rebuilt our core operations portal ahead of schedule and eliminated the bottlenecks our branches had struggled with for years. Their engineers communicate clearly, anticipate edge cases early, and treat our business outcomes as their own.',
    author: 'Nadeesha Wijesinghe',
    role: 'Director of Operations',
    practice: 'Full Stack Engineering',
  },
  {
    index: '02',
    quote:
      'Instead of pitching abstract AI hype, the Techzconsult team audited our document workflows and delivered a private automation pipeline our analysts rely on every single day. Turnaround time dropped dramatically within the first month.',
    author: 'Rohan Senanayake',
    role: 'Head of Digital Strategy',
    practice: 'AI Engineering',
  },
  {
    index: '03',
    quote:
      'The Psychological Safety and 10X Leadership workshops transformed how our managers run team meetings and give feedback. People speak up earlier, collaborate across departments with genuine trust, and take real ownership of results.',
    author: 'Farhana Cassim',
    role: 'Chief People Officer',
    practice: '10X Leadership Academy',
  },
  {
    index: '04',
    quote:
      'Expanding our finance, customer care, and business development capacity through Techzconsult gave us seasoned professionals who integrated seamlessly into our daily workflows. Their governance and responsiveness set them apart.',
    author: 'Dinesh Karunaratne',
    role: 'Managing Partner',
    practice: 'Business Process Outsourcing',
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-label="Client Testimonials"
      className="w-full bg-[#f8fafc] border-b border-slate-200/80 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-3">
              Client Voices
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#091326] tracking-[-0.025em] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              What leaders say about partnering with Techzconsult.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md lg:ml-auto">
              Feedback from executives and teams across technology delivery, applied AI, corporate leadership development, and managed business operations.
            </p>
          </div>
        </div>

        {/* 2x2 Architectural Editorial Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CLIENT_TESTIMONIALS.map((item) => (
            <article
              key={item.index}
              className="group bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-10 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#0044ff]/50 hover:shadow-[0_24px_50px_-22px_rgba(0,68,255,0.22)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-500">
                    <span className="font-bold text-[#0044ff] tabular-nums">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="group-hover:text-[#091326] transition-colors">{item.practice}</span>
                  </div>
                  <Quote className="w-5 h-5 text-slate-300 group-hover:text-[#0044ff] group-hover:scale-110 transition-all duration-300 shrink-0" aria-hidden="true" />
                </div>

                <blockquote className="font-body text-[16px] sm:text-[17.5px] leading-[1.7] text-[#1e293b] mb-8">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 border-t border-slate-100 group-hover:border-blue-100 transition-colors flex items-center justify-between gap-4">
                <div>
                  <p className="text-[15px] font-bold text-[#091326] group-hover:text-[#0044ff] transition-colors">{item.author}</p>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
