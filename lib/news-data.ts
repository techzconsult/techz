import type { StaticImageData } from 'next/image';
import fullstackImg from '@/src/assets/images/service_fullstack_engineering_1795958455062.jpg';
import aiImg from '@/src/assets/images/service_ai_engineering_1795958455251.jpg';
import trainingImg from '@/src/assets/images/service_corporate_training_1795958456540.jpg';
import bpoImg from '@/src/assets/images/service_bpo_operations_1795958457700.jpg';
import hubImg from '@/src/assets/images/innovation_hub_colombo_1795958459297.jpg';
import futureWorkImg from '@/src/assets/images/news_future_work_team_1795963057116.jpg';
import cloudTrailsImg from '@/src/assets/images/news_cloud_architecture_1795963057054.jpg';
import whoWeAreImg from '@/src/assets/images/who_we_are_leadership_1795963059404.jpg';
import impactFullstackImg from '@/src/assets/images/impact_fullstack_tech_1795976684095.jpg';
import impactAiImg from '@/src/assets/images/impact_ai_copilot_1795976684774.jpg';
import impactBpoImg from '@/src/assets/images/impact_bpo_workspace_1795976685128.jpg';

export const WHO_WE_ARE_IMAGE = whoWeAreImg;

export type SeedImageKey =
  | 'ai'
  | 'futureWork'
  | 'cloudTrails'
  | 'bpo'
  | 'hub'
  | 'fullstack'
  | 'training'
  | 'whoWeAre'
  | 'impactFullstack'
  | 'impactAi'
  | 'impactBpo';

export const SEED_IMAGE_MAP: Record<SeedImageKey, StaticImageData> = {
  ai: aiImg,
  futureWork: futureWorkImg,
  cloudTrails: cloudTrailsImg,
  bpo: bpoImg,
  hub: hubImg,
  fullstack: fullstackImg,
  training: trainingImg,
  whoWeAre: whoWeAreImg,
  impactFullstack: impactFullstackImg,
  impactAi: impactAiImg,
  impactBpo: impactBpoImg,
};

export const PRESET_IMAGE_OPTIONS: { key: SeedImageKey; label: string }[] = [
  { key: 'impactAi', label: 'AI Computing Architecture' },
  { key: 'impactFullstack', label: 'Enterprise Server Corridor' },
  { key: 'impactBpo', label: 'Modern Operations Workspace' },
  { key: 'ai', label: 'AI Research Center' },
  { key: 'cloudTrails', label: 'Cloud & Global Connectivity' },
  { key: 'hub', label: 'Colombo Innovation Headquarters' },
  { key: 'training', label: 'Corporate Training Boardroom' },
  { key: 'whoWeAre', label: 'Executive Strategy Team' },
];

export function resolveNewsImage(imageRef: string): StaticImageData | string {
  if (imageRef in SEED_IMAGE_MAP) {
    return SEED_IMAGE_MAP[imageRef as SeedImageKey];
  }
  if (imageRef.startsWith('/api/uploads/') || imageRef.startsWith('/assets/')) {
    return imageRef;
  }
  return hubImg;
}

export type NewsCategory =
  | 'AI Engineering'
  | 'Full Stack'
  | 'Corporate Training'
  | 'BPO & Operations'
  | 'Company News';

