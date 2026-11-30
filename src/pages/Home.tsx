import dragEllipse1 from '../assets/svg/drag-ellipse-1.svg'
import dragEllipse2 from '../assets/svg/drag-ellipse-2.svg'
import figmaLogo from '../assets/svg/figma.svg'
import framerLogo from '../assets/svg/framer.svg'
import heroEllipse1 from '../assets/svg/hero-ellipse-1.svg'
import heroEllipse2 from '../assets/svg/hero-ellipse-2.svg'
import heroGrid from '../assets/svg/hero-grid.svg'
import webflowLogo from '../assets/svg/webflow-hero.svg'
import wordpressTile from '../assets/svg/wordpress-tile.svg'
import framerCard from '../assets/images/framer-templates-card.webp'
import logo2 from '../assets/img/logo-2.webp'
import logo3 from '../assets/img/logo-3.webp'
import logo4 from '../assets/img/logo-4.webp'
import logo5 from '../assets/img/logo-5.webp'
import logo6 from '../assets/img/logo-6.webp'
import logoAwwwards from '../assets/img/logo-awwwards.webp'
import { FaqSection } from '../components/FaqSection'
import { PricingSection } from '../components/PricingSection'
import { TemplatesSection } from '../components/TemplatesSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import {
  ArrowUpRightIcon,
  CircleCheckIcon,
  DatabaseIcon,
  FaceRobotIcon,
  LayersIcon,
  PaperPlaneIcon,
  ShieldIcon,
  SparkleIcon,
} from '../components/icons'
import { BrowserMock, ButtonLink, Logo, Pill, SectionHeading } from '../components/ui'
import { byPlatform } from '../data/templates'
import { usePageMeta } from '../lib/usePageMeta'
import { Link } from 'react-router-dom'

/* ------------------------------------------------------------------ Hero */

/**
 * Glow + grid backdrop. Children are positioned in % of a 1440×1800 design box that is never
 * narrower than 1440px, so the composition matches Figma at 1440 and scales up on wider screens.
 */
function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1038px] overflow-hidden [mask-image:linear-gradient(#000_78%,transparent)]" aria-hidden="true">
      <div className="absolute top-0 left-1/2 aspect-[1440/1800] w-[max(100%,1440px)] -translate-x-1/2">
        <img src={heroEllipse1} alt="" className="absolute top-[-28.78%] left-[-99.58%] h-[173.8%] w-[229.5%] max-w-none mix-blend-multiply" />
        <img src={heroEllipse2} alt="" className="absolute top-[-82.83%] left-[31.29%] h-[194.5%] w-[235.1%] max-w-none mix-blend-multiply" />
        <div className="absolute inset-x-0 top-0 h-[57.67%] bg-linear-to-b from-white to-white/0" />
        <img src={heroGrid} alt="" className="absolute top-[-27.58%] left-[-18.26%] h-[61.28%] w-[128.3%] max-w-none" />
      </div>
    </div>
  )
}

function FloatTile({ src, label, className, delay }: { src: string; label: string; className: string; delay: string }) {
  return (
    <span
      className={`absolute hidden size-[90px] animate-float place-items-center rounded-[10.8px] bg-white/20 backdrop-blur-[2px] xl:grid ${className} ${delay}`}
      aria-hidden="true"
      title={label}
    >
      <img src={src} alt="" className="size-[39.6px]" />
    </span>
  )
}

