import { HeroScene } from '../components/hero-scene';
import { PlanetSection } from '@/components/home/planet-section';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calendar, Compass, Layers } from 'lucide-react';

import { ScrollFlyIn } from '@/components/ui/hero-section-3';
import { ManifestoReveal } from '@/components/home/manifesto-reveal';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { TaxiingJetSteps } from '@/components/ui/taxiing-jet-steps';

const MARQUEE_ITEMS = [
  'ARTIFICIAL INTELLIGENCE',
  'WEB3',
  'BLOCKCHAIN',
  'IoT',
  'ROBOTICS',
  'OPEN SOURCE',
  'CLOUD',
  'CYBERSECURITY',
  'EMERGING TECH',
];

const TECH_CATEGORIES = [
  {
    code: '01',
    title: 'Artificial Intelligence',
    href: '/technologies/artificial-intelligence',
    description:
      'Explore intelligence beyond the interface. From foundation models and generative AI to autonomous agents, machine learning and real-world intelligent systems.',
    span: 'lg:col-span-7',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <circle cx="16" cy="24" r="4" fill="#d8ff00" />
        <circle cx="56" cy="10" r="3.5" fill="none" stroke="#081638" strokeWidth="1.2" />
        <circle cx="56" cy="38" r="3.5" fill="none" stroke="#081638" strokeWidth="1.2" />
        <circle cx="102" cy="24" r="5" fill="#d8ff00" />
        <path d="M20 24L52 10M20 24L52 38M60 10L97 24M60 38L97 24" stroke="#cbd5e1" strokeWidth="1.1" />
      </svg>
    ),
  },
  {
    code: '02',
    title: 'Web3 & Blockchain',
    href: '/technologies/web3',
    description:
      'Explore the infrastructure behind a more open, verifiable and decentralised internet. Build with smart contracts, distributed networks and emerging blockchain technologies.',
    span: 'lg:col-span-5',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <rect x="10" y="14" width="20" height="20" fill="none" stroke="#081638" strokeWidth="1.2" />
        <rect x="48" y="14" width="20" height="20" fill="#f5f2ff" stroke="#d8ff00" strokeWidth="1.3" />
        <rect x="86" y="14" width="20" height="20" fill="none" stroke="#081638" strokeWidth="1.2" />
        <path d="M30 24h18M68 24h18" stroke="#d8ff00" strokeWidth="1.2" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    code: '03',
    title: 'IoT & Embedded Systems',
    href: '/technologies/internet-of-things',
    description:
      'Connect the physical and digital worlds. Experiment with sensors, microcontrollers, edge computing and intelligent connected devices.',
    span: 'lg:col-span-5',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <rect x="38" y="12" width="44" height="24" fill="none" stroke="#081638" strokeWidth="1.2" />
        <path d="M26 18h12M26 30h12M82 18h12M82 30h12" stroke="#d8ff00" strokeWidth="1.2" />
        <circle cx="60" cy="24" r="4" fill="#d8ff00" />
      </svg>
    ),
  },
  {
    code: '04',
    title: 'Robotics & Automation',
    href: '/technologies/robotics',
    description:
      'Build machines that perceive, interact and solve problems beyond the screen.',
    span: 'lg:col-span-7',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <path d="M16 38h28M30 38L52 16L84 22L102 12" fill="none" stroke="#081638" strokeWidth="1.3" />
        <circle cx="52" cy="16" r="3.5" fill="#d8ff00" />
        <circle cx="84" cy="22" r="3.5" fill="#d8ff00" />
        <circle cx="102" cy="12" r="3" fill="none" stroke="#d8ff00" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    code: '05',
    title: 'Open Source & Developer Tools',
    href: '/technologies/open-source',
    description:
      'Contribute to shared knowledge, improve the tools developers rely on and participate in the global open-source ecosystem.',
    span: 'lg:col-span-6',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <path d="M28 14L14 24l14 10M92 14l14 10-14 10M66 10L54 38" fill="none" stroke="#d8ff00" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    code: '06',
    title: 'Cloud & Infrastructure',
    href: '/technologies/cloud-computing',
    description:
      'Understand and build the systems that power modern software, scalable applications and connected digital experiences.',
    span: 'lg:col-span-6',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <path d="M20 34h80M28 24h64M38 14h44" stroke="#081638" strokeWidth="1.2" />
        <circle cx="48" cy="24" r="3" fill="#d8ff00" />
        <circle cx="72" cy="14" r="3" fill="#d8ff00" />
      </svg>
    ),
  },
  {
    code: '07',
    title: 'Cybersecurity',
    href: '/technologies/cybersecurity',
    description:
      'Explore digital trust, secure systems, privacy and responsible security research.',
    span: 'lg:col-span-5',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <path d="M60 6L84 14v12c0 10-10 15-24 18-14-3-24-8-24-18V14L60 6z" fill="none" stroke="#081638" strokeWidth="1.2" />
        <circle cx="60" cy="23" r="3.5" fill="#d8ff00" />
      </svg>
    ),
  },
  {
    code: '08',
    title: 'Emerging Technologies',
    href: '/technologies/emerging-technologies',
    description:
      'Look beyond today’s possibilities. Explore spatial computing, quantum technologies and frontier research.',
    span: 'lg:col-span-7',
    glyph: (
      <svg viewBox="0 0 120 48" className="h-10 w-28" aria-hidden="true">
        <ellipse cx="60" cy="24" rx="44" ry="12" fill="none" stroke="#d8ff00" strokeWidth="1.1" transform="rotate(-14 60 24)" />
        <ellipse cx="60" cy="24" rx="44" ry="12" fill="none" stroke="#081638" strokeWidth="1.1" transform="rotate(14 60 24)" opacity="0.45" />
        <circle cx="60" cy="24" r="3.5" fill="#d8ff00" />
      </svg>
    ),
  },
];

