'use client';

import React from 'react';
import Image from 'next/image';

const CLIENT_LOGOS = [
  { src: '/assets/clients/client-01.png', alt: 'Multicolour Globe Events' },
  { src: '/assets/clients/client-02.jpeg', alt: 'Techzconsult Client Partner 02' },
  { src: '/assets/clients/client-03.jpeg', alt: 'Techzconsult Client Partner 03' },
  { src: '/assets/clients/client-04.webp', alt: 'Techzconsult Client Partner 04' },
  { src: '/assets/clients/client-05.png', alt: 'Techzconsult Client Partner 05' },
  { src: '/assets/clients/client-06.png', alt: 'Techzconsult Client Partner 06' },
  { src: '/assets/clients/client-07.png', alt: 'Techzconsult Client Partner 07' },
  { src: '/assets/clients/client-08.png', alt: 'Techzconsult Client Partner 08' },
  { src: '/assets/clients/client-09.png', alt: 'Techzconsult Client Partner 09' },
  { src: '/assets/clients/client-10.png', alt: 'Techzconsult Client Partner 10' },
  { src: '/assets/clients/client-11.png', alt: 'Techzconsult Client Partner 11' },
  { src: '/assets/clients/client-12.png', alt: 'Techzconsult Client Partner 12' },
  { src: '/assets/clients/client-13.png', alt: 'Techzconsult Client Partner 13' },
  { src: '/assets/clients/client-14.png', alt: 'Techzconsult Client Partner 14' },
  { src: '/assets/clients/client-15.png', alt: 'Techzconsult Client Partner 15' },
];

export default function ClientsMarquee() {
  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="w-full bg-white border-b border-slate-200/80 py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 mb-10 sm:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0044ff] mb-2.5">
              Trusted Partnerships
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#091326] tracking-[-0.025em] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Our Clients
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Organisations across diverse industries trust Techzconsult to deliver reliable engineering, leadership development, and business operations.
          </p>
        </div>
      </div>

      {/* Seamless Slow Leftward Logo Marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Soft edge fade masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent z-10"
          aria-hidden="true"
        />

        <div className="client-marquee-track py-2">
          {/* Track Set 1 */}
          <div className="flex items-center gap-5 sm:gap-7 pr-5 sm:pr-7 shrink-0">
            {CLIENT_LOGOS.map((logo, idx) => (
              <div
                key={`set1-${idx}`}
                className="group h-22 sm:h-24 w-44 sm:w-52 px-5 py-3.5 rounded-2xl bg-white border border-slate-200/85 hover:border-[#0044ff]/50 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(0,68,255,0.22)] transition-all duration-300 flex items-center justify-center shrink-0"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    sizes="208px"
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Track Set 2 (exact duplicate for seamless infinite leftward glide) */}
          <div
            className="flex items-center gap-5 sm:gap-7 pr-5 sm:pr-7 shrink-0"
            aria-hidden="true"
          >
            {CLIENT_LOGOS.map((logo, idx) => (
              <div
                key={`set2-${idx}`}
                className="group h-22 sm:h-24 w-44 sm:w-52 px-5 py-3.5 rounded-2xl bg-white border border-slate-200/85 hover:border-[#0044ff]/50 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(0,68,255,0.22)] transition-all duration-300 flex items-center justify-center shrink-0"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={logo.src}
                    alt=""
                    fill
                    sizes="208px"
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
