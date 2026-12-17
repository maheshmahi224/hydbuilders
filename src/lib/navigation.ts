export type NavLinkItem = {
  label: string;
  href: string;
  description: string;
  badge?: string;
};

export type MegaMenuColumn = {
  heading: string;
  items: NavLinkItem[];
};

export type TopNavSection = {
  id: string;
  label: string;
  href: string;
  columns: MegaMenuColumn[];
  featured?: {
    eyebrow: string;
    title: string;
    description: string;
    href: string;
    cta: string;
  };
};

export const TOP_NAV_SECTIONS: TopNavSection[] = [
  {
    id: 'about',
    label: 'About',
    href: '/about',
    columns: [
      {
        heading: 'Organisation',
        items: [
          { label: 'Overview', href: '/about', description: 'Why HydBuilders exists and who we bring together.' },
          { label: 'Our Story', href: '/about/our-story', description: 'Bridging theoretical study and practical engineering.' },
          { label: 'Mission & Vision', href: '/about/mission-and-vision', description: 'Five pillars for accessible technical capability.' },
          { label: 'Our Philosophy', href: '/about/our-philosophy', description: 'Seven principles guiding community conduct.' },
          { label: 'Our Values', href: '/about/our-values', description: 'Curiosity, rigour, openness, and accountability.' },
        ],
      },
      {
        heading: 'Ecosystem & Governance',
        items: [
          { label: 'Hyderabad Roots', href: '/about/hyderabad', description: 'Where historic craft meets modern engineering.' },
          { label: 'Roadmap', href: '/about/roadmap', description: 'Six-phase plan from foundation to research.', badge: 'Planned' },
          { label: 'Leadership', href: '/about/leadership', description: 'Organising structure and stewardship model.' },
          { label: 'Governance', href: '/about/governance', description: 'Decision-making, ethics, and community standards.' },
          { label: 'Transparency', href: '/about/transparency', description: 'How we report activities, data, and partnerships.' },
        ],
      },
    ],
    featured: {
      eyebrow: 'INDEPENDENT ORGANISATION',
      title: 'A community built around possibility.',
      description: 'Explore our mission to make emerging technologies, practical knowledge, and meaningful collaborations accessible in Hyderabad.',
      href: '/about',
      cta: 'Read our overview',
    },
  },
  {
    id: 'explore',
    label: 'Explore',
    href: '/technologies',
    columns: [
      {
        heading: 'AI & Intelligence',
        items: [
          { label: 'Artificial Intelligence', href: '/technologies/artificial-intelligence', description: 'Foundations, evaluation, and reliable systems.' },
          { label: 'Generative AI', href: '/technologies/generative-ai', description: 'Transformers, RAG, and production inference.' },
          { label: 'AI Agents', href: '/technologies/ai-agents', description: 'Planning, tool calling, and MCP workflows.' },
          { label: 'Machine Learning', href: '/technologies/machine-learning', description: 'Statistical learning, features, and validation.' },
        ],
      },
      {
        heading: 'Decentralised & Hardware',
        items: [
          { label: 'Web3', href: '/technologies/web3', description: 'Cryptographic verification and digital trust.' },
          { label: 'Blockchain', href: '/technologies/blockchain', description: 'Consensus, state machines, and finality.' },
          { label: 'Decentralised Infrastructure', href: '/technologies/decentralised-infrastructure', description: 'Storage, indexing, and peer networks.' },
          { label: 'Internet of Things', href: '/technologies/internet-of-things', description: 'Sensors, MQTT, gateways, and edge telemetry.' },
          { label: 'Embedded Systems', href: '/technologies/embedded-systems', description: 'Microcontrollers, RTOS, and firmware.' },
          { label: 'Robotics', href: '/technologies/robotics', description: 'Kinematics, perception, and ROS 2.' },
        ],
      },
      {
        heading: 'Infrastructure & Frontier',
        items: [
          { label: 'Cloud Computing', href: '/technologies/cloud-computing', description: 'Distributed compute, reliability, and scale.' },
          { label: 'DevOps', href: '/technologies/devops', description: 'CI/CD, observability, and automation.' },
          { label: 'Cybersecurity', href: '/technologies/cybersecurity', description: 'Threat modelling, privacy, and resilience.' },
          { label: 'Open Source', href: '/technologies/open-source', description: 'Collaborative software and governance.' },
          { label: 'Developer Tools', href: '/technologies/developer-tools', description: 'Compilers, SDKs, and developer experience.' },
          { label: 'Quantum & Spatial', href: '/technologies/quantum-computing', description: 'Quantum algorithms and spatial computing.' },
          { label: 'Emerging Technologies', href: '/technologies/emerging-technologies', description: 'Frontier research across disciplines.' },
        ],
      },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    href: '/events',
    columns: [
      {
        heading: 'Experiences',
        items: [
          { label: 'All Events & Schedule', href: '/events', description: 'Browse upcoming formats, calendar, and filters.' },
          { label: 'Hackathons', href: '/events/hackathons', description: 'Build working prototypes around real problems.' },
          { label: 'Hands-on Workshops', href: '/events/workshops', description: 'Guided technical implementation sessions.' },
          { label: 'Builder Meetups', href: '/events/meetups', description: 'Peer discussions and collaborator discovery.' },
          { label: 'Tech Talks', href: '/events/tech-talks', description: 'Practitioner insights from engineers and researchers.' },
        ],
      },
      {
        heading: 'Programmes & Hosting',
        items: [
          { label: 'Conferences', href: '/events/conferences', description: 'Multi-track gatherings across disciplines.' },
          { label: 'Bootcamps', href: '/events/bootcamps', description: 'Structured multi-week technical cohorts.' },
          { label: 'Demo Days', href: '/events/demo-days', description: 'Showcasing prototypes and gathering feedback.' },
          { label: 'Event Calendar', href: '/events/calendar', description: 'Monthly view of planned and confirmed sessions.' },
          { label: 'Past Events', href: '/events/past-events', description: 'Archive of completed community sessions.' },
          { label: 'Host With Us', href: '/events/host-with-us', description: 'Collaborate on venues or co-hosted sessions.' },
        ],
      },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    href: '/community',
    columns: [
      {
        heading: 'Who Joins HydBuilders',
        items: [
          { label: 'Community Overview', href: '/community', description: 'How diverse disciplines connect and collaborate.' },
          { label: 'Students', href: '/community/students', description: 'Practical experience alongside academic study.' },
          { label: 'Developers & Engineers', href: '/community/developers', description: 'Deep technical exchange and tooling.' },
          { label: 'Founders', href: '/community/founders', description: 'Technical validation and early product craft.' },
          { label: 'Researchers & Mentors', href: '/community/researchers', description: 'Bridging theory, practice, and guidance.' },
        ],
      },
      {
        heading: 'Participate',
        items: [
          { label: 'Join HydBuilders', href: '/community/join', description: 'Apply for community membership.' },
          { label: 'Membership Guide', href: '/community/membership', description: 'What membership entails and expectations.' },
          { label: 'Volunteer', href: '/community/volunteers', description: 'Help run workshops, logistics, and operations.' },
          { label: 'Become a Speaker', href: '/community/speakers', description: 'Propose a technical talk or workshop.' },
          { label: 'Working Groups', href: '/community/working-groups', description: 'Focused technical exploration circles.', badge: 'Proposed' },
          { label: 'Campus Chapters', href: '/community/campus-chapters', description: 'University-level builder chapters.', badge: 'Proposed' },
          { label: 'Ambassadors', href: '/community/ambassadors', description: 'Community representation framework.', badge: 'Proposed' },
        ],
      },
    ],
  },
  {
    id: 'innovation',
    label: 'Innovation',
    href: '/innovation',
    columns: [
      {
        heading: 'Labs & Research',
        items: [
          { label: 'Innovation Overview', href: '/innovation', description: 'Where curiosity becomes open experimentation.' },
          { label: 'HydBuilders Labs', href: '/innovation/labs', description: 'Framework for community-driven R&D.', badge: 'Proposed' },
          { label: 'Research Themes', href: '/innovation/research', description: 'Interdisciplinary problem statements.' },
          { label: 'Open Source', href: '/innovation/open-source', description: 'Shared tooling and public repositories.' },
          { label: 'Experiments', href: '/innovation/experiments', description: 'Early prototypes and technical notes.' },
        ],
      },
      {
        heading: 'Projects & Challenges',
        items: [
          { label: 'Project Showcase', href: '/projects', description: 'Explore community prototypes and experiments.' },
          { label: 'Submit a Project', href: '/projects/submit', description: 'Share your work and find collaborators.' },
          { label: 'Innovation Challenges', href: '/innovation/challenges', description: 'Focused problem statements for builders.' },
          { label: 'Startups', href: '/innovation/startups', description: 'Early technical exploration for founders.' },
          { label: 'Collaborate', href: '/innovation/collaborate', description: 'Propose a joint research or lab initiative.' },
        ],
      },
    ],
  },
  {
    id: 'partnerships',
    label: 'Partnerships',
    href: '/partners',
    columns: [
      {
        heading: 'Partner With Us',
        items: [
          { label: 'Partnerships Overview', href: '/partners', description: 'Flagship overview for ecosystem partners.' },
          { label: 'Why HydBuilders', href: '/partners/why-hydbuilders', description: 'Hands-on developer engagement over ads.' },
          { label: 'Corporate Partnerships', href: '/partners/corporate', description: 'Long-term strategic collaborations.' },
          { label: 'Technology Partners', href: '/partners/technology', description: 'Platform adoption and technical workshops.' },
          { label: 'Sponsorships', href: '/partners/sponsorship', description: 'Event, track, and programme sponsorship.' },
          { label: 'Request Proposal', href: '/partners/request-proposal', description: 'Design a customised partnership model.' },
        ],
      },
      {
        heading: 'Programmes & Reporting',
        items: [
          { label: 'Developer Relations', href: '/partners/developer-relations', description: 'Documentation, onboarding, and feedback.' },
          { label: 'Universities', href: '/partners/universities', description: 'Academic collaborations and workshops.' },
          { label: 'Startups', href: '/partners/startups', description: 'Connecting early teams with engineering talent.' },
          { label: 'Cloud & API Credits', href: '/partners/cloud-and-api-credits', description: 'Reducing barriers to experimentation.' },
          { label: 'Impact & Reporting', href: '/partners/impact-and-reporting', description: 'Transparent, consent-based metrics.' },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/resources',
    columns: [
      {
        heading: 'Knowledge Centre',
        items: [
          { label: 'Resources Hub', href: '/resources', description: 'Structured guides, tools, and references.' },
          { label: 'Problem Statements', href: '/resources/problem-statements', description: '15,999+ AI, Web3, Robotics & 25-domain build prompts.', badge: '15.9K' },
          { label: 'Learning Paths', href: '/resources/learning-paths', description: '10 step-by-step engineering roadmaps.' },
          { label: 'Technical Glossary', href: '/resources/technical-glossary', description: '100+ accurate technical definitions.' },
          { label: 'Developer Tools', href: '/resources/developer-tools', description: 'Categorised software and hardware directory.' },
          { label: 'Starter Kits & Docs', href: '/resources/starter-kits', description: 'Foundational templates and documentation.' },
          { label: 'Career Guides', href: '/resources/career-guides', description: 'Navigating engineering and research paths.' },
        ],
      },
      {
        heading: 'Publication & Opportunities',
        items: [
          { label: 'HydBuilders Journal', href: '/journal', description: '24+ original technical deep dives.' },
          { label: 'Opportunities Board', href: '/opportunities', description: 'Grants, fellowships, and open-source calls.' },
          { label: 'Press & Media Kit', href: '/media', description: 'Brand assets and official announcements.' },
          { label: 'FAQs', href: '/faq', description: 'Answers to common community questions.' },
          { label: 'Contact', href: '/contact', description: 'Reach the HydBuilders team directly.' },
        ],
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Technologies', href: '/technologies' },
      { label: 'Events', href: '/events' },
      { label: 'Projects', href: '/projects' },
      { label: 'Community', href: '/community' },
    ],
  },
  {
    heading: 'Collaborate',
    links: [
      { label: 'Become a Partner', href: '/partners/request-proposal' },
      { label: 'Sponsor an Event', href: '/partners/sponsorship' },
      { label: 'Become a Speaker', href: '/community/speakers' },
      { label: 'Volunteer', href: '/community/volunteers' },
      { label: 'Host an Event', href: '/events/host-with-us' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Journal', href: '/journal' },
      { label: 'Problem Statements', href: '/resources/problem-statements' },
      { label: 'Learning Paths', href: '/resources/learning-paths' },
      { label: 'Technical Glossary', href: '/resources/technical-glossary' },
      { label: 'Opportunities', href: '/opportunities' },
      { label: 'Community Guidelines', href: '/community-guidelines' },
      { label: 'FAQs', href: '/faq' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Contact HydBuilders', href: '/contact' },
      { label: 'Media & Press Kit', href: '/media/press-kit' },
      { label: 'Membership Application', href: '/community/join' },
      { label: 'Submit a Project', href: '/projects/submit' },
      { label: 'Member Account', href: '/account' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Code of Conduct', href: '/code-of-conduct' },
      { label: 'Cookie Policy', href: '/cookie-policy' },
      { label: 'Responsible Disclosure', href: '/responsible-disclosure' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
];
