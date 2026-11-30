import eclipsisPreview from '../assets/images/eclipsis-preview.webp'

export type Platform = 'webflow' | 'framer' | 'figma'

export type Template = {
  slug: string
  name: string
  /** 0 means free */
  price: number
  category: string
  platform: Platform
  thumb: string
  /** Large preview used on the detail page; falls back to the thumbnail. */
  preview?: string
  title?: string
  updated: string
  views: string
  pages: string[]
  tags: string[]
  overview?: string[]
}

const thumbs = import.meta.glob<string>('../assets/thumbs/*.webp', { eager: true, import: 'default' })
const thumb = (file: string) => {
  const url = thumbs[`../assets/thumbs/${file}.webp`]
  if (!url) throw new Error(`Missing thumbnail: ${file}`)
  return url
}

export const PLATFORMS: Record<Platform, { label: string; plural: string; blurb: string }> = {
  webflow: {
    label: 'Webflow',
    plural: 'Webflow Templates',
    blurb: 'Launch-ready designs crafted for agencies, SaaS brands, and modern creators.',
  },
  framer: {
    label: 'Framer',
    plural: 'Framer Templates',
    blurb: 'Animated, responsive Framer sites you can publish in an afternoon.',
  },
  figma: {
    label: 'Figma',
    plural: 'Free Figma Templates',
    blurb: 'Launch-ready designs crafted for agencies, SaaS brands, and modern creators.',
  },
}

type Seed = [name: string, price: number, category: string, file: string, tags: string[]]

const DEFAULT_PAGES = ['Home', 'Work', 'Portfolio', 'About']

// Each template ships the pages its industry actually needs, keyed by its primary tag.
const PAGE_SETS: Record<string, string[]> = {
  Portfolio: ['Home', 'Work', 'Portfolio', 'About'],
  SaaS: ['Home', 'Features', 'Pricing', 'Blog', 'Contact'],
  eCommerce: ['Home', 'Shop', 'Product', 'Lookbook', 'About'],
  Business: ['Home', 'Services', 'About', 'Pricing', 'Contact'],
  Healthcare: ['Home', 'Services', 'Team', 'Booking', 'Contact'],
  Events: ['Home', 'Our Story', 'Schedule', 'Gallery', 'RSVP'],
  Agency: ['Home', 'Projects', 'Studio', 'Journal', 'Contact'],
  'Real estate': ['Home', 'Listings', 'Property', 'Agents', 'Contact'],
}

// Small deterministic hash so stats differ per template but stay stable between builds.
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

function build(platform: Platform, seeds: Seed[]): Template[] {
  return seeds.map(([name, price, category, file, tags]) => {
    const h = hash(`${name}-${platform}`)
    return {
      slug: `${name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${platform}`,
      name,
      price,
      category,
      platform,
      thumb: thumb(file),
      updated: `${(h % 10) + 2} months ago`,
      views: `${(8 + (h % 330) / 10).toFixed(1)}K views`,
      pages: PAGE_SETS[tags[0]] ?? DEFAULT_PAGES,
      tags,
    }
  })
}

const webflow = build('webflow', [
  ['Pearl', 49, 'Design Portfolio', 'webflow-pearl', ['Portfolio', 'Agency']],
  ['GoSales', 79, 'AI & CRM', 'webflow-gosales', ['SaaS', 'Landing page']],
  ['Harbor AI', 59, 'SaaS & Productivity', 'webflow-harbor-ai', ['SaaS', 'Landing page']],
  ['Voyageux', 129, 'Luxury & eCommerce', 'webflow-voyageux', ['eCommerce', 'Luxury']],
  ['EcoCharge', 89, 'Clean Energy & EV', 'webflow-ecocharge', ['Business', 'Landing page']],
  ['SmileSet', 99, 'Dental & Healthcare', 'webflow-smileset', ['Healthcare', 'Business']],
  ['Linisha & Amit', 69, 'Wedding & Events', 'webflow-linisha-amit', ['Events', 'Personal']],
  ['Steve Harrington', 149, 'Personal Portfolio', 'webflow-steve-harrington', ['Portfolio', 'Personal']],
  ['Unicom', 49, 'AI & Call Center', 'figma-unicom', ['SaaS', 'AI']],
  ['Serenity Minds', 149, 'Therapy & Wellness', 'figma-serenity-minds', ['Healthcare', 'Wellness']],
  ['Pawfect', 79, 'Pet Care', 'figma-pawfect', ['Business', 'Pets']],
  ['Videoship', 99, 'Video Editing', 'figma-videoship', ['Agency', 'Creative']],
])