const EVENT_FORMATS = [
  {
    title: 'Hackathons',
    href: '/events/hackathons',
    description: 'Turn ideas into working prototypes and solve meaningful challenges.',
  },
  {
    title: 'Hands-on Workshops',
    href: '/events/workshops',
    description: 'Gain practical experience with modern technologies and industry tools.',
  },
  {
    title: 'Builder Meetups',
    href: '/events/meetups',
    description: 'Find collaborators, exchange perspectives and connect with people who share your curiosity.',
  },
  {
    title: 'Tech Talks',
    href: '/events/tech-talks',
    description: 'Learn from engineers, founders, researchers and industry practitioners.',
  },
  {
    title: 'Demo Days',
    href: '/events/demo-days',
    description: 'Showcase what you’ve built and receive meaningful feedback.',
  },
  {
    title: 'Conferences',
    href: '/events/conferences',
    description: 'Bring together different perspectives, technologies and communities.',
  },
];

const PARTNERSHIP_OPPORTUNITIES = [
  'Event sponsorships',
  'Sponsored hackathons',
  'Developer education programmes',
  'Product-focused technical workshops',
  'Developer relations initiatives',
  'Technology credits and API access',
  'Campus activations',
  'Community-led product adoption',
  'Talent engagement',
  'Research and innovation collaborations',
  'Long-term ecosystem partnerships',
];