export interface NewsArticle {
  slug: string;
  reportLabel: string;
  category: NewsCategory;
  secondaryCategories?: NewsCategory[];
  title: string;
  subtitle: string;
  excerpt: string;
  date: string;
  dateISO: string;
  readMinutes: number;
  author?: string;
  authorRole?: string;
  trending: boolean;
  /** Either a SeedImageKey (e.g. 'ai') or a safe local path ('/api/uploads/<uuid>.jpg' or '/assets/...') */
  coverImage: string;
  coverImageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryImageCaption?: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const NEWS_CATEGORIES: ('All' | NewsCategory)[] = [
  'All',
  'Company News',
  'AI Engineering',
  'Full Stack',
  'Corporate Training',
  'BPO & Operations',
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'techzconsult-10x-leadership-academy-partnership',
    reportLabel: 'STRATEGIC PARTNERSHIP',
    category: 'Corporate Training',
    secondaryCategories: ['Company News'],
    title: 'Techzconsult and 10X Leadership Academy Join Hands to Launch Strategic Partnership',
    subtitle:
      'Uniting corporate leadership transformation, workplace psychological safety, and modern business enablement for organisations across Sri Lanka and beyond.',
    excerpt:
      'Techzconsult and 10X Leadership Academy have joined hands in a strategic partnership to help businesses build stronger leaders, psychologically safe workplaces, and high-performing teams.',
    date: 'November 29, 2026',
    dateISO: '2026-11-29',
    readMinutes: 4,
    trending: true,
    coverImage: '/assets/news/partnership-handshake.png',
    coverImageAlt: 'Techzconsult and 10X Leadership Academy strategic partnership announcement handshake',
    keyTakeaways: [
      'Techzconsult and 10X Leadership Academy unite to deliver high-impact corporate training and business development programmes.',
      'Flagship offerings include Psychological Safety in the Workplace, Leadership Excellence, Emotional Intelligence, and Customer Excellence.',
      'Designed for CEOs, business owners, HR leaders, managers, and teams seeking measurable cultural and operational progress.',
    ],
    sections: [
      {
        heading: 'A Shared Mission: Develop People, Create 10X Results',
        paragraphs: [
          'Techzconsult is proud to announce a strategic partnership with 10X Leadership Academy, bringing together technology-enabled business advisory and practical leadership development under a unified vision for organisational growth.',
          'While modern systems and strategies create momentum, lasting business transformation is always powered by people. By joining hands with 10X Leadership Academy, Techzconsult strengthens its ability to help business owners, senior executives, HR professionals, and teams build trust, strengthen communication, and lead performance with clarity.',
        ],
      },
      {
        heading: 'Signature Programmes Tailored for Modern Workplaces',
        paragraphs: [
          'Through this partnership, organisations gain direct access to signature programmes including Psychological Safety in the Workplace, Leadership Excellence (Moving from Managing People to Leading Performance), Sales & Business Growth Mastery, Emotional Intelligence at Work, and Customer Excellence & Experience.',
          'Every session is built around interactive discussions, practical workplace scenarios, self-reflection, and actionable steps that teams can apply immediately inside their day-to-day operations.',
        ],
      },
      {
        heading: 'Building Resilient Teams Across Sri Lanka and Regional Markets',
        paragraphs: [
          'Together, Techzconsult and 10X Leadership Academy are committed to helping ambitious companies cultivate speak-up cultures, unlock cross-functional collaboration, and sustain long-term competitive advantage.',
        ],
      },
    ],
  },
  {
    slug: 'techzconsult-completes-eatstreet-colombo-project',
    reportLabel: 'PROJECT MILESTONE',
    category: 'Company News',
    title: 'Techzconsult Completes Digital Project for Eat Street Colombo (eatstreetcolombo.com)',
    subtitle:
      'Supporting Colombo’s most celebrated street food festival with a vibrant digital presence designed for visitors, home-grown vendors, and event partners.',
    excerpt:
      'Techzconsult has successfully completed a dedicated digital project for eatstreetcolombo.com, helping Sri Lanka’s signature street food festival connect with hundreds of thousands of visitors and local culinary brands.',
    date: 'November 28, 2026',
    dateISO: '2026-11-28',
    readMinutes: 4,
    trending: true,
    coverImage: '/assets/news/project-eatstreet.png',
    coverImageAlt: 'Eat Street Colombo street food festival digital showcase completed by Techzconsult',
    keyTakeaways: [
      'Completed a dedicated digital initiative for eatstreetcolombo.com celebrating Colombo’s iconic street food culture.',
      'Designed around high-energy visitor discovery, seamless vendor onboarding, and brand partnership engagement.',
      'All underlying project specifications and implementation details remain confidential under client delivery standards.',
    ],
    sections: [
      {
        heading: 'Celebrating Colombo’s Most Beloved Street Food Festival',
        paragraphs: [
          'Eat Street Colombo has grown into one of Sri Lanka’s most anticipated cultural and culinary gatherings, transforming Green Path Colombo into a vibrant celebration of flavour, music, and community spirit. Welcoming more than 220,000 visitors and featuring over 450 vendor participations—including 75% home-grown Sri Lankan culinary entrepreneurs—the festival has become a true showcase of local talent and creativity.',
          'Techzconsult is proud to announce the successful completion of our project for eatstreetcolombo.com, delivered in close collaboration with the festival’s organising team to reflect the unmistakable energy and warmth of the Eat Street experience.',
        ],
      },
      {
        heading: 'Connecting Visitors, Vendors, and Brand Partners Effortlessly',
        paragraphs: [
          'Large-scale public festivals bring together multiple audiences at once: families and food lovers planning their visit, passionate home-grown food vendors looking to participate, and major corporate sponsors seeking meaningful brand visibility. Our engagement focused on creating a cohesive, approachable, and inviting digital touchpoint that brings all of these journeys together smoothly.',
          'In line with Techzconsult’s confidentiality commitments to our clients, the specific project structure and underlying implementation details remain private. What stands front and centre is a bold, joyful experience built to match the excitement of Colombo’s premier street food celebration.',
        ],
      },
      {
        heading: 'Supporting Home-Grown Culture and Community Growth',
        paragraphs: [
          'Partnering with initiatives like Eat Street Colombo aligns closely with Techzconsult’s commitment to supporting standout Sri Lankan brands and experiences. As Eat Street continues to grow its reach across the island and beyond, we are proud to have played a part in bringing its digital presence to life.',
        ],
      },
    ],
  },
  {
    slug: 'techzconsult-completes-global-events-lk-project',
    reportLabel: 'PROJECT MILESTONE',
    category: 'Company News',
    title: 'Techzconsult Completes Digital Project for Global Events (globalevents.lk)',
    subtitle:
      'Partnering with Sri Lanka’s premier event architects to showcase over a decade of landmark exhibitions, corporate summits, and large-scale public experiences.',
    excerpt:
      'Techzconsult has completed a tailored digital project for globalevents.lk, supporting one of Sri Lanka’s leading event management partners across corporate, trade, and entertainment showcases.',
    date: 'November 25, 2026',
    dateISO: '2026-11-25',
    readMinutes: 4,
    trending: true,
    coverImage: '/assets/news/project-globalevents.png',
    coverImageAlt: 'Global Events Sri Lanka digital showcase completed by Techzconsult',
    keyTakeaways: [
      'Successfully delivered a refined digital project for globalevents.lk highlighting 14+ years of event leadership.',
      'Crafted to present major exhibitions, brand activations, and corporate inquiries with clarity and prestige.',
      'Project architecture and technical specifications remain strictly confidential.',
    ],
    sections: [
      {
        heading: 'Highlighting Sri Lanka’s Premier Event Architects',
        paragraphs: [
          'Global Events (globalevents.lk) has earned a distinguished reputation as one of Sri Lanka’s premier event management partners. From international trade exhibitions at SLECC and BMICH to corporate summits, brand activations, and large-scale arena spectacles, their portfolio spans more than 14 years of experience, over 127 delivered events, 163 partner brands, and more than 675,000 happy visitors.',
          'Techzconsult recently completed a dedicated project for globalevents.lk aimed at giving their work, client partnerships, and upcoming event calendar an elevated digital stage worthy of their legacy.',
        ],
      },
      {
        heading: 'A Clearer Path from Inspiration to Event Inquiry',
        paragraphs: [
          'When corporate leaders, international exhibitors, and brands evaluate an event partner, first impressions matter deeply. Our work with Global Events focused on communicating scale, credibility, and creative polish while making it effortless for prospective clients and sponsors to explore past successes and start planning their next event.',
          'Respecting our client’s privacy, all technical details and solution specifications remain confidential. Our team focused on delivering a dependable, polished outcome tailored directly to Global Events’ strategic objectives.',
        ],
      },
      {
        heading: 'Built for Ongoing Growth Across Landmark Venues',
        paragraphs: [
          'As Sri Lanka’s exhibitions, tourism, and corporate conference sectors continue to gain momentum, Global Events is uniquely positioned to lead the industry forward. Techzconsult is honoured to support their journey with a presence that matches the ambition of every event they produce.',
        ],
      },
    ],
  },
  {
    slug: 'techzconsult-completes-colombo-black-friday-festival-project',
    reportLabel: 'PROJECT MILESTONE',
    category: 'Company News',
    title: 'Techzconsult Completes Digital Project for the Colombo Black Friday Festival',
    subtitle:
      'Delivering a bold digital experience for Sri Lanka’s flagship shopping, entertainment, and lifestyle festival at SLECC Colombo.',
    excerpt:
      'Techzconsult has successfully completed the digital project for the Colombo Black Friday Festival, supporting brand sponsors, exhibitors, and festival-goers across Sri Lanka.',
    date: 'November 21, 2026',
    dateISO: '2026-11-21',
    readMinutes: 4,
    trending: true,
    coverImage: '/assets/news/project-blackfriday.png',
    coverImageAlt: 'Colombo Black Friday Festival digital showcase completed by Techzconsult',
    keyTakeaways: [
      'Delivered a high-impact digital experience for the Colombo Black Friday Festival held at SLECC Colombo.',
      'Streamlined discovery for shoppers alongside clear engagement journeys for event sponsors and exhibitors.',
      'All project structure and technical implementation details remain confidential.',
    ],
    sections: [
      {
        heading: 'Capturing the Energy of Sri Lanka’s Signature Shopping Festival',
        paragraphs: [
          'Bringing together retail leaders, lifestyle brands, entertainment, and eager shoppers under one roof at the Sri Lanka Exhibition & Convention Centre (SLECC) in Colombo, the Colombo Black Friday Festival embodies the spirit of “Shop · Experience · Celebrate Sri Lanka.”',
          'Techzconsult partnered with the organising team to complete the festival’s dedicated digital project, designed to communicate the excitement, scale, and commercial opportunity of one of the city’s most dynamic annual events.',
        ],
      },
      {
        heading: 'Empowering Sponsors, Vendors, and Festival Visitors',
        paragraphs: [
          'Major retail festivals succeed when exhibitors, sponsors, and visitors all have immediate clarity on dates, venue details, festival experiences, and participation opportunities. Our project centred on delivering an unmistakable visual identity and intuitive navigation so brands can apply to exhibit or sponsor smoothly while visitors stay informed.',
          'In keeping with Techzconsult’s confidentiality policy, the internal project setup and technical details are kept strictly private. Every decision was guided by creating a memorable, high-trust impression for participants and audiences alike.',
        ],
      },
      {
        heading: 'Delivering High-Visibility Projects Under Event Timelines',
        paragraphs: [
          'Event-driven initiatives demand sharp coordination, responsive communication, and reliable execution ahead of fixed public launch windows. Completing the Colombo Black Friday Festival project reflects Techzconsult’s dedication to delivering on time for ambitious brands and landmark public occasions.',
        ],
      },
    ],
  },
  {
    slug: 'enterprise-ai-moving-from-pilots-to-production',
    reportLabel: 'AI INSIGHT',
    category: 'AI Engineering',
    title: 'Enterprise AI in 2026: Moving from Experimental Pilots to Trusted Production Systems',
    subtitle:
      'Why forward-thinking organisations are replacing ad-hoc AI experiments with governed, source-grounded intelligence embedded directly into daily operations.',
    excerpt:
      'Explore what separates durable enterprise AI deployments from stalled proofs of concept—and how leaders measure real operational return.',
    date: 'November 18, 2026',
    dateISO: '2026-11-18',
    readMinutes: 5,
    trending: true,
    coverImage: 'impactAi',
    coverImageAlt: 'Enterprise artificial intelligence computing core visualization',
    keyTakeaways: [
      'Successful enterprise AI programmes prioritise workflow integration, accuracy verification, and clear business KPIs.',
      'Private retrieval pipelines keep proprietary company knowledge secure while grounding responses in verified documents.',
      'Continuous quality evaluation turns generative AI from an experimental demo into dependable operational infrastructure.',
    ],
    sections: [
      {
        heading: 'Beyond Early Demonstrations: The Discipline of Production AI',
        paragraphs: [
          'Across industries, organisations have moved past initial curiosity around artificial intelligence. Decision-makers are no longer asking whether AI can generate impressive prototypes—they are asking how it can reliably reduce manual workload, accelerate analysis, and uphold strict corporate governance.',
          'Transitioning from pilot to production requires shifting focus toward data hygiene, access permissions, predictable latency, and human review checkpoints so teams can rely on outputs with confidence.',
        ],
      },
      {
        heading: 'Grounding Enterprise Assistants in Verified Internal Knowledge',
        paragraphs: [
          'Generic public tools rarely understand internal policies, pricing structures, or regional regulatory obligations. By connecting AI assistants securely to curated corporate repositories with inline citations and role-based permissions, businesses unlock faster answers across legal, finance, operations, and customer support teams without exposing sensitive information.',
        ],
      },
    ],
  },
  {
    slug: 'agentic-ai-workflows-reshaping-business-operations',
    reportLabel: 'AI ENGINEERING',
    category: 'AI Engineering',
    title: 'Agentic AI Workflows: Where Autonomous Systems Deliver Measurable Operational ROI',
    subtitle:
      'How structured multi-step AI agents are streamlining document processing, compliance checks, and cross-departmental coordination.',
    excerpt:
      'A practical look at how modern enterprises design bounded, auditable AI workflows that save hours of repetitive coordination every week.',
    date: 'November 14, 2026',
    dateISO: '2026-11-14',
    readMinutes: 5,
    trending: true,
    coverImage: 'ai',
    coverImageAlt: 'AI engineering glass corridor illuminated in sapphire blue',
    keyTakeaways: [
      'Agentic workflows excel when paired with well-defined business rules, approval gates, and clear audit trails.',
      'Document reconciliation, vendor onboarding, and operational triage represent the fastest ROI entry points.',
      'Human-in-the-loop oversight ensures speed never compromises accountability or regulatory compliance.',
    ],
    sections: [
      {
        heading: 'From Single Prompts to Structured Multi-Step Execution',
        paragraphs: [
          'Early workplace AI focused on one-off text generation. Today’s highest-value enterprise systems operate as structured workflows: reading incoming operational documents, cross-checking clauses against internal standards, flagging exceptions, and preparing ready-to-approve summaries for specialists.',
          'Rather than replacing domain experts, well-designed agentic pipelines remove tedious clerical friction so teams can concentrate on complex judgment and client relationships.',
        ],
      },
      {
        heading: 'Designing Guardrails That Build Executive Trust',
        paragraphs: [
          'Every automated workflow operating on business-critical data needs transparent logging, deterministic validation checks, and escalation paths whenever confidence drops below threshold. Building trust into the workflow from day one ensures broad adoption across departments.',
        ],
      },
    ],
  },
  {
    slug: 'ai-governance-data-privacy-enterprise-intelligence',
    reportLabel: 'RESEARCH BRIEF',
    category: 'AI Engineering',
    title: 'AI Governance & Data Privacy: Building Safe Foundations for Enterprise Intelligence',
    subtitle:
      'Essential architectural and policy safeguards for deploying private AI models across regulated sectors and multi-country operations.',
    excerpt:
      'Why data sovereignty, role-based access control, and continuous output auditing have become non-negotiable pillars of modern AI engineering.',
    date: 'November 10, 2026',
    dateISO: '2026-11-10',
    readMinutes: 5,
    trending: false,
    coverImage: 'cloudTrails',
    coverImageAlt: 'Global cloud connectivity and data governance light architecture',
    keyTakeaways: [
      'Data privacy starts with keeping proprietary corporate information isolated from external public model training.',
      'Inherited access permissions guarantee employees only retrieve AI insights from documents they are authorised to view.',
      'Ongoing automated testing detects drift, bias, and compliance issues before they affect customers.',
    ],
    sections: [
      {
        heading: 'Making Security an Enabler of AI Velocity',
        paragraphs: [
          'Many promising AI initiatives stall during security or legal review because privacy controls were treated as an afterthought. Organisations that embed data boundaries, encryption, and access governance from the outset move through compliance faster and scale across departments smoothly.',
        ],
      },
      {
        heading: 'Operational Visibility Across Every AI Touchpoint',
        paragraphs: [
          'Clear telemetry around usage patterns, cost per task, source attribution, and accuracy benchmarks empowers leadership teams to expand AI adoption responsibly across finance, logistics, retail, and professional services.',
        ],
      },
    ],
  },
  {
    slug: 'modern-cloud-platform-engineering-zero-downtime',
    reportLabel: 'ENGINEERING BRIEF',
    category: 'Full Stack',
    title: 'Modern Platform Engineering: Scaling Digital Products Without Operational Downtime',
    subtitle:
      'How incremental modernisation, automated release pipelines, and resilient cloud architecture help enterprises ship faster with confidence.',
    excerpt:
      'Learn how ambitious organisations retire legacy bottlenecks and achieve reliable, high-speed software delivery across growing customer bases.',
    date: 'November 06, 2026',
    dateISO: '2026-11-06',
    readMinutes: 6,
    trending: true,
    coverImage: 'impactFullstack',
    coverImageAlt: 'Modern glass enterprise server and cloud engineering corridor',
    keyTakeaways: [
      'Incremental modernisation avoids the high risk and operational disruption of all-at-once system rewrites.',
      'Automated testing and progressive deployment pipelines make routine releases fast, safe, and repeatable.',
      'Observability across frontend and backend layers reduces incident resolution times significantly.',
    ],
    sections: [
      {
        heading: 'Overcoming the Hidden Cost of Aging Software Cores',
        paragraphs: [
          'Legacy business platforms often accumulate years of tightly coupled code that makes even routine feature enhancements slow and risky. Weekend maintenance freezes, manual testing cycles, and fragile deployment scripts directly limit how fast a company can respond to market shifts.',
          'Modern full stack engineering addresses this systematically—introducing clean modular boundaries, resilient data layers, and automated delivery gates that protect uptime while accelerating release cadence.',
        ],
      },
      {
        heading: 'Performance and Reliability as Competitive Differentiators',
        paragraphs: [
          'Customers and internal teams alike expect sub-second responsiveness across web and mobile touchpoints. Investing in sound architecture, automated quality assurance, and proactive monitoring ensures digital platforms scale smoothly through peak seasonal traffic and international expansion.',
        ],
      },
    ],
  },
  {
    slug: 'api-first-digital-ecosystems-enterprise-scale',
    reportLabel: 'TECHNICAL INSIGHT',
    category: 'Full Stack',
    title: 'API-First Digital Ecosystems: Preparing Core Business Platforms for Long-Term Scale',
    subtitle:
      'Why decoupled, cleanly documented service interfaces empower enterprises to launch new channels, mobile apps, and AI integrations rapidly.',
    excerpt:
      'Discover how API-first design unlocks flexibility across partner integrations, omnichannel customer portals, and internal operational tools.',
    date: 'November 01, 2026',
    dateISO: '2026-11-01',
    readMinutes: 5,
    trending: false,
    coverImage: 'hub',
    coverImageAlt: 'Architectural glass innovation headquarters illuminated at twilight',
    keyTakeaways: [
      'API-first design decouples user interfaces from core business logic, accelerating omnichannel expansion.',
      'Standardised contracts and automated schema validation prevent breaking changes across distributed teams.',
      'Clean service layers make future AI, analytics, and third-party partner integrations dramatically simpler.',
    ],
    sections: [
      {
        heading: 'Designing for Tomorrow’s Channels Today',
        paragraphs: [
          'Growing enterprises rarely stay confined to a single application. As operations expand across web portals, mobile experiences, partner integrations, and internal dashboards, tightly coupled architectures quickly become a barrier to agility.',
          'An API-first engineering approach establishes reliable, reusable service contracts at the core—allowing multiple digital experiences to evolve independently without duplicating business logic.',
        ],
      },
      {
        heading: 'Security and Longevity Built Into Every Endpoint',
        paragraphs: [
          'By combining disciplined access controls, rate protection, versioning, and structured monitoring from sprint one, full stack teams build digital foundations that remain maintainable, secure, and ready to support years of commercial growth.',
        ],
      },
    ],
  },
  {
    slug: 'techzfin-simplifying-business-financial-tracking',
    reportLabel: 'PROJECT MILESTONE',
    category: 'Company News',
    title: 'Techzfin: Helping Sri Lankan Businesses Run Simpler, Smarter Everyday Operations',
    subtitle:
      'An approachable business management companion designed for quotations, invoicing, expense tracking, payments, and stock oversight.',
    excerpt:
      'Discover how Techzfin helps growing Sri Lankan businesses stay on top of quotations, invoices, cash flow, and inventory without complicated accounting barriers.',
    date: 'October 26, 2026',
    dateISO: '2026-10-26',
    readMinutes: 4,
    trending: false,
    coverImage: '/assets/news/project-techzfin.png',
    coverImageAlt: 'Techzfin financial tracking showcase for Sri Lankan businesses',
    keyTakeaways: [
      'Built to help Sri Lankan business owners manage income, expenses, quotations, and stock in one clear place.',
      'Designed for ease of use so entrepreneurs can monitor business health without specialist accounting backgrounds.',
      'Underlying implementation and architecture remain proprietary and confidential.',
    ],
    sections: [
      {
        heading: 'Designed Around Real Everyday Business Needs',
        paragraphs: [
          'Across Sri Lanka, thousands of ambitious retail shops, service providers, and small-to-medium enterprises spend valuable hours juggling paper quotation books, scattered payment reminders, and manual stock lists. Techzfin was conceived around a straightforward promise: “Run Your Business. Simply.”',
          'By bringing quotations, invoicing, payment tracking, expense monitoring, and stock alerts together into one approachable experience, Techzfin helps business owners gain instant clarity over their daily performance.',
        ],
      },
      {
        heading: 'Empowering Entrepreneurs to Focus on Growth',
        paragraphs: [
          'When business owners no longer have to wrestle with complex spreadsheets or guesswork to see total sales and pending payments, they can make sharper decisions and serve their customers better. While the internal structure of the solution remains confidential, its impact is focused entirely on practical clarity and everyday reliability.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}

export function getTrendingArticles(excludeSlug?: string, limit = 4): NewsArticle[] {
  const pool = NEWS_ARTICLES.filter((a) => a.slug !== excludeSlug);
  const trendingFirst = [...pool].sort((a, b) => Number(b.trending) - Number(a.trending));
  return trendingFirst.slice(0, limit);
}
