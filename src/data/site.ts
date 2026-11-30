import avatarKevin from '../assets/img/avatar-kevin.webp'
import avatarLinda from '../assets/img/avatar-linda.webp'
import avatarRuben from '../assets/img/avatar-ruben.webp'

export const SITE = {
  name: 'Rubiks',
  tagline: 'The leading marketplace for web templates. Buy and sell templates for Figma, Framer, Webflow and more.',
  phone: '(512) 555-0100',
  phoneHref: 'tel:+15125550100',
  email: 'support@Rubiks.com',
  emailHref: 'mailto:support@rubiks.com',
  location: 'Austin, TX',
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Webflow', to: '/webflow' },
  { label: 'Framer', to: '/framer' },
  { label: 'Figma', to: '/figma' },
  { label: 'Other', to: '/templates' },
]

export const FOOTER_LINKS = [
  { label: 'Help Center', to: '/help' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Submit a Template', to: '/submit' },
  { label: 'License', to: '/license' },
]

export const LEGAL_LINKS = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Refund Policy', to: '/refund-policy' },
]

export const FAQ = [
  {
    q: 'What is RUBIKS?',
    a: "RUBIKS is the world's #1 customer relationship management (CRM) platform. We help businesses of all sizes connect with their customers in a whole new way using cloud, mobile, social, AI, and IoT technologies. Our platform enables companies to manage sales, customer service, marketing, commerce, and more from a single integrated platform.",
  },
  {
    q: 'What is Agentic AI?',
    a: 'Agentic AI describes assistants that can plan and complete multi-step tasks on their own, such as qualifying a lead, drafting a reply and scheduling a follow-up, while keeping a person in control of every important decision.',
  },
  {
    q: 'How does RUBIKS help small businesses?',
    a: 'Small teams get enterprise-grade tools without the setup cost: ready-made website templates, a shared customer view, automated follow-ups and simple reporting, all priced so you only pay for what you use.',
  },
  {
    q: 'What industries does RUBIKS serve?',
    a: 'Our templates and tools are used by agencies, SaaS companies, healthcare and wellness providers, real-estate teams, law firms, eCommerce brands, creators and nonprofits, with layouts tailored to each.',
  },
  {
    q: 'Is RUBIKS secure?',
    a: 'Yes. Every page is served over HTTPS with a strict Content Security Policy, we never sell personal data, payments are handled by a PCI-compliant provider, and forms are validated and rate-limited on the server.',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Ruben Donin',
    avatar: avatarRuben,
    when: '3 days ago',
    quote:
      '“With Agentforce, our team handles 3x more leads without adding headcount. The AI insights are game-changing for our business”',
  },
  {
    name: 'Linda Gomez',
    avatar: avatarLinda,
    when: '3 days ago',
    quote:
      '"RUBIKS transformed how we connect with our customers. Our sales cycle reduced by 40% and customer satisfaction increased dramatically."',
  },
  {
    name: 'Kevin Huang',
    avatar: avatarKevin,
    when: '3 days ago',
    quote:
      '"The integration capabilities are unmatched. We connected our entire tech stack in weeks, not months. ROI was visible within the first quarter."',
  },
]

export type Plan = {
  id: 'yearly' | 'lifetime'
  name: string
  blurb: string
  price: string
  period: string
  cta: string
  perks: string[]
}

export const PLANS: Plan[] = [
  {
    id: 'yearly',
    name: 'Yearly plan',
    blurb: 'Access every template, stay updated all year, and build freely.',
    price: '$99',
    period: '/Yearly',
    cta: 'Get Started',
    perks: ['Single user license', 'Access to new templates', '1-year updates & support', 'Last Template Added on December 16, 2026'],
  },
  {
    id: 'lifetime',
    name: 'Lifetime Access',
    blurb: 'forever with lifetime updates — one payment, no renewals.',
    price: '$49',
    period: '/One Time Payment',
    cta: 'Get Lifetime Access',
    perks: ['Single user license', 'Access to new templates', 'Lifetime updates & support', 'Last Template Added on December 16, 2026'],
  },
]

export const PLAN_INCLUDES = [
  { platform: 'webflow', title: 'Access 15 Webflow Templates', note: '$1100+ of assets. Instant access.' },
  { platform: 'figma', title: 'Access All Figma Files', note: '$1,800+ of design assets.' },
  { platform: 'framer', title: 'Access 17 Framer Templates', note: '$1200+ of assets. Instant access.' },
] as const
