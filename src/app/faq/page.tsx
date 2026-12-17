import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    '25+ answers about HydBuilders membership, events, technology tracks, partnerships, open source, and community governance.',
};

const FAQS = [
  {
    q: 'What is HydBuilders?',
    a: 'HydBuilders is an independent technology community headquartered in Hyderabad, Telangana, bringing together students, developers, engineers, researchers, founders, mentors, and global technology partners.',
  },
  {
    q: 'Who can join HydBuilders?',
    a: 'Anyone with genuine curiosity and a willingness to build—from first-year engineering students and self-taught developers to senior architects and researchers.',
  },
  {
    q: 'Do I need an existing portfolio or prestigious degree to apply?',
    a: 'No. We value curiosity, effort, and willingness to collaborate far more than credentials.',
  },
  {
    q: 'Is HydBuilders only for software engineers?',
    a: 'No. Our ecosystem spans software, AI, Web3, IoT, embedded firmware, robotics, hardware, cloud infrastructure, cybersecurity, and design.',
  },
  {
    q: 'Where are HydBuilders events held?',
    a: 'In-person sessions are hosted across Hyderabad, Telangana, alongside occasional online workshops or hybrid discussions.',
  },
  {
    q: 'Why does the Events page currently show no confirmed dates?',
    a: 'We never invent placeholder events, speakers, or venues. Confirmed events are published only once logistics and technical curricula are finalised.',
  },
  {
    q: 'How will I know when the first events are announced?',
    a: 'Subscribe to HydBuilders dispatches on the homepage or check the Events Calendar page.',
  },
  {
    q: 'What makes HydBuilders workshops different from standard lectures?',
    a: 'Workshops are hands-on implementation sessions where participants write code, wire sensors, test APIs, and debug real systems with mentor support.',
  },
  {
    q: 'Can beginners attend Builder Meetups and Workshops?',
    a: 'Yes. Every session clearly states whether it is Beginner, Intermediate, or Advanced so you know what to expect beforehand.',
  },
  {
    q: 'How can I propose a technical talk or workshop?',
    a: 'Submit your session title, abstract, and key takeaways through our Become a Speaker page.',
  },
  {
    q: 'How can I volunteer to help run HydBuilders?',
    a: 'Apply through the Volunteer page to help with event operations, workshop mentoring, technical writing, or campus outreach.',
  },
  {
    q: 'Are Campus Chapters and Ambassador programmes active yet?',
    a: 'Both Campus Chapters and the Ambassador programme are currently proposed frameworks and are clearly labelled as such until operational launch.',
  },
  {
    q: 'What is HydBuilders Labs?',
    a: 'HydBuilders Labs is a proposed framework for community-driven technical exploration across experimental AI, agentic systems, hardware, and open source.',
  },
  {
    q: 'Can I submit an unfinished prototype to the Project Showcase?',
    a: 'Yes. Honest experiments and early prototypes seeking collaborators or technical feedback are strongly encouraged.',
  },
  {
    q: 'Do you guarantee startup funding or incubation for founders?',
    a: 'No. HydBuilders provides peer feedback, Demo Days, and technical connections—not financial investment or formal incubation.',
  },
  {
    q: 'How can technology companies partner with HydBuilders?',
    a: 'Companies can sponsor hackathons, co-host hands-on workshops, support developer education, or provide sandbox credits via a customised partnership proposal.',
  },
  {
    q: 'Do you publish fixed sponsorship pricing tiers?',
    a: 'No. Every partnership is scoped around specific objectives, format, and community value.',
  },
  {
    q: 'Do you guarantee attendance numbers or product conversions for partners?',
    a: 'No. We provide honest, consent-based post-event reporting on verified registrations, check-ins, and participant feedback.',
  },
  {
    q: 'Are tools listed in the Developer Tools Directory official HydBuilders partners?',
    a: 'No. The directory is an independent educational reference and does not imply commercial partnerships.',
  },
  {
    q: 'How does HydBuilders handle personal data?',
    a: 'We collect only necessary information with explicit consent and never sell personal data. See our Privacy Policy for details.',
  },
  {
    q: 'What is expected of members and attendees regarding behaviour?',
    a: 'All participants—attendees, speakers, mentors, volunteers, and sponsors—must uphold our Code of Conduct.',
  },
  {
    q: 'How can a university collaborate with HydBuilders?',
    a: 'Faculty and student bodies can reach out via University Partnerships or Host With Us to co-organise practical workshops.',
  },
  {
    q: 'Are the Journal articles written for beginners or senior engineers?',
    a: 'Both—each article aims for plain-language clarity paired with accurate architectural detail and primary references.',
  },
  {
    q: 'How do I report a security vulnerability on the HydBuilders platform?',
    a: 'Follow our Responsible Disclosure guidelines to report issues privately before public disclosure.',
  },
  {
    q: 'How can I contact the HydBuilders team directly?',
    a: 'Use the Contact page for general enquiries, venue offers, media questions, or partnership discussions.',
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <main className="bg-black py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          FREQUENTLY ASKED QUESTIONS
        </div>
        <h1 className="font-display mt-4 text-[clamp(34px,4.2vw,56px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
          Clear answers about HydBuilders.
        </h1>
        <p className="mt-4 text-base text-[#adb2a4]">
          25 questions covering membership, events, programmes, partnerships, and
          community standards.
        </p>

        <div className="mt-10 divide-y divide-[#e7e9f0] border-y border-[#292d22]">
          {FAQS.map((item, idx) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <span className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-[11px] text-[#d8ff00]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-medium text-[#f4f4ef] group-open:text-[#d8ff00]">
                    {item.q}
                  </span>
                </span>
                <span className="font-mono-tech text-sm text-[#a2a59b] group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 pl-8 text-sm leading-[1.8] text-[#adb2a4]">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Ask Another Question
          </Link>
          <Link href="/community/join" className="btn-secondary">
            Become a Builder
          </Link>
        </div>
      </div>
    </main>
  );
}
