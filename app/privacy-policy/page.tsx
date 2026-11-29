import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Globe, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { CONTACT_INFO } from '@/lib/services-data';

const PRIVACY_SECTIONS = [
  {
    id: 'regulatory-framework',
    number: '01',
    title: 'Regulatory Framework & Statutory Compliance (Sri Lanka)',
    paragraphs: [
      'Techzconsult (Powered by Z Innovation), operating from Batticaloa, Democratic Socialist Republic of Sri Lanka ("Techzconsult", "we", "our", or "us"), is committed to safeguarding the privacy, integrity, and confidentiality of personal data entrusted to us by clients, prospective clients, training participants, business process outsourcing partners, and website visitors.',
      'This Privacy Policy is drafted and maintained in strict accordance with the Personal Data Protection Act, No. 9 of 2022 of Sri Lanka ("PDPA"), the Electronic Transactions Act, No. 19 of 2006 (as amended by Act No. 25 of 2017), the Computer Crimes Act, No. 24 of 2007, and applicable guidelines issued by the Data Protection Authority of Sri Lanka ("DPA"). Where we process personal data for international clients, we apply equivalent contractual and technical safeguards.',
    ],
  },
  {
    id: 'controller-details',
    number: '02',
    title: 'Identity of the Data Controller',
    paragraphs: [
      `For the purposes of Section 5 and Schedule I of the Personal Data Protection Act, No. 9 of 2022, Techzconsult acts as the Data Controller for personal information collected directly through our website, inquiry forms, 10X Leadership Academy registrations, Business Process Outsourcing (BPO) specification forms, and corporate communications. Our registered operational contact is ${CONTACT_INFO.address}, ${CONTACT_INFO.country} (Email: ${CONTACT_INFO.email} | Telephone: ${CONTACT_INFO.phoneDisplay}).`,
      'Where Techzconsult processes personal data strictly on behalf of an enterprise client pursuant to a signed Master Services Agreement (MSA), AI Engineering engagement, or BPO mandate, Techzconsult acts as a Data Processor bound by the client’s documented lawful instructions and a Data Processing Addendum (DPA).',
    ],
  },
  {
    id: 'categories-collected',
    number: '03',
    title: 'Categories of Personal Data We Collect',
    paragraphs: [
      'Contact & Business Inquiry Data: Full name, corporate email address, office or mobile telephone number, company name, designation, and message content submitted via our Contact Us page or direct correspondence.',
      'BPO Staffing & Operational Brief Data: Company name, company email, position titles, role requirements, responsibilities, work arrangement preferences (onsite, hybrid, or remote), compensation ranges, and weekly working hours submitted through our Business Process Outsourcing requirement form.',
      'Corporate Training & 10X Leadership Academy Data: Participant names, corporate affiliations, roles, training track selections, attendance records, feedback evaluations, and certification details.',
      'Technical & Security Metadata: Standard server logs, IP addresses, browser types, device diagnostics, and security audit telemetry strictly necessary to protect our digital infrastructure against unauthorized intrusion under the Computer Crimes Act, No. 24 of 2007.',
    ],
  },
  {
    id: 'lawful-basis',
    number: '04',
    title: 'Lawful Bases for Processing (Schedule I & II of the PDPA)',
    paragraphs: [
      'Techzconsult processes personal data strictly on lawful grounds recognized under the Sri Lankan PDPA, namely: (a) explicit, informed, and freely given consent of the Data Subject; (b) necessity for the performance of a contract or pre-contractual steps requested by you (such as preparing an engineering, AI, training, or BPO proposal); (c) compliance with legal and statutory obligations under Sri Lankan law (including Inland Revenue, labour, and corporate governance statutes); and (d) legitimate interests pursued by Techzconsult, provided such interests do not override the fundamental rights and freedoms of the Data Subject.',
      'We do not sell, lease, or trade your personal data to third-party data brokers or unauthorized marketing entities.',
    ],
  },
  {
    id: 'ai-confidentiality',
    number: '05',
    title: 'Enterprise AI, Engineering & Client Data Isolation',
    paragraphs: [
      'In all AI Engineering, Full Stack Engineering, and BPO engagements, client datasets, source code, proprietary documents, and employee records are logically isolated. Techzconsult does not use confidential client data to train public third-party foundation models without explicit written authorization executed in an applicable client agreement.',
      'Access to client systems is governed by role-based least-privilege controls, multi-factor authentication, confidentiality undertakings, and auditable operational logs.',
    ],
  },
  {
    id: 'cross-border',
    number: '06',
    title: 'Cross-Border Data Transfers (Part III of the PDPA)',
    paragraphs: [
      'Because Techzconsult serves regional and international enterprises and utilizes enterprise-grade cloud hosting infrastructure, personal data may occasionally be processed or stored outside Sri Lanka. Any cross-border transfer is executed strictly in compliance with Section 26 of the Personal Data Protection Act, No. 9 of 2022, relying on adequacy determinations, binding contractual data protection clauses, or explicit Data Subject consent coupled with encryption in transit and at rest.',
    ],
  },
  {
    id: 'data-subject-rights',
    number: '07',
    title: 'Your Statutory Rights as a Data Subject',
    paragraphs: [
      'Under Part II of the Sri Lankan Personal Data Protection Act, No. 9 of 2022, you are entitled to exercise the following rights at any time by writing to our Data Protection Officer at info@techzconsult.com:',
      '• Right of Access: Request confirmation of whether we process your personal data and receive a copy thereof.\n• Right to Rectification or Completion: Request correction of inaccurate or incomplete personal data without undue delay.\n• Right to Erasure: Request deletion of your personal data where it is no longer necessary for the purpose collected, consent is withdrawn, or processing is unlawful, subject to statutory retention obligations.\n• Right to Withdraw Consent & Object: Withdraw previously granted consent or object to direct marketing or automated decision-making.\n• Right of Appeal: Lodge a complaint with the Data Protection Authority of Sri Lanka (DPA) if you believe your statutory privacy rights have been infringed.',
    ],
  },
  {
    id: 'retention-security',
    number: '08',
    title: 'Data Retention, Security Safeguards & Breach Notification',
    paragraphs: [
      'We retain personal data only for as long as necessary to fulfill contractual deliverables, resolve disputes, enforce agreements, and satisfy statutory accounting, taxation, and legal record-keeping periods prescribed under Sri Lankan law (typically up to six (6) years following contract conclusion unless a shorter or longer statutory period applies).',
      'We maintain appropriate technical and organizational security controls—including TLS encryption, server-side secret isolation, cryptographic password hashing, and access monitoring—to prevent accidental loss, destruction, or unauthorized disclosure. In the event of a personal data breach likely to pose a risk to Data Subjects, Techzconsult will notify the Data Protection Authority of Sri Lanka and affected individuals in accordance with PDPA breach notification directives.',
    ],
  },
  {
    id: 'cookies-updates',
    number: '09',
    title: 'Cookies, Third-Party Links & Policy Amendments',
    paragraphs: [
      'Our website uses strictly essential technical mechanisms required for navigation, form integrity, and security. We do not deploy intrusive cross-site tracking pixels without notice. Links to external websites are governed by those third parties’ own privacy notices.',
      'Techzconsult reserves the right to amend this Privacy Policy periodically to reflect regulatory updates from the Data Protection Authority of Sri Lanka or changes in our services. Material revisions will be reflected by updating the effective date on this page.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8fd] text-[#081226]">
      <SiteHeader />

      <main className="flex-1">
        {/* Top Legal Masthead */}
        <section className="relative bg-[#020b1f] text-white py-16 sm:py-22 border-b border-white/10 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[420px] rounded-full bg-radial from-[#0051ff]/25 via-[#c8931a]/10 to-transparent blur-3xl"
            aria-hidden="true"
          />
          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#f4d26d] mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>LEGAL &amp; DATA GOVERNANCE · SRI LANKA PDPA COMPLIANT</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.1] max-w-3xl mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-6">
              How Techzconsult (Powered by Z Innovation) collects, governs, secures, and protects personal data in compliance with the Personal Data Protection Act, No. 9 of 2022 and allied laws of Sri Lanka.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#f4d26d]" />
                Effective Date: November 2026
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#00d4ff]" />
                Jurisdiction: Democratic Socialist Republic of Sri Lanka
              </span>
            </div>
          </div>
        </section>

        {/* Body Layout: Sticky Index Left + Detailed Legal Clauses Right */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Quick Jump Index */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47d0f] mb-4">
                  Policy Sections
                </p>
                <nav className="space-y-1.5" aria-label="Privacy Policy Navigation">
                  {PRIVACY_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-start gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-[#0044ff] transition-colors"
                    >
                      <span className="font-bold text-[#0044ff] tabular-nums shrink-0">
                        {sec.number}.
                      </span>
                      <span>{sec.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-3xl bg-[#020b1f] text-white p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d26d]">
                  Data Protection Contact
                </p>
                <div className="space-y-2.5 text-xs text-slate-300">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#f4d26d] shrink-0 mt-0.5" />
                    <span>
                      {CONTACT_INFO.address}, {CONTACT_INFO.country}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#f4d26d] shrink-0" />
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#f4d26d]">
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#f4d26d] shrink-0" />
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-[#f4d26d]">
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
                <Link
                  href="/terms-and-conditions"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-xs font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all"
                >
                  <span>Read Terms &amp; Refund Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Right Full Legal Text */}
            <div className="lg:col-span-8 space-y-6">
              {PRIVACY_SECTIONS.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-xs space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-blue-50 text-[#0044ff] text-xs font-bold tabular-nums">
                      Clause {sec.number}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#020b1f] tracking-tight">
                    {sec.title}
                  </h2>
                  {sec.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15.5px] text-slate-700 leading-[1.8] whitespace-pre-line"
                    >
                      {para}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