function Hero() {
  return (
    <section className="relative">
      {/* Floating platform tiles, placed on the 1440 design grid. */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
        <FloatTile src={framerLogo} label="Framer" className="top-[237px] left-[13%]" delay="" />
        <FloatTile src={figmaLogo} label="Figma" className="top-[469px] left-[15.5%]" delay="[animation-delay:-2s]" />
        <FloatTile src={webflowLogo} label="Webflow" className="top-[134px] right-[10.1%]" delay="[animation-delay:-4s]" />
        <span className="absolute top-[414px] right-[15.5%] hidden size-[90px] animate-float [animation-delay:-3s] xl:block" aria-hidden="true">
          <img src={wordpressTile} alt="" className="size-[90px]" />
        </span>
      </div>

      <div className="container-page relative flex flex-col items-center gap-10 pt-10 pb-14 text-center sm:pt-14 lg:pt-20 lg:pb-20">
        <div className="flex w-full max-w-[852px] animate-fade-up flex-col items-center gap-4">
          <Link to="/templates" className="pill gap-1.5 transition hover:bg-white/70">
            <SparkleIcon className="size-4 text-navy" />
            Premium Quality Website Templates
            <ArrowUpRightIcon className="size-4 text-navy" />
          </Link>
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-display text-balance">Purchase Your Ideal Template Today!</h1>
            <p className="text-body-lg max-w-[700px] text-balance">You can build and Launch your website within 1 hour using our Templates</p>
          </div>
        </div>
        <div className="flex w-full animate-fade-up flex-col items-stretch gap-3 [animation-delay:120ms] min-[420px]:w-auto min-[420px]:flex-row">
          <ButtonLink to="/webflow">Webflow Templates</ButtonLink>
          <ButtonLink to="/framer" variant="light">
            Framer Templates
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- Featured in */

const LOGOS = [
  { src: logoAwwwards, w: 134, img: 'h-5 w-32', alt: 'Awwwards' },
  { src: logo2, w: 100, img: 'h-12 w-[85px] -mt-px', alt: 'Dribbble' },
  { src: logo3, w: 134, img: 'h-[25px] w-[107px]', alt: 'Behance', crop: true },
  { src: logo4, w: 134, img: 'h-[21px] w-[126px]', alt: 'Webflow' },
  { src: logo5, w: 134, img: 'h-7 w-[101px]', alt: 'Framer' },
  { src: logo6, w: 69, img: 'size-[46px]', alt: 'UI8' },
]

function FeaturedIn() {
  const track = [...LOGOS, ...LOGOS]
  return (
    <section className="flex flex-col items-center gap-8 pb-6" aria-label="Featured in">
      <p className="text-body-lg px-4 text-center">Our Templates often featured in</p>
      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-2 py-4 group-hover:[animation-play-state:paused]">
          {[...track, ...track].map((logo, i) => (
            <li key={i} className="flex h-[46px] shrink-0 items-center justify-center overflow-hidden" style={{ width: logo.w }} aria-hidden={i >= LOGOS.length ? true : undefined}>
              {logo.crop ? (
                <span className={`relative block overflow-hidden ${logo.img}`}>
                  <img src={logo.src} alt={i < LOGOS.length ? logo.alt : ''} className="absolute top-[-131.74%] left-[-12.64%] h-[354.61%] w-[125.58%] max-w-none" />
                </span>
              ) : (
                <img src={logo.src} alt={i < LOGOS.length ? logo.alt : ''} className={`object-contain ${logo.img}`} loading="lazy" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- Drag and drop */

function DragAndDrop() {
  const points = ['Easy to edit', 'Just Drag and drop for the images and assets', 'For text change you just need to copy and paste']
  return (
    <section className="section">
      <div className="container-page flex flex-col items-center gap-12 lg:flex-row">
        <div className="flex w-full flex-col gap-8 lg:w-[550px] lg:shrink-0">
          <div className="flex flex-col items-start gap-6">
            <Pill>Customize Easily</Pill>
            <h2 className="text-headline">Drag and Drop your Content or just copy paste</h2>
            <p className="text-body-md text-ink-soft">
              You each template build a certain way so that you can easily edit and update them. You just need to drag and drop the content or you can copy your content and paste them in our template.
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {points.map((p) => (
              <li key={p} className="text-body-md flex items-center gap-1.5 text-ink-soft">
                <CircleCheckIcon className="size-5 shrink-0 text-sky" />
                {p}
              </li>
            ))}
          </ul>
          <ButtonLink to="/templates" className="self-start rounded-lg">
            Explore templates
          </ButtonLink>
        </div>

        <div className="relative w-full flex-1 overflow-hidden rounded-[32px] bg-white p-5 sm:p-12 lg:h-[501px] lg:p-0" aria-hidden="true">
          <img src={dragEllipse1} alt="" className="absolute top-[-812px] left-[-924px] h-[1672px] w-[1623px] max-w-none -rotate-[43.8deg] mix-blend-multiply" />
          <img src={dragEllipse2} alt="" className="absolute top-[-275px] left-[-88px] h-[1554px] w-[1574px] max-w-none rotate-[51.65deg] mix-blend-multiply" />
          <BrowserMock className="relative mx-auto max-w-[553px] lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[76.6%] lg:-translate-x-1/2 lg:-translate-y-1/2" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Features */

const FEATURE_LIST = [
  { Icon: FaceRobotIcon, title: 'DesignVerse Templates', body: 'Production-ready templates for your favorite design tools' },
  { Icon: LayersIcon, title: 'Design Files', body: 'Figma, Framer, Webflow, and more' },
  { Icon: DatabaseIcon, title: 'Asset Library', body: 'Find the perfect icons, illustrations, and photos' },
  { Icon: ShieldIcon, title: 'Plugin Integrations', body: 'Connect to your favorite tools and services' },
]

function ChatBubble({ text, me }: { text: string; me?: boolean }) {
  if (me)
    return (
      <p className="rounded-[10px] rounded-tr-none bg-ink px-[15px] py-[10px] text-[13px] leading-[1.5] tracking-[-0.13px] text-white">{text}</p>
    )
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-[58px] shrink-0 place-items-center rounded-full bg-ink text-white">
        <Logo className="text-white [&>span:last-child]:hidden" markClassName="h-[30px] w-8" />
      </span>
      <p className="flex-1 rounded-[10px] rounded-tl-none bg-white px-[15px] py-[10px] text-[13px] leading-[1.5] tracking-[-0.13px] text-ink">{text}</p>
    </div>
  )
}

function Features() {
  return (
    <section className="section">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          pill="From Zero to Hero"
          title="Everything You Need to Build Better Websites, Faster"
          sub="Launch-ready templates, Figma files, and UI kits speed up your workflow without sacrificing quality."
          className="max-w-[659px]"
        />

        <div className="flex flex-col gap-6 lg:gap-8">
          <div className="grid gap-6 lg:grid-cols-[762fr_534fr]">
          {/* Framer collage */}
          <Link to="/framer" className="group relative overflow-hidden rounded-3xl bg-surface max-lg:aspect-[762/556] lg:h-[556px]">
            <img
              src={framerCard}
              alt="Our Framer Templates — Launch-ready designs for agencies, SaaS brands, and modern creators."
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Feature list */}
          <div className="grid place-items-center rounded-3xl bg-surface p-5 sm:p-12 lg:h-[556px]">
            <ul className="flex w-full max-w-[441px] flex-col gap-5">
              {FEATURE_LIST.map(({ Icon, title, body }) => (
                <li key={title} className="flex items-center gap-2.5 rounded-[10px] bg-white p-5 shadow-[0_3.4px_31.4px_1.7px_rgb(0_0_0/0.03)]">
                  <span className="grid size-[60px] shrink-0 place-items-center rounded-[10px] bg-surface drop-shadow-[0_5px_3px_rgb(0_0_0/0.11)]">
                    <Icon className="size-9 text-ink" />
                  </span>
                  <div className="flex flex-col gap-[7px]">
                    <h3 className="text-[18px] leading-[1.35] font-semibold tracking-[-0.27px] sm:text-[20px]">{title}</h3>
                    <p className="text-[15px] leading-[1.45] tracking-[-0.16px] text-ink-soft sm:text-[16px]">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          </div>
          <div className="grid gap-6 lg:grid-cols-[534fr_762fr]">
          {/* Templates that make your journey easy */}
          <div className="relative flex flex-col gap-10 overflow-hidden rounded-3xl bg-surface p-8 pb-0 sm:p-10 sm:pb-0 lg:h-[556px]">
            <div className="flex max-w-[339px] flex-col gap-3">
              <h3 className="text-[24px] leading-[1.15] font-semibold tracking-[-1.5px] capitalize">Templates That Make Your Journey Easy</h3>
              <p className="text-[14px] leading-[1.5] tracking-[-0.14px] text-ink-soft">Find 10,000+ templates that can make your dreams come true.</p>
            </div>
            <BrowserMock className="mx-auto mb-8 w-full max-w-[452px] rounded-[20px] lg:absolute lg:top-[calc(50%+69px)] lg:left-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2" />
          </div>

          {/* Support chat */}
          <div className="relative flex flex-col gap-10 overflow-hidden rounded-3xl bg-surface p-8 sm:p-10 lg:h-[556px]">
            <div className="flex max-w-[339px] flex-col gap-3">
              <h3 className="text-[24px] leading-[1.15] font-semibold tracking-[-1.5px] capitalize">Reach Us Whenever You Need</h3>
              <p className="text-[14px] leading-[1.5] tracking-[-0.14px] text-ink-soft">Our team is available 24/7 to help you with any problems.</p>
            </div>
            <div className="flex w-full max-w-[519px] flex-col gap-10 self-center lg:ml-[100px] lg:self-start" aria-hidden="true">
              <div className="flex flex-col gap-[39px]">
                <ChatBubble text="Hi! I'm your AI sales assistant. How can I help you grow your business today?" />
                <ChatBubble me text="Great! I can help you with that. Let me analyze your current setup and suggest optimizations..." />
                <ChatBubble text="Great! I can help you with that. Let me analyze your current setup and suggest optimizations..." />
              </div>
            </div>
            <Link to="/contact" className="mt-auto flex items-center gap-[15px] self-center lg:w-[519px] lg:self-start lg:ml-[100px]" aria-label="Contact support">
              <span className="flex-1 rounded-xl rounded-tl-none bg-white px-6 py-4 text-[16px] leading-[1.5] tracking-[-0.16px] text-ink">Type your questions...</span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:scale-105">
                <PaperPlaneIcon className="size-6" />
              </span>
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Page */

export default function Home() {
  usePageMeta(undefined, 'Premium Webflow, Framer and Figma website templates. Build and launch your website within 1 hour.')
  return (
    <>
      <HeroBackdrop />
      <Hero />
      <FeaturedIn />
      <DragAndDrop />
      <TemplatesSection
        title="Free Figma templates"
        sub="Launch-ready designs crafted for agencies, SaaS brands, and modern creators."
        templates={byPlatform('figma')}
        cta={{ to: '/figma', label: 'see all templates' }}
        className="xl:pt-20"
      />
      <TemplatesSection
        title="Webflow templates"
        sub="Launch-ready designs crafted for agencies, SaaS brands, and modern creators."
        templates={byPlatform('webflow').slice(0, 8)}
        cta={{ to: '/webflow', label: 'see all templates' }}
      />
      <Features />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
    </>
  )
}
