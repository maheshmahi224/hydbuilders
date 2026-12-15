export type EventFormatPage = {
  slug: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  whatItIs: string;
  whyItExists: string;
  whoShouldAttend: string;
  structure: { step: string; title: string; detail: string }[];
  activities: string[];
  outcomes: string[];
  preparation: string;
  faqs: { q: string; a: string }[];
};

export const EVENT_FORMAT_PAGES: Record<string, EventFormatPage> = {
  hackathons: {
    slug: 'hackathons',
    eyebrow: 'EVENTS / HACKATHONS',
    headline: 'An idea. A team. A challenge worth solving.',
    subtitle:
      'Intensive, collaborative build sprints focused on working prototypes, technical depth, and honest demonstrations.',
    whatItIs:
      'HydBuilders Hackathons bring together engineers, students, designers, and domain researchers to take an open problem from initial framing to a working prototype within a focused timeframe.',
    whyItExists:
      'Hackathons compress weeks of isolated exploration into a single collaborative sprint—giving participants access to mentors, APIs, hardware kits, and peer feedback.',
    whoShouldAttend:
      'Students, software developers, embedded/IoT builders, ML practitioners, and product thinkers comfortable collaborating in small teams.',
    structure: [
      { step: '01', title: 'Problem Discovery & Team Formation', detail: 'Explore challenge tracks across AI, Web3, IoT, Robotics, and civic systems; form balanced teams.' },
      { step: '02', title: 'Architecture & Prototyping', detail: 'Scope a realistic vertical slice and build with mentor office hours.' },
      { step: '03', title: 'Technical Evaluation', detail: 'Present working software or hardware to practitioner reviewers.' },
      { step: '04', title: 'Live Demonstrations', detail: 'Show real functionality—no fabricated slideware—and share open repositories.' },
    ],
    activities: [
      'Proposed judging criteria: Problem understanding, Technical implementation, Originality, Practical feasibility, Responsible design, and Demonstration quality.',
      'Dedicated mentor checkpoints to help teams narrow scope before building.',
    ],
    outcomes: [
      'A documented prototype repository and technical README.',
      'Practical experience collaborating under time and scope constraints.',
      'Direct technical feedback from experienced engineers.',
    ],
    preparation:
      'Bring your laptop, preferred local toolchain, and curiosity. Specific track prerequisites will be published with each confirmed hackathon.',
    faqs: [
      {
        q: 'Do I need a pre-formed team to participate?',
        a: 'No. Dedicated team-formation sessions help solo builders connect with complementary skills.',
      },
      {
        q: 'Are prize pools or sponsors confirmed?',
        a: 'Confirmed challenge tracks, prizes, and sponsors are announced only when finalised for a specific hackathon.',
      },
    ],
  },
  workshops: {
    slug: 'workshops',
    eyebrow: 'EVENTS / HANDS-ON WORKSHOPS',
    headline: 'Learn by doing, not just watching.',
    subtitle:
      'Guided technical implementation sessions where every participant leaves with working code, hardware telemetry, or a tested architecture.',
    whatItIs:
      'Focused 2–4 hour practical sessions led by practitioners, walking through real toolchains step by step.',
    whyItExists:
      'Passive talks introduce concepts, but real confidence comes from debugging configurations, running tests, and seeing a system work on your own machine.',
    whoShouldAttend:
      'Segmented clearly into Beginner, Intermediate, and Advanced sessions so every participant knows the exact prerequisites beforehand.',
    structure: [
      { step: '01', title: 'Concept Framing', detail: '20 minutes on the architectural why and trade-offs.' },
      { step: '02', title: 'Guided Implementation', detail: 'Hands-on coding or hardware wiring with floating mentors.' },
      { step: '03', title: 'Testing & Edge Cases', detail: 'Verify behaviour, handle failure modes, and inspect logs.' },
      { step: '04', title: 'Take-Home Extension', detail: 'Continue with open starter repositories and reading lists.' },
    ],
    activities: [
      'Beginner: Building a typed REST API or flashing your first microcontroller sensor.',
      'Intermediate: Implementing hybrid RAG retrieval or fuzz-testing a smart contract.',
      'Advanced: Profiling inference tail latency or ROS 2 SLAM simulation.',
    ],
    outcomes: [
      'A working local repository or hardware setup.',
      'Clear mental models of where tools fit and where they fail.',
    ],
    preparation:
      'Install listed prerequisites prior to arrival so workshop time is spent building rather than troubleshooting package managers.',
    faqs: [
      {
        q: 'What if I get stuck during a workshop?',
        a: 'Workshops are designed with mentor-to-participant support so you can unblock setup or logic issues in real time.',
      },
    ],
  },
  meetups: {
    slug: 'meetups',
    eyebrow: 'EVENTS / BUILDER MEETUPS',
    headline: 'Good conversations build better ecosystems.',
    subtitle:
      'Informal, high-signal gatherings for exchanging engineering perspectives, sharing unfinished work, and finding collaborators.',
    whatItIs:
      'Regular community gatherings combining short lightning demos, open table discussions, and unhurried networking.',
    whyItExists:
      'Many of the best open-source collaborations and startup friendships begin in an unscripted conversation after a demo.',
    whoShouldAttend:
      'Anyone curious about building—students, working engineers, researchers, and founders.',
    structure: [
      { step: '01', title: 'Open Arrivals', detail: 'Meet builders across disciplines without awkward icebreakers.' },
      { step: '02', title: 'Lightning Demos', detail: '5-minute raw demos of works-in-progress.' },
      { step: '03', title: 'Topic Circles', detail: 'Small-group discussions around AI, Web3, IoT, or systems.' },
      { step: '04', title: 'Open Networking', detail: 'Connect around shared projects and questions.' },
    ],
    activities: [
      'Bring an unfinished project on your laptop for peer feedback.',
      'Join discipline-specific discussion corners.',
    ],
    outcomes: [
      'New collaborators, honest technical feedback, and broader perspective.',
    ],
    preparation: 'Just bring curiosity—and optionally a prototype or question you are exploring.',
    faqs: [
      {
        q: 'Can beginners attend Builder Meetups?',
        a: 'Yes. Meetups are intentionally welcoming to newcomers and experienced practitioners alike.',
      },
    ],
  },
  conferences: {
    slug: 'conferences',
    eyebrow: 'EVENTS / CONFERENCES',
    headline: 'Multi-track gatherings across emerging technologies.',
    subtitle:
      'Bringing together engineers, researchers, industry leaders, and students for deep technical sessions and ecosystem dialogue.',
    whatItIs:
      'Larger single-day or multi-day summits featuring keynote perspectives, parallel technical tracks, hardware/software showcases, and workshops.',
    whyItExists:
      'Conferences create city-wide momentum—connecting Hyderabad’s engineering community with regional and international practitioners.',
    whoShouldAttend:
      'Developers, technical leads, researchers, university faculty, students, and ecosystem partners.',
    structure: [
      { step: '01', title: 'Opening Perspectives', detail: 'Cross-disciplinary framing from practitioners.' },
      { step: '02', title: 'Parallel Technical Tracks', detail: 'Deep dives across AI, decentralised systems, hardware, and cloud.' },
      { step: '03', title: 'Builder Showcase Floor', detail: 'Live demonstrations from community projects and partners.' },
      { step: '04', title: 'Closing Synthesis', detail: 'Actionable takeaways and community working-group signups.' },
    ],
    activities: ['Technical panels', 'Hands-on breakout labs', 'Live project booths'],
    outcomes: ['Broad exposure across frontier disciplines and senior industry connections.'],
    preparation: 'Review track schedules in advance once a conference is announced.',
    faqs: [
      {
        q: 'How can my company support a HydBuilders conference?',
        a: 'Visit our Partnerships or Sponsorship pages to request a customised collaboration proposal.',
      },
    ],
  },
  bootcamps: {
    slug: 'bootcamps',
    eyebrow: 'EVENTS / TECHNICAL BOOTCAMPS',
    headline: 'Structured cohorts for progressive mastery.',
    subtitle:
      'Multi-week guided learning programmes pairing foundational concepts with weekly build milestones and code reviews.',
    whatItIs:
      'Cohort-based technical programmes focused on taking builders from core fundamentals to a reviewed capstone prototype.',
    whyItExists:
      'Complex domains like embedded firmware, robotics, or production AI agents benefit from sustained, mentored progression over several weeks.',
    whoShouldAttend:
      'Committed learners ready to dedicate consistent weekly hours to hands-on exercises and peer review.',
    structure: [
      { step: '01', title: 'Foundations Module', detail: 'Align on core primitives and tooling.' },
      { step: '02', title: 'Weekly Guided Builds', detail: 'Incremental architecture exercises with mentor review.' },
      { step: '03', title: 'Testing & Hardening', detail: 'Add observability, security checks, and documentation.' },
      { step: '04', title: 'Cohort Demo', detail: 'Present completed work to the wider community.' },
    ],
    activities: ['Weekly office hours', 'Peer pull-request reviews', 'Capstone demonstration'],
    outcomes: ['A production-minded portfolio artefact and strong cohort relationships.'],
    preparation: 'Prerequisites and time commitments will be published clearly for each cohort.',
    faqs: [
      {
        q: 'When does the next bootcamp start?',
        a: 'Upcoming cohorts will be announced on the Events page and via the HydBuilders newsletter.',
      },
    ],
  },
  'demo-days': {
    slug: 'demo-days',
    eyebrow: 'EVENTS / DEMO DAYS',
    headline: 'Show what you built. Hear what matters.',
    subtitle:
      'A stage for live, unscripted product and prototype demonstrations—followed by constructive technical critique.',
    whatItIs:
      'Focused showcase evenings where builders demonstrate working software, hardware, or research tools directly to peers, mentors, and partners.',
    whyItExists:
      'Shipping in front of an audience forces clarity, surfaces real edge cases, and connects builders with people who can help take a prototype further.',
    whoShouldAttend:
      'Builders with a working prototype, open-source maintainers, founders, and curious community reviewers.',
    structure: [
      { step: '01', title: 'Live Demo (No Slide Decks)', detail: 'Show the actual software or hardware running.' },
      { step: '02', title: 'Architecture Walkthrough', detail: 'Briefly explain key design choices and trade-offs.' },
      { step: '03', title: 'Constructive Q&A', detail: 'Receive actionable feedback from engineers and users.' },
      { step: '04', title: 'Open Booths', detail: 'Hands-on testing and collaborator conversations.' },
    ],
    activities: ['5-minute live demos', 'Technical feedback cards', 'Collaborator matching'],
    outcomes: ['Real user testing, sharpened positioning, and potential contributors.'],
    preparation: 'Have a reliable local or hosted demo ready and a clear ask for feedback.',
    faqs: [
      {
        q: 'Does my project need to be finished to demo?',
        a: 'No—working early prototypes and honest experiments are strongly encouraged.',
      },
    ],
  },
  'tech-talks': {
    slug: 'tech-talks',
    eyebrow: 'EVENTS / TECH TALKS',
    headline: 'Practitioner lessons from real engineering systems.',
    subtitle:
      'Candid technical sessions exploring how real architectures are built, debugged, scaled, and maintained.',
    whatItIs:
      'Deep-dive presentations and fireside discussions by engineers, researchers, and founders focused on substance over marketing.',
    whyItExists:
      'Understanding why a team chose a particular database, consensus model, or sensor pipeline saves other builders months of trial and error.',
    whoShouldAttend:
      'Developers, architects, students, and researchers interested in real-world engineering trade-offs.',
    structure: [
      { step: '01', title: 'Context & Constraints', detail: 'What problem and constraints shaped the system.' },
      { step: '02', title: 'Architecture & Trade-offs', detail: 'What worked, what failed, and what was changed.' },
      { step: '03', title: 'Open Technical Q&A', detail: 'Direct audience questions without PR filters.' },
    ],
    activities: ['Architecture post-mortems', 'Live code/trace walkthroughs', 'Q&A'],
    outcomes: ['Sharper architectural judgment and exposure to production practices.'],
    preparation: 'No special setup required; bring sharp questions.',
    faqs: [
      {
        q: 'How can I propose a Tech Talk?',
        a: 'Submit your session abstract and key takeaways through our Become a Speaker form.',
      },
    ],
  },
  calendar: {
    slug: 'calendar',
    eyebrow: 'EVENTS / CALENDAR',
    headline: 'HydBuilders Event Calendar',
    subtitle: 'Track confirmed workshops, hackathons, meetups, and community sessions in Hyderabad.',
    whatItIs:
      'A chronological view of confirmed HydBuilders programming. Currently, no confirmed events are published—new dates appear here as soon as venues and speakers are finalised.',
    whyItExists: 'To give builders and partners one reliable, unembellished schedule.',
    whoShouldAttend: 'All community members and prospective attendees.',
    structure: [
      { step: '01', title: 'Subscribe for Alerts', detail: 'Join the newsletter to receive immediate event announcements.' },
      { step: '02', title: 'Propose or Host', detail: 'Partners and venues can collaborate via Host With Us.' },
    ],
    activities: ['ICS calendar export for confirmed events', 'QR check-in support when enabled'],
    outcomes: ['Stay informed without noise or unconfirmed placeholders.'],
    preparation: 'Check back regularly or subscribe below.',
    faqs: [],
  },
  'past-events': {
    slug: 'past-events',
    eyebrow: 'EVENTS / ARCHIVE',
    headline: 'Past Events Archive',
    subtitle: 'A transparent record of completed HydBuilders workshops, hackathons, and community gatherings.',
    whatItIs:
      'Once HydBuilders hosts its inaugural events, verified summaries, session notes, and approved photo galleries will be archived here.',
    whyItExists: 'We do not fabricate historical events or retrospective metrics.',
    whoShouldAttend: 'Builders, researchers, and partners reviewing past community programming.',
    structure: [
      { step: '01', title: 'Verified Records Only', detail: 'Every archived event reflects actual completed sessions.' },
    ],
    activities: ['Session summaries', 'Approved open-source slides/repos', 'Post-event galleries'],
    outcomes: ['Long-term institutional memory for the Hyderabad builder ecosystem.'],
    preparation: 'Explore our Knowledge Centre and Journal while inaugural events are being scheduled.',
    faqs: [],
  },
  'host-with-us': {
    slug: 'host-with-us',
    eyebrow: 'EVENTS / HOST WITH US',
    headline: 'Co-host a technical workshop, meetup, or hackathon in Hyderabad.',
    subtitle:
      'Collaborate with HydBuilders by providing a venue, technical mentors, or workshop curriculum.',
    whatItIs:
      'Universities, technology companies, coworking hubs, and research labs can partner with HydBuilders to host practical builder experiences.',
    whyItExists:
      'Great technical events require accessible venues, reliable internet, and thoughtful curation.',
    whoShouldAttend:
      'University innovation cells, engineering leaders, developer relations teams, and venue partners.',
    structure: [
      { step: '01', title: 'Share Venue or Track Idea', detail: 'Submit your proposed format, capacity, and preferred dates.' },
      { step: '02', title: 'Joint Curation', detail: 'Align on technical depth, accessibility, and Code of Conduct.' },
      { step: '03', title: 'Execution & Reporting', detail: 'Run the event and review consent-based attendance insights.' },
    ],
    activities: ['Technical workshops', 'Campus hackathons', 'Evening builder meetups'],
    outcomes: ['Meaningful engagement with Hyderabad’s technical community.'],
    preparation: 'Reach out via our Partnership Proposal or Contact form.',
    faqs: [],
  },
};