// Eclipsis is the template showcased on the designed detail page.
const eclipsis: Template = {
  slug: 'eclipsis-webflow',
  name: 'Eclipsis',
  title: 'Eclipsis - Portfolio & Agency Website Template',
  price: 99,
  category: 'Portfolio & Agency',
  platform: 'webflow',
  thumb: eclipsisPreview,
  preview: eclipsisPreview,
  updated: '8 months ago',
  views: '29.2K views',
  pages: DEFAULT_PAGES,
  tags: ['Agency', 'Landing page', 'Portfolio'],
  overview: [
    'Eclipsis is a minimalist portfolio template designed to help creatives build a polished digital presence without complexity. Its contrast-driven aesthetic takes cues from the movement between light and shadow, giving each section a sense of depth, balance, and quiet sophistication.',
    'Created for designers, developers, freelancers, and studios, Eclipsis offers thoughtful layouts and an intuitive design system that makes customization effortless. Whether you’re launching your first portfolio or refreshing an existing one, the template provides the clarity, structure, and flexibility you need to present your best work with confidence.',
  ],
}

const figma = build('figma', [
  ['Unicom', 0, 'AI & Call Center', 'figma-unicom', ['SaaS', 'AI']],
  ['Serenity Minds', 0, 'Therapy & Wellness', 'figma-serenity-minds', ['Healthcare', 'Wellness']],
  ['Pawfect', 0, 'Pet Care', 'figma-pawfect', ['Business', 'Pets']],
  ['Videoship', 0, 'Video Editing', 'figma-videoship', ['Agency', 'Creative']],
  ['Civitas', 0, 'Legal & Law Firm', 'figma-civitas', ['Business', 'Legal']],
  ['Bayt', 0, 'Real Estate', 'figma-bayt', ['Real estate', 'Business']],
  ['Fjordine', 0, 'Architecture', 'figma-fjordine', ['Agency', 'Architecture']],
  ['Pipely', 0, 'Consulting & Coaching', 'figma-pipely', ['Business', 'Consulting']],
])

const framer = build('framer', [
  ['Civitas', 59, 'Legal & Law Firm', 'figma-civitas', ['Business', 'Legal']],
  ['Fjordine', 89, 'Architecture', 'figma-fjordine', ['Agency', 'Architecture']],
  ['Serenity Minds', 79, 'Therapy & Wellness', 'figma-serenity-minds', ['Healthcare', 'Wellness']],
  ['Bayt', 69, 'Real Estate', 'figma-bayt', ['Real estate', 'Business']],
  ['Pipely', 49, 'Consulting & Coaching', 'figma-pipely', ['Business', 'Consulting']],
  ['Pawfect', 59, 'Pet Care', 'figma-pawfect', ['Business', 'Pets']],
  ['Videoship', 99, 'Video Editing', 'figma-videoship', ['Agency', 'Creative']],
  ['Unicom', 79, 'AI & Call Center', 'figma-unicom', ['SaaS', 'AI']],
])

export const TEMPLATES: Template[] = [...webflow, eclipsis, ...framer, ...figma]

const bySlug = new Map(TEMPLATES.map((t) => [t.slug, t]))

export const getTemplate = (slug: string | undefined) => (slug ? bySlug.get(slug) : undefined)

export const byPlatform = (platform: Platform) => {
  // The designed Webflow page lists exactly these twelve, in this order.
  if (platform === 'webflow') return webflow
  return TEMPLATES.filter((t) => t.platform === platform)
}

export const formatPrice = (price: number) => (price === 0 ? 'Free' : `$${price}`)

export const templateTitle = (t: Template) =>
  t.title ?? `${t.name} - ${t.category} ${PLATFORMS[t.platform].label} Template`

export const TEMPLATE_FEATURES = [
  {
    title: 'Ally Optimized',
    body: 'This template uses built-in platform tools to improve accessibility, such as Semantic and Frame Tags, Image ALT text, Tab order, ARIA labels, and a Reduced Motion option.',
  },
  {
    title: 'Animations & Effects',
    body: 'Subtle scroll-triggered reveals, hover states and page transitions that are easy to tune or switch off from a single place.',
  },
  {
    title: 'Automated SEO',
    body: 'Page titles, meta descriptions, Open Graph images and clean semantic markup are wired up so every page is ready to rank.',
  },
  {
    title: 'Built-in Analytics',
    body: 'Connect your preferred privacy-friendly analytics with one setting. Nothing is tracked until you choose to.',
  },
  {
    title: 'Components',
    body: 'Every section is a reusable component with clear properties, so you can rearrange pages without breaking the layout.',
  },
  {
    title: 'Project Styles',
    body: 'Colors, typography and spacing live in shared styles and variables. Change a token once and the whole site follows.',
  },
  {
    title: 'Visual Breakpoints',
    body: 'Hand-tuned layouts for large desktop, laptop, tablet and phone, tested from 360px up to 2560px wide.',
  },
]
