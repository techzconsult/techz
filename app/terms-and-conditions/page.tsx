import React from 'react';
import Link from 'next/link';
import {
  Scale,
  AlertTriangle,
  FileCheck2,
  ShieldCheck,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { CONTACT_INFO } from '@/lib/services-data';

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms & Legal Capacity',
    paragraphs: [
      'These Terms and Conditions ("Terms") govern your access to and use of the website, digital tools, software plugins, advisory consultations, engineering services, 10X Leadership Academy corporate training programmes, and Business Process Outsourcing (BPO) services provided by Techzconsult (Powered by Z Innovation), located at 28/21 Mylvaganam Road, Navatkerny, Batticaloa, Democratic Socialist Republic of Sri Lanka ("Techzconsult", "we", "us", or "our").',
      'By accessing this website, purchasing any software tool or plugin, submitting a BPO or training brief, or executing a commercial engagement with Techzconsult, you confirm that you possess the requisite legal capacity under Sri Lankan contract law (and corporate authority where acting on behalf of an organization) to be legally bound by these Terms.',
    ],
  },
  {
    id: 'scope-of-services',
    number: '02',
    title: 'Scope of Services & Engagement Agreements',
    paragraphs: [
      'Techzconsult operates across five core practice areas: (1) Full Stack Engineering, (2) AI Engineering, (3) Corporate Training & Development (including the 10X Leadership Academy and Psychological Safety in the Workplace programme), (4) Multi-Function Business Process Outsourcing (covering Business Development, Human Resources, Finance, Administration, Customer Care, and Technical Operations), and (5) Social Media Management (covering brand strategy, content creation, community management, and paid social campaigns).',
      'Specific deliverables, project timelines, service level expectations, fee schedules, and acceptance criteria for commercial engagements are governed by a formal written Master Services Agreement (MSA), Statement of Work (SOW), Training Proposal, or BPO Service Contract executed between Techzconsult and the Client. In the event of any conflict between these general Terms and a signed Client Agreement, the express written provisions of the signed Client Agreement shall prevail.',
    ],
  },
  {
    id: 'return-refund-policy',
    number: '03',
    title: 'Return, Cancellation & Refund Policy (Strict Conditions)',
    highlight: true,
    paragraphs: [
      'A. SOFTWARE TOOLS, PLUGINS, MODULES & DIGITAL LICENSES — STRICTLY NON-REFUNDABLE: All purchases of software tools, plugins, extensions, templates, API integrations, source modules, or digital licenses supplied or sold by Techzconsult are FINAL and STRICTLY NON-REFUNDABLE once purchased, downloaded, provisioned, or activated. Because digital tools and plugins are intangible electronic goods delivered immediately upon purchase, no returns, exchanges, chargebacks, or monetary refunds shall be granted under any circumstances, save where required by a mandatory non-excludable provision of Sri Lankan law.',
      'B. CONSULTANCY, ADVISORY, ENGINEERING, TRAINING & BPO CHARGES — SUBJECT TO WRITTEN AGREEMENT CONDITIONS: Consultancy fees, technical advisory retainers, software engineering milestones, corporate training bookings, and BPO service charges are NOT automatically refundable. Any eligibility for a partial refund, fee credit, rescheduling, or pro-rata adjustment of consultancy or service charges shall be evaluated strictly in accordance with the specific terms, milestone sign-off conditions, notice periods, and termination clauses expressly agreed in the signed Client Agreement / Statement of Work (SOW).',
      'C. WORK PERFORMED & THIRD-PARTY EXPENSES: Fees corresponding to completed consultancy hours, delivered discovery blueprints, reserved facilitator dates, recruited BPO personnel onboarding, or third-party cloud/API subscriptions incurred on the Client’s behalf are strictly non-refundable.',
      'D. DISPUTED BILLING WINDOW: Any billing discrepancy or refund eligibility claim under an active Client Agreement must be submitted in writing to info@techzconsult.com within seven (7) business days of invoice issuance, citing the governing clause of the executed agreement.',
    ],
  },
  {
    id: 'pricing-taxes',
    number: '04',
    title: 'Fees, Invoicing & Sri Lankan Statutory Taxes',
    paragraphs: [
      'All quoted fees are denominated in Sri Lankan Rupees (LKR) or United States Dollars (USD) as specified in the applicable invoice or agreement. Unless expressly stated otherwise, quoted fees exclude applicable statutory levies, Value Added Tax (VAT), Social Security Contribution Levy (SSCL), withholding taxes, and bank transfer or foreign exchange charges mandated under Sri Lankan fiscal legislation.',
      'Invoices are payable within the credit period specified on the invoice. Techzconsult reserves the right to suspend ongoing consultancy, software deployment, training delivery, or BPO operations in the event of overdue undisputed payments.',
    ],
  },
  {
    id: 'intellectual-property',
    number: '05',
    title: 'Intellectual Property Rights (Intellectual Property Act No. 36 of 2003)',
    paragraphs: [
      'All website content, trademarks, the Techzconsult and Z Innovation brand marks, 10X Leadership Academy courseware, training slides, methodologies, pre-existing code libraries, software tools, and plugins remain the exclusive intellectual property of Techzconsult protected under the Intellectual Property Act, No. 36 of 2003 of Sri Lanka and international copyright conventions.',
      'For bespoke Full Stack or AI Engineering engagements, assignment of client-specific deliverable intellectual property occurs strictly upon receipt of full and final payment under the governing MSA/SOW, excluding Techzconsult’s pre-existing frameworks, tools, and general know-how for which a non-exclusive license is granted where required to operate the deliverable.',
      'Unauthorized reproduction, redistribution, resale, reverse engineering, or commercial sharing of Techzconsult plugins, tools, or 10X Leadership Academy training materials is strictly prohibited.',
    ],
  },
  {
    id: 'client-obligations',
    number: '06',
    title: 'Client Responsibilities, BPO Governance & Electronic Transactions',
    paragraphs: [
      'Clients engaging Techzconsult for BPO, engineering, or corporate training agree to provide timely access to required briefs, lawful workplace instructions, accurate role compensation disclosures, and designated project points of contact. Clients shall not solicit or directly hire Techzconsult employees, trainers, or BPO specialists assigned to their engagement without prior written consent and agreed placement terms during the engagement and for twelve (12) months thereafter.',
      'Pursuant to the Electronic Transactions Act, No. 19 of 2006 (as amended by Act No. 25 of 2017) of Sri Lanka, electronic proposals, digital signatures, email confirmations, and online form submissions carry full legal validity and evidentiary force.',
    ],
  },
  {
    id: 'acceptable-use',
    number: '07',
    title: 'Prohibited Conduct & Cyber Security (Computer Crimes Act No. 24 of 2007)',
    paragraphs: [
      'Users must not attempt unauthorized access to Techzconsult systems, administrative portals, source repositories, or client environments; introduce malware or automated scraping attacks; or impersonate any individual or entity. Any unauthorized interference constitutes an actionable civil wrong and a criminal offence prosecutable under the Computer Crimes Act, No. 24 of 2007 of Sri Lanka.',
    ],
  },
  {
    id: 'confidentiality-liability',
    number: '08',
    title: 'Confidentiality, Disclaimers & Limitation of Liability',
    paragraphs: [
      'Both parties undertake to preserve the strict confidentiality of proprietary commercial, technical, HR, and financial information exchanged during an engagement.',
      'Except as expressly warranted in a signed Client Agreement, all website content, tools, and plugins are provided on an "as-is" and "as-available" basis to the fullest extent permitted under the Consumer Affairs Authority Act, No. 9 of 2003 and Sri Lankan law. Techzconsult shall not be liable for indirect, incidental, punitive, or consequential damages (including loss of profits, revenue, or goodwill). Techzconsult’s aggregate liability arising out of any engagement shall not exceed the total professional fees actually paid by the Client to Techzconsult for the specific service giving rise to the claim during the preceding three (3) months.',
    ],
  },
  {
    id: 'governing-law-disputes',
    number: '09',
    title: 'Force Majeure, Governing Law & Dispute Resolution (Sri Lanka)',
    paragraphs: [
      'Neither party shall be liable for delays caused by Force Majeure events beyond reasonable control, including natural disasters, power or telecommunications disruptions, governmental orders, civil unrest, or public emergencies.',
      'These Terms and any dispute or claim arising out of or in connection with them shall be governed by and construed exclusively in accordance with the laws of the Democratic Socialist Republic of Sri Lanka. Parties shall first endeavour to resolve any dispute amicably through senior executive negotiation within thirty (30) days. Failing amicable settlement, disputes shall be referred to and finally resolved by arbitration conducted in Sri Lanka in accordance with the Arbitration Act, No. 11 of 1995, with the courts of Sri Lanka exercising exclusive supervisory jurisdiction.',
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8fd] text-[#081226]">
      <SiteHeader />

      <main className="flex-1">
        {/* Top Legal Masthead */}
        <section className="relative bg-[#020b1f] text-white py-16 sm:py-22 border-b border-white/10 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[420px] rounded-full bg-radial from-[#0051ff]/25 via-[#c8931a]/12 to-transparent blur-3xl"
            aria-hidden="true"
          />
          <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#f4d26d] mb-4">
              <Scale className="w-4 h-4" />
              <span>LEGAL TERMS, COMMERCIAL GOVERNANCE &amp; REFUND POLICY · SRI LANKA</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.1] max-w-3xl mb-4">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-6">
              Comprehensive commercial terms, intellectual property protections, return and refund policies, and dispute resolution clauses governed by the laws of the Democratic Socialist Republic of Sri Lanka.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-[#f4d26d]" />
                Effective Date: November 2026
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00d4ff]" />
                Governing Law: Sri Lanka
              </span>
            </div>
          </div>
        </section>

        {/* Key Refund Policy Summary Callout Banner */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 pt-12">
          <div className="rounded-3xl bg-gradient-to-r from-[#020b1f] via-[#07183c] to-[#020b1f] text-white p-7 sm:p-9 border border-[#e5b53b]/50 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f4d26d]">
                  IMPORTANT NOTICE — RETURN &amp; REFUND POLICY SUMMARY
                </p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  <strong className="text-white">Tools &amp; Plugins:</strong> Any software tool, plugin, digital add-on, or license purchase{' '}
                  <strong className="text-[#f4d26d]">cannot be refunded</strong> once purchased or delivered.{' '}
                  <strong className="text-white">Consultancy &amp; Service Charges:</strong> Refunds or adjustments for consultancy, engineering, training, or BPO fees apply{' '}
                  <strong className="text-[#f4d26d]">strictly under specific conditions stipulated in your signed Client Agreement</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Split */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Clause Navigator */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b47d0f] mb-4">
                  Terms &amp; Clauses
                </p>
                <nav className="space-y-1.5" aria-label="Terms and Conditions Navigation">
                  {TERMS_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={`flex items-start gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                        sec.highlight
                          ? 'bg-amber-50 text-[#020b1f] font-bold border border-[#e5b53b]/50'
                          : 'text-slate-700 hover:bg-blue-50 hover:text-[#0044ff]'
                      }`}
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
                  Legal &amp; Commercial Desk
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
                  href="/privacy-policy"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-xs font-bold text-[#020b1f] bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] hover:brightness-105 transition-all"
                >
                  <span>View Privacy Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Full Legal Clauses */}
            <div className="lg:col-span-8 space-y-6">
              {TERMS_SECTIONS.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className={`scroll-mt-28 rounded-3xl p-7 sm:p-9 shadow-xs space-y-4 ${
                    sec.highlight
                      ? 'bg-amber-50/70 border-2 border-[#e5b53b]'
                      : 'bg-white border border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-bold tabular-nums ${
                        sec.highlight
                          ? 'bg-gradient-to-r from-[#c8931a] via-[#e5b53b] to-[#f4d26d] text-[#020b1f]'
                          : 'bg-blue-50 text-[#0044ff]'
                      }`}
                    >
                      Clause {sec.number}
                    </span>
                    {sec.highlight && (
                      <span className="text-xs font-bold uppercase tracking-wider text-[#9a6b0c]">
                        Return &amp; Refund Governance
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#020b1f] tracking-tight">
                    {sec.title}
                  </h2>
                  {sec.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15.5px] text-slate-700 leading-[1.8]"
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
