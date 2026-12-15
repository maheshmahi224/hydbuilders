export type AboutSubpage = {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    highlights?: { label: string; detail: string }[];
  }[];
  related: { label: string; href: string }[];
};

export const ABOUT_SUBPAGES: Record<string, AboutSubpage> = {
  'our-story': {
    slug: 'our-story',
    eyebrow: 'ABOUT / OUR STORY',
    title: 'Every ecosystem begins with a connection.',
    subtitle:
      'Why HydBuilders exists: closing the gap between theoretical study, fragmented online tutorials, and real-world engineering practice.',
    sections: [
      {
        id: 'the-gap',
        heading: 'The gap between theory and building',
        paragraphs: [
          'Across universities and early-career workplaces, ambitious learners often encounter emerging technologies through isolated video courses, slides, and disconnected documentation. While foundational theory is essential, syntax alone does not teach how real systems behave under constraints.',
          'Without access to experienced practitioners, peer architecture reviews, shared hardware or cloud sandboxes, and honest feedback, promising curiosity frequently stalls before turning into tangible capability.',
        ],
      },
      {
        id: 'the-bridge',
        heading: 'Bringing disciplines into one room',
        paragraphs: [
          'HydBuilders was conceived in Hyderabad as an independent, cross-disciplinary home for builders. Rather than separating AI engineers from embedded developers, or students from senior practitioners, the community brings them together around shared problem statements and hands-on experimentation.',
        ],
      },
    ],
    related: [
      { label: 'Mission & Vision', href: '/about/mission-and-vision' },
      { label: 'Our Philosophy', href: '/about/our-philosophy' },
      { label: 'Roadmap', href: '/about/roadmap' },
    ],
  },
  'mission-and-vision': {
    slug: 'mission-and-vision',
    eyebrow: 'ABOUT / MISSION & VISION',
    title: 'Making emerging technologies and practical opportunity accessible.',
    subtitle:
      'Our mission and vision guide how we design workshops, open-source initiatives, and ecosystem partnerships in Hyderabad.',
    sections: [
      {
        id: 'mission',
        heading: 'Our Mission',
        paragraphs: [
          'To make emerging technologies, practical knowledge and meaningful opportunities more accessible through community-driven learning, experimentation and collaboration.',
        ],
        highlights: [
          {
            label: '01 / Accessible Technology Education',
            detail: 'Clear, structured technical learning without artificial gatekeeping.',
          },
          {
            label: '02 / Practical Experimentation',
            detail: 'Workshops, hackathons, and labs centred on building real artefacts.',
          },
          {
            label: '03 / Cross-Disciplinary Collaboration',
            detail: 'Connecting AI, Web3, IoT, Robotics, Cloud, Security, and Open Source.',
          },
          {
            label: '04 / Industry & Ecosystem Connections',
            detail: 'Meaningful, hands-on engagement between builders, universities, and global companies.',
          },
          {
            label: '05 / Responsible Technological Innovation',
            detail: 'Prioritising privacy, safety, accessibility, and intellectual honesty.',
          },
        ],
      },
      {
        id: 'vision',
        heading: 'Our Vision',
        paragraphs: [
          'To contribute towards a globally connected Hyderabad technology ecosystem where ambitious builders—from first-year students to experienced engineers and founders—can explore emerging technologies, develop meaningful solutions and participate in shaping the future.',
        ],
      },
    ],
    related: [
      { label: 'Our Philosophy', href: '/about/our-philosophy' },
      { label: 'Our Values', href: '/about/our-values' },
      { label: 'Partnerships', href: '/partners' },
    ],
  },
  'our-philosophy': {
    slug: 'our-philosophy',
    eyebrow: 'ABOUT / OUR PHILOSOPHY',
    title: 'Seven principles that shape how we build together.',
    subtitle:
      'Principles only matter when they influence how events are run, how feedback is given, and who feels welcome in the room.',
    sections: [
      {
        id: 'principles',
        heading: 'Core philosophical commitments',
        paragraphs: [
          'Every HydBuilders session, publication, and working group is designed around seven practical commitments.',
        ],
        highlights: [
          {
            label: 'Learning through building',
            detail: 'Replace passive slide consumption with working prototypes, code reviews, and hardware tests.',
          },
          {
            label: 'Curiosity without gatekeeping',
            detail: 'Welcome beginners and experts equally; judge questions by curiosity, not credentials.',
          },
          {
            label: 'Technology beyond disciplines',
            detail: 'Encourage software engineers to touch hardware and hardware builders to explore AI and cloud.',
          },
          {
            label: 'Collaboration before competition',
            detail: 'Even during hackathons, prioritise shared learning and open feedback over zero-sum rivalry.',
          },
          {
            label: 'Responsible experimentation',
            detail: 'Build with threat modelling, data minimisation, and honest communication of limitations.',
          },
          {
            label: 'Open knowledge',
            detail: 'Publish clear technical guides, glossaries, and open-source tools for anyone to learn from.',
          },
          {
            label: 'Meaningful impact',
            detail: 'Focus on real problems and durable engineering skill rather than vanity metrics.',
          },
        ],
      },
    ],
    related: [
      { label: 'Our Values', href: '/about/our-values' },
      { label: 'Code of Conduct', href: '/code-of-conduct' },
    ],
  },
  'our-values': {
    slug: 'our-values',
    eyebrow: 'ABOUT / OUR VALUES',
    title: 'Standards of craft, curiosity, and conduct.',
    subtitle:
      'What we expect of ourselves, our organising contributors, and our ecosystem partners.',
    sections: [
      {
        id: 'values-grid',
        heading: 'How we operate',
        paragraphs: [
          'Technical credibility and human warmth are not opposites. HydBuilders pairs high engineering standards with an inclusive, respectful culture.',
        ],
        highlights: [
          { label: 'Intellectual Honesty', detail: 'Never fabricate metrics, endorsements, or unverified technical claims.' },
          { label: 'Technical Rigour', detail: 'Verify explanations against primary specifications and real code.' },
          { label: 'Respectful Discourse', detail: 'Critique architectures and ideas constructively, never people.' },
          { label: 'Openness & Accessibility', detail: 'Design events, digital platforms, and resources so diverse builders can participate.' },
        ],
      },
    ],
    related: [
      { label: 'Governance', href: '/about/governance' },
      { label: 'Transparency', href: '/about/transparency' },
    ],
  },
  hyderabad: {
    slug: 'hyderabad',
    eyebrow: 'ABOUT / HYDERABAD ROOTS',
    title: 'Rooted in Hyderabad. Built for the world.',
    subtitle:
      'A city where centuries of architectural and scientific craft meet one of India’s most dynamic engineering and research ecosystems.',
    sections: [
      {
        id: 'city-energy',
        heading: 'A convergence of talent and ambition',
        paragraphs: [
          'Hyderabad is home to global engineering centres, deep-tech startups, research institutions, semiconductor and embedded teams, and tens of thousands of curious students.',
          'Yet much of that talent remains siloed inside individual campuses or corporate teams. HydBuilders exists to create neutral, high-trust spaces where those worlds intersect.',
        ],
      },
      {
        id: 'global-outlook',
        heading: 'Local density, global standards',
        paragraphs: [
          'Everything we publish and organise is held to international technical standards—connecting Hyderabad’s builders with global open-source ecosystems, developer platforms, and frontier research.',
        ],
      },
    ],
    related: [
      { label: 'Community Ecosystem', href: '/community' },
      { label: 'Universities & Campus Partnerships', href: '/partners/universities' },
    ],
  },
  roadmap: {
    slug: 'roadmap',
    eyebrow: 'ABOUT / ROADMAP',
    title: 'A phased, transparent path forward.',
    subtitle:
      'Distinguishing planned ecosystem phases from confirmed activities—without invented completion dates.',
    badge: 'Forward-Looking Plan',
    sections: [
      {
        id: 'phases',
        heading: 'Six-phase ecosystem roadmap',
        paragraphs: [
          'HydBuilders is being built deliberately in stages so quality, governance, and community trust scale together.',
        ],
        highlights: [
          { label: 'Phase 01 — Community Foundations', detail: 'Establish brand identity, knowledge platform, membership intake, and core governance standards.' },
          { label: 'Phase 02 — Technical Events & Learning Experiences', detail: 'Launch hands-on workshops, builder meetups, tech talks, and inaugural hackathons.' },
          { label: 'Phase 03 — Industry & Ecosystem Partnerships', detail: 'Collaborate with technology companies on developer education, workshops, and tool access.' },
          { label: 'Phase 04 — Campus & Working-Group Expansion (Proposed)', detail: 'Activate university chapters and focused technical working groups across Hyderabad.' },
          { label: 'Phase 05 — Research, Open-Source & Innovation Initiatives (Proposed)', detail: 'Launch HydBuilders Labs experiments, open-source sprints, and project showcases.' },
          { label: 'Phase 06 — Broader Ecosystem Collaboration (Proposed)', detail: 'Connect regional builders with national and international technology networks.' },
        ],
      },
    ],
    related: [
      { label: 'Transparency', href: '/about/transparency' },
      { label: 'Events', href: '/events' },
    ],
  },
  leadership: {
    slug: 'leadership',
    eyebrow: 'ABOUT / ORGANISING TEAM',
    title: 'Stewardship and organising structure.',
    subtitle:
      'How HydBuilders structures community stewardship, programme operations, and technical curation.',
    sections: [
      {
        id: 'stewardship',
        heading: 'Organising team & working roles',
        paragraphs: [
          'HydBuilders is coordinated by an organising team of builders, engineers, and community stewards in Hyderabad. Individual team profiles and confirmed role assignments will be published here once finalised.',
          'We do not publish placeholder biographies or fabricated credentials. If you would like to contribute to operations, technical curation, or mentorship, you can apply through our Volunteer or Speaker pathways.',
        ],
      },
    ],
    related: [
      { label: 'Volunteer With Us', href: '/community/volunteers' },
      { label: 'Governance', href: '/about/governance' },
    ],
  },
  governance: {
    slug: 'governance',
    eyebrow: 'ABOUT / GOVERNANCE',
    title: 'Independent, accountable community stewardship.',
    subtitle:
      'How HydBuilders maintains editorial independence, ethical partnerships, and safe community spaces.',
    sections: [
      {
        id: 'independence',
        heading: 'Editorial and technical independence',
        paragraphs: [
          'HydBuilders maintains clear separation between educational content and commercial sponsorships. Partner-supported workshops and hackathons are always clearly labelled, and technical guides never make unverified product claims.',
        ],
      },
      {
        id: 'safety',
        heading: 'Community safety and conflict resolution',
        paragraphs: [
          'All participants—including attendees, speakers, mentors, volunteers, and sponsors—are bound by the HydBuilders Code of Conduct across both physical venues and digital channels.',
        ],
      },
    ],
    related: [
      { label: 'Code of Conduct', href: '/code-of-conduct' },
      { label: 'Transparency', href: '/about/transparency' },
    ],
  },
  transparency: {
    slug: 'transparency',
    eyebrow: 'ABOUT / TRANSPARENCY',
    title: 'Clear boundaries between confirmed facts and plans.',
    subtitle:
      'Our commitment to honest reporting, consent-based data handling, and verifiable community metrics.',
    sections: [
      {
        id: 'reporting',
        heading: 'What we publish—and what we never fabricate',
        paragraphs: [
          'HydBuilders does not publish estimated attendance figures, unconfirmed partner logos, or inflated impact claims. Metrics shared with partners or the public are strictly derived from verified registrations, attendance check-ins, and voluntary participant feedback.',
          'Proposed programmes such as Campus Chapters, Ambassadors, and HydBuilders Labs are explicitly labelled as proposed until operational launch.',
        ],
      },
    ],
    related: [
      { label: 'Impact & Reporting', href: '/partners/impact-and-reporting' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
};
