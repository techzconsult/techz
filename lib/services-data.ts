import fullstackImg from '@/src/assets/images/service_fullstack_engineering_1795958455062.jpg';
import aiImg from '@/src/assets/images/service_ai_engineering_1795958455251.jpg';
import trainingImg from '@/src/assets/images/service_corporate_training_1795958456540.jpg';
import bpoImg from '@/src/assets/images/service_bpo_operations_1795958457700.jpg';
import socialMediaImg from '@/src/assets/images/service_social_media_studio_1798292147119.jpg';
import hubImg from '@/src/assets/images/innovation_hub_colombo_1795958459297.jpg';
import type { StaticImageData } from 'next/image';

export const COMPANY_PROFILE_URL = '/assets/business-profile.pdf';

export type ServiceSlug =
  | 'full-stack-engineering'
  | 'ai-engineering'
  | 'corporate-training-development'
  | 'business-process-outsourcing'
  | 'social-media-management';

export interface ServiceItem {
  number: string;
  slug: ServiceSlug;
  href: string;
  title: string;
  titleLines: string[];
  shortTag: string;
  badge: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  metrics: string;
  image: StaticImageData;
  imageAlt: string;
  iconType: 'code' | 'ai' | 'training' | 'bpo' | 'social';
}

export const INNOVATION_HUB_IMAGE = hubImg;

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    slug: 'full-stack-engineering',
    href: '/services/full-stack-engineering',
    title: 'Full Stack Engineering',
    titleLines: ['Full Stack', 'Engineering'],
    shortTag: 'Cloud-Native Platforms & Distributed Systems',
    badge: 'CLOUD & PLATFORM ARCHITECTURE',
    summary:
      'Architecting resilient, cloud-native web and mobile platforms engineered for high availability, security, and seamless user experiences.',
    deliverables: [
      'Next.js, React, Node.js & Go Microservices',
      'API-First Architecture & Legacy Modernization',
      'Cloud Infrastructure & DevSecOps Automation',
    ],
    outcome: 'Enterprise-grade production resilience with rapid release cadence',
    metrics: 'Cloud-Native Architecture · Modern Web & APIs',
    image: fullstackImg,
    imageAlt: 'Techzconsult Full Stack Engineering team collaborating on cloud architecture diagrams',
    iconType: 'code',
  },
  {
    number: '02',
    slug: 'ai-engineering',
    href: '/services/ai-engineering',
    title: 'AI Engineering',
    titleLines: ['AI', 'Engineering'],
    shortTag: 'Production LLMs, Agents & Enterprise Intelligence',
    badge: 'APPLIED ARTIFICIAL INTELLIGENCE',
    summary:
      'Designing and deploying production-grade generative AI systems, autonomous agents, private RAG pipelines, and predictive machine learning models.',
    deliverables: [
      'Enterprise RAG & Custom LLM Agent Workflows',
      'Predictive Analytics & Computer Vision Models',
      'AI Governance, Evaluation & Cost Optimization',
    ],
    outcome: 'Citation-grounded enterprise intelligence deployed securely inside your VPC',
    metrics: 'Private RAG & Autonomous Agents · Governed AI',
    image: aiImg,
    imageAlt: 'Techzconsult AI Engineering research center with blue glass architecture',
    iconType: 'ai',
  },
  {
    number: '03',
    slug: 'corporate-training-development',
    href: '/services/corporate-training-development',
    title: 'Corporate Training & Development',
    titleLines: ['Corporate', 'Training &', 'Development'],
    shortTag: '10X Leadership Academy & Business Development',
    badge: '10X LEADERSHIP ACADEMY',
    summary:
      'Business development, leadership, and workplace culture programmes through our 10X Leadership Academy — led by our signature Psychological Safety in the Workplace programme.',
    deliverables: [
      'Psychological Safety in the Workplace (Signature Programme)',
      'Leadership Excellence & High-Performance Teams',
      'Emotional Intelligence & Customer Excellence',
    ],
    outcome: 'Developing people, elevating performance, and creating 10X organisational results',
    metrics: '10X Leadership Academy · Business & People Development',
    image: trainingImg,
    imageAlt: 'Techzconsult 10X Leadership Academy corporate training workshop in modern boardroom',
    iconType: 'training',
  },
  {
    number: '04',
    slug: 'business-process-outsourcing',
    href: '/services/business-process-outsourcing',
    title: 'Business Process Outsourcing',
    titleLines: ['Business', 'Process', 'Outsourcing'],
    shortTag: 'Business Development, HR, Finance & Full-Spectrum Operations',
    badge: 'MULTI-FUNCTION MANAGED OPERATIONS',
    summary:
      'Comprehensive business process outsourcing across Business Development, Human Resources, Finance, Customer Operations, Administration, and Technology — tailored to onsite, hybrid, or remote needs.',
    deliverables: [
      'Business Development, Sales Support & Account Management',
      'Human Resources, Recruitment & People Operations',
      'Finance, Administration, Customer Experience & Digital Ops',
    ],
    outcome: 'Dedicated, professionally governed specialists aligned seamlessly with your business functions',
    metrics: 'Business Development · HR · Finance · Operations',
    image: bpoImg,
    imageAlt: 'Techzconsult Business Process Outsourcing multi-functional operations center',
    iconType: 'bpo',
  },
  {
    number: '05',
    slug: 'social-media-management',
    href: '/services/social-media-management',
    title: 'Social Media Management',
    titleLines: ['Social Media', 'Management'],
    shortTag: 'Brand Strategy, Content Systems & Growth Campaigns',
    badge: 'DIGITAL BRAND & SOCIAL GROWTH',
    summary:
      'Strategic social media management covering content planning, visual storytelling, community engagement, paid campaigns, and performance analytics across LinkedIn, Instagram, and Facebook.',
    deliverables: [
      'Channel Strategy, Content Calendars & Brand Storytelling',
      'Creative Production, Short-Form Video & Community Management',
      'Targeted Paid Social Campaigns & Monthly Growth Analytics',
    ],
    outcome: 'Consistent brand authority, stronger audience trust, and measurable lead generation',
    metrics: 'LinkedIn · Instagram · Facebook · Paid Campaigns',
    image: socialMediaImg,
    imageAlt: 'Modern corporate social media management and campaign analytics studio overlooking a city skyline at dusk',
    iconType: 'social',
  },
];

export const CONTACT_INFO = {
  country: 'Sri Lanka',
  phone: '+94782334112',
  phoneDisplay: '+94782334112',
  email: 'info@techzconsult.com',
  address: '28/21 Mylvaganam road navatkerny Batticaloa',
};