export default function HomePage() {
  return (
    <main>
      {/* SECTION 01 — HERO */}
      <section className="hero supplied-hero border-b border-[#292d22] bg-black pt-10 pb-12 lg:pt-14"><HeroScene/>
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="mt-4 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-[clamp(44px,5.6vw,84px)] font-medium leading-[1.03] tracking-[-0.045em] text-[#f4f4ef]">
                The future isn&apos;t coming.
                <br />
                <span className="text-[#d8ff00]">We&apos;re building it.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-[1.8] text-[#adb2a4] sm:text-[17px]">
                HydBuilders brings together curious minds, ambitious builders and
                pioneering technologies to turn ideas into real-world
                possibilities.
              </p>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.8] text-[#a2a59b]">
                From artificial intelligence to decentralised systems. From your
                first line of code to your next breakthrough.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/community/join" className="btn-primary">
                  Become a Builder
                  <ArrowUpRight size={16} />
                </Link>
                <Link href="/technologies" className="btn-secondary">
                  Explore Our Ecosystem
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="hero-visual-space" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — TECHNOLOGY MARQUEE */}
      <div
        className="marquee-wrapper overflow-hidden border-b border-[#292d22] bg-[#080a05] py-5"
        aria-label="Core technology focus areas"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-mono-tech inline-flex items-center text-xs tracking-[0.16em] text-[#f4f4ef]"
            >
              <span>{item}</span>
              <span className="mx-7 text-[#d8ff00]" aria-hidden="true">
                /
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 03 — OUR PURPOSE */}
      <section id="purpose" className="border-b border-[#292d22] bg-black py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-[5%] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="eyebrow">
              <span className="dot" />
              01 / OUR PURPOSE
            </div>
            <p className="mt-6 border-l-2 border-[#d8ff00] pl-4 text-sm font-medium leading-relaxed text-[#f4f4ef]">
              Curiosity is the starting point. Building is what comes next.
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(32px,4vw,54px)] font-medium leading-[1.1] tracking-[-0.035em] text-[#f4f4ef]">
              The world doesn&apos;t need more spectators.{' '}
              <span className="text-[#a2a59b]">It needs more builders.</span>
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <p className="text-[15.5px] leading-[1.85] text-[#adb2a4]">
                Technology is moving faster than ever. But access to knowledge,
                meaningful opportunities and the right people shouldn&apos;t be
                limited to a select few. HydBuilders exists to change that.
              </p>
              <p className="text-[15.5px] leading-[1.85] text-[#adb2a4]">
                We&apos;re creating an environment where curiosity becomes
                capability, conversations become collaborations and ideas become
                something real. Whether you&apos;re writing your first line of
                code, exploring an unfamiliar technology or building your next
                company, there&apos;s a place for you here.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-[#292d22] pt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#d8ff00] hover:text-[#f4f4ef]"
              >
                Read the HydBuilders story
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/about/our-philosophy"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#f4f4ef] hover:text-[#d8ff00]"
              >
                Explore our philosophy
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — TECHNOLOGY ECOSYSTEM */}
      <section id="explore" className="border-b border-[#292d22] bg-[#080a05] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="eyebrow">
                <span className="dot" />
                THE FRONTIERS WE EXPLORE
              </div>
              <h2 className="font-display mt-4 text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
                One community.
                <br />
                Infinite possibilities.
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed text-[#adb2a4]">
                The most meaningful innovations happen at the intersection of
                disciplines. We bring those disciplines together.
              </p>
              <Link
                href="/technologies"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#d8ff00] hover:text-[#f4f4ef]"
              >
                View all 18 technology verticals
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <PlanetSection />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {TECH_CATEGORIES.map((cat) => (
              <Link
                key={cat.code}
                href={cat.href}
                className={`group flex flex-col justify-between border border-[#292d22] bg-black p-7 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40 ${cat.span}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#545f78]">
                    {cat.code} / FRONTIER
                  </span>
                  {cat.glyph}
                </div>
                <div className="mt-8">
                  <h3 className="font-display flex items-center justify-between text-xl font-medium tracking-[-0.02em] text-[#f4f4ef] group-hover:text-[#d8ff00]">
                    <span>{cat.title}</span>
                    <ArrowUpRight size={18} className="text-[#d8ff00]" />
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#adb2a4]">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TaxiingJetSteps />

      {/* SECTION 05 — EVENTS */}
      <section id="events" className="border-b border-[#292d22] bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="eyebrow">
                <span className="dot" />
                EXPERIENCES THAT MATTER
              </div>
              <h2 className="font-display mt-4 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
                Come curious.
                <br />
                Leave having built something.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#adb2a4]">
                Our events are designed around participation, experimentation
                and meaningful connections. Not just presentations, certificates
                or passive learning.
              </p>

              <div className="mt-8 border border-[#292d22] bg-[#080a05] p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#d8ff00]">
                  <Calendar size={15} />
                  <span className="font-mono-tech uppercase tracking-[0.12em]">
                    UPCOMING SCHEDULE
                  </span>
                </div>
                <p className="font-display mt-3 text-lg font-medium text-[#f4f4ef]">
                  The next experience is taking shape. Be the first to know when
                  it goes live.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#a2a59b]">
                  Confirmed dates, venues, and registration links will appear
                  here as soon as programmes are finalised.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="#newsletter" className="btn-primary">
                    Notify Me About Upcoming Events
                    <ArrowUpRight size={15} />
                  </a>
                  <Link href="/events" className="btn-secondary">
                    Explore Event Formats
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#e7e9f0] border border-[#292d22]">
                {EVENT_FORMATS.map((fmt, idx) => (
                  <Link
                    key={fmt.title}
                    href={fmt.href}
                    className="group flex flex-col justify-between gap-2 px-6 py-5 transition-colors hover:bg-[#111507]/60 sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] text-[#a2a59b]">
                        0{idx + 1} / FORMAT
                      </span>
                      <h3 className="font-display mt-0.5 text-lg font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                        {fmt.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#adb2a4]">
                        {fmt.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-[#94a3b8] group-hover:text-[#d8ff00]"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — COMMUNITY ECOSYSTEM */}
      <section id="community" className="border-b border-[#292d22] bg-[#080a05]">
        <ScrollFlyIn
          imageUrl="https://cdn.21st.dev/assets/mirror/f8/f807350ced7c5e2b79dd250c7de73eebcd402442c40f562e3003c95752a75b5c.webp"
          imageAlt="Top view of a jet flying across the HydBuilders community section"
          className="h-[175vh]"
        >
          <div className="mx-auto max-w-4xl px-6 text-center">
            <div className="eyebrow justify-center">
              <span className="dot" />
              COMMUNITY ECOSYSTEM
            </div>
            <h2 className="font-display mt-4 text-[clamp(36px,5vw,64px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#f4f4ef]">
              Different minds.
              <br />
              Shared curiosity.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#adb2a4]">
              Find the people who challenge your thinking, share your ambitions
              and help turn your ideas into reality. Innovation rarely happens
              alone.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
              {[
                { label: 'Students', href: '/community#students' },
                { label: 'Developers', href: '/community#developers' },
                { label: 'Engineers', href: '/community#engineers' },
                { label: 'Founders', href: '/community#founders' },
                { label: 'Researchers', href: '/community#researchers' },
                { label: 'Mentors', href: '/community#mentors' },
                { label: 'Technology Companies', href: '/community#companies' },
                { label: 'Universities', href: '/community#universities' },
                { label: 'Open-Source Contributors', href: '/community#opensource' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="border border-[#292d22] bg-[#111507]/85 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#f4f4ef] transition-colors hover:border-[#d8ff00]/60 hover:text-[#d8ff00]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/community"
              className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-[#d8ff00] hover:text-[#f4f4ef]"
            >
              Find Your Community
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </ScrollFlyIn>
      </section>

      {/* SECTION 07 — PROJECTS AND INNOVATION */}
      <section className="border-b border-[#292d22] bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="eyebrow">
                <span className="dot" />
                PROJECTS &amp; INNOVATION
              </div>
              <h2 className="font-display mt-4 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
                Ideas are only the beginning.
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-[#adb2a4]">
                A space for unfinished experiments, ambitious prototypes,
                open-source contributions and ideas that deserve to become
                something more.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/projects/submit" className="btn-primary">
                  Submit a Project
                  <ArrowUpRight size={15} />
                </Link>
                <Link href="/projects" className="btn-secondary">
                  Explore Project Showcase
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="blueprint-grid border border-[#292d22] bg-[#080a05] p-8">
                <div className="flex items-center justify-between border-b border-[#292d22] pb-4">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#545f78]">
                    SHOWCASE STATUS // OPEN FOR SUBMISSIONS
                  </span>
                  <Layers size={16} className="text-[#d8ff00]" />
                </div>
                <h3 className="font-display mt-6 text-xl font-medium text-[#f4f4ef]">
                  The showcase is ready for Hyderabad&apos;s first wave of
                  community builds.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#adb2a4]">
                  We do not publish fabricated projects or placeholder case
                  studies. Submit an experiment, open-source repository, or
                  prototype to collaborate with other builders.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#292d22] pt-5 text-xs text-[#334155]">
                  <div>• Problem &amp; architecture notes</div>
                  <div>• Stack &amp; development status</div>
                  <div>• Repository &amp; live demo links</div>
                  <div>• Open collaboration requests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — HYDERABAD IDENTITY */}
      <section className="border-b border-[#292d22] bg-[#080a05] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="border border-[#292d22] bg-black p-6 sm:p-8">
              <div className="flex items-center justify-between text-[10px] text-[#545f78]">
                <span className="font-mono-tech uppercase tracking-[0.14em]">
                  HYDERABAD, TELANGANA
                </span>
                <Compass size={15} className="text-[#d8ff00]" />
              </div>
              <svg
                viewBox="0 0 460 220"
                className="mt-4 h-auto w-full"
                role="img"
                aria-label="Architectural transition from historic Hyderabad arches to modern technical grid"
              >
                <defs>
                  <linearGradient id="hyd-fade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#081638" />
                    <stop offset="100%" stopColor="#d8ff00" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 190h420"
                  stroke="#e7e9f0"
                  strokeWidth="1.5"
                />
                {/* Historic arches transitioning into precision grid */}
                <path
                  d="M40 190v-70q35-55 70 0v70M130 190v-70q35-55 70 0v70"
                  fill="none"
                  stroke="#081638"
                  strokeWidth="1.4"
                />
                <g stroke="url(#hyd-fade)" strokeWidth="1.2" fill="none">
                  <rect x="235" y="75" width="52" height="115" />
                  <rect x="305" y="50" width="52" height="140" />
                  <rect x="375" y="95" width="45" height="95" />
                  <path d="M235 110h52M235 145h52M305 85h52M305 120h52M305 155h52" strokeDasharray="3 3" />
                </g>
                <text
                  x="40"
                  y="32"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fill="#545f78"
                >
                  HERITAGE CRAFT  →  MODERN SYSTEMS ENGINEERING
                </text>
              </svg>
              <div className="mt-4 flex items-center justify-between border-t border-[#292d22] pt-4 text-[11px] text-[#adb2a4]">
                <span className="font-mono-tech">17.3850° N, 78.4867° E</span>
                <span className="font-medium text-[#f4f4ef]">
                  Local roots. Global ambitions.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="eyebrow">
              <span className="dot" />
              OUR CITY
            </div>
            <h2 className="font-display mt-4 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
              Rooted in Hyderabad.
              <br />
              Built for the world.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.85] text-[#adb2a4]">
              A city where centuries of history meet the next generation of
              innovation. Hyderabad brings together extraordinary engineering
              talent, ambitious entrepreneurs, global technology companies and a
              generation of builders ready to create what&apos;s next.
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.85] text-[#adb2a4]">
              HydBuilders exists to connect that energy. Our ambition is to make
              meaningful technology opportunities accessible to anyone with the
              curiosity and determination to build.
            </p>
            <Link
              href="/about/hyderabad"
              className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-[#d8ff00] hover:text-[#f4f4ef]"
            >
              Read about Hyderabad&apos;s ecosystem
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 09 — PARTNERSHIPS (DEEP NAVY) */}
      <section id="partners" className="bg-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono-tech inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d8ff00] text-black" />
                FOR TECHNOLOGY COMPANIES &amp; ECOSYSTEM PARTNERS
              </div>
              <h2 className="font-display mt-5 text-[clamp(36px,4.8vw,68px)] font-medium leading-[1.06] tracking-[-0.04em]">
                Don&apos;t just reach the next generation.{' '}
                <span className="text-[#c4b5fd]">Build with them.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.85] text-[#cbd5e1]">
                Connect your technology with the people who will experiment with
                it, build on it and shape its future. HydBuilders creates
                opportunities for technology companies, developer platforms and
                innovation ecosystems to engage meaningfully with
                Hyderabad&apos;s emerging technical talent.
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.85] text-[#94a3b8]">
                We believe the strongest partnerships go beyond visibility. They
                create experiences, enable innovation and deliver lasting value.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/partners/request-proposal"
                  className="inline-flex items-center gap-3 rounded-[2px] bg-[#d8ff00] text-black px-6 py-4 text-xs font-medium text-white transition-colors hover:bg-[#d8ff00] text-black"
                >
                  Become an Ecosystem Partner
                  <ArrowUpRight size={15} />
                </Link>
                <Link href="/partners" className="btn-navy-outline">
                  Explore Partnership Opportunities
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-white/15 bg-black/[0.03] p-6 sm:p-8">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#c4b5fd]">
                  PARTNERSHIP OPPORTUNITIES
                </p>
                <ul className="mt-5 divide-y divide-white/10">
                  {PARTNERSHIP_OPPORTUNITIES.map((item, i) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-2.5 text-sm text-[#e2e8f0]"
                    >
                      <span>{item}</span>
                      <span className="font-mono-tech text-[10px] text-[#94a3b8]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — BUILDER MANIFESTO */}
      <section className="border-b border-[#292d22] bg-black py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <ManifestoReveal />
        </div>
      </section>

      {/* SECTION 11 — MEMBERSHIP */}
      <section className="border-b border-[#292d22] bg-[#111507]/60 py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-[5%] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow">
              <span className="dot" />
              MEMBERSHIP
            </div>
            <h2 className="font-display mt-4 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
              You don&apos;t need to have it all figured out.
            </h2>
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.85] text-[#adb2a4]">
              You don&apos;t need a perfect portfolio, a prestigious degree or a
              revolutionary idea. You just need curiosity and the willingness to
              build.
            </p>
            <p className="mt-3 max-w-xl text-[15.5px] leading-[1.85] text-[#adb2a4]">
              Come as a beginner. Come as an expert. Come with an unfinished
              project or nothing more than a question. There&apos;s room for you
              here.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#d9d2ec] bg-black p-7">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
                OPEN TO ALL DISCIPLINES
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#adb2a4]">
                Complete our multi-step membership application to share what you
                are curious about and how you want to participate.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/community/join" className="btn-primary">
                  Become a Builder
                  <ArrowUpRight size={15} />
                </Link>
                <Link href="/community/membership" className="btn-secondary">
                  Learn About Membership
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — NEWSLETTER */}
      <section id="newsletter" className="bg-black py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-[5%] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="eyebrow">
              <span className="dot" />
              DISPATCHES
            </div>
            <h2 className="font-display mt-4 text-[clamp(30px,3.6vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4ef]">
              Stay close to what&apos;s next.
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#adb2a4]">
              Get updates on upcoming events, emerging technologies, community
              projects and meaningful opportunities.
            </p>
          </div>

          <div className="lg:col-span-6">
            <NewsletterForm source="homepage" />
          </div>
        </div>
      </section>
    </main>
  );
}
