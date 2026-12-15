export type CommunityProgramme = {
  slug: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  badge?: string;
  overview: string[];
  pillars: { title: string; detail: string }[];
  howToParticipate: string;
};

export const COMMUNITY_PROGRAMMES: Record<string, CommunityProgramme> = {
  membership: {
    slug: 'membership',
    eyebrow: 'COMMUNITY / MEMBERSHIP',
    headline: 'You don’t need to have it all figured out.',
    subtitle:
      'HydBuilders membership is built around curiosity, mutual respect, and the willingness to learn and build in public.',
    overview: [
      'Membership is open to first-year students, self-taught developers, senior engineers, researchers, founders, and mentors.',
      'There are no arbitrary gatekeeping fees or credential barriers. We ask only that members uphold our Code of Conduct and bring genuine curiosity.',
    ],
    pillars: [
      { title: 'Practical Participation', detail: 'Access to hands-on workshops, hackathons, and demo days.' },
      { title: 'Peer Collaboration', detail: 'Connect with builders across AI, Web3, IoT, robotics, and cloud.' },
      { title: 'Open Knowledge', detail: 'Contribute to and learn from community resources and open-source projects.' },
    ],
    howToParticipate: 'Complete the multi-step membership application to share your interests and goals.',
  },
  students: {
    slug: 'students',
    eyebrow: 'COMMUNITY / STUDENTS',
    headline: 'Your degree is a beginning, not a boundary.',
    subtitle:
      'Pair academic foundations with practical engineering habits, real-world tooling, and peer collaboration.',
    overview: [
      'University coursework builds essential mathematical and theoretical foundations, but rarely teaches how teams ship, test, and debug real systems.',
      'HydBuilders gives students a welcoming environment to ask honest questions, build portfolio projects that go beyond tutorial clones, and learn directly from working engineers.',
    ],
    pillars: [
      { title: 'Beginner-Friendly Workshops', detail: 'Structured, zero-judgement sessions on Git, APIs, AI, and hardware.' },
      { title: 'Project Collaboration', detail: 'Find teammates for hackathons and open-source starter issues.' },
      { title: 'Industry Exposure', detail: 'Understand how production engineering, security, and research operate.' },
    ],
    howToParticipate: 'Apply as a Student member and explore our 10 structured Learning Pathways.',
  },
  developers: {
    slug: 'developers',
    eyebrow: 'COMMUNITY / DEVELOPERS & ENGINEERS',
    headline: 'Build better things with better connections.',
    subtitle:
      'Architectural exchange, deep technical sessions, open-source tooling, and cross-disciplinary experimentation.',
    overview: [
      'Working developers and systems engineers often hit a ceiling when every day is spent inside one stack. HydBuilders creates space to explore adjacent domains—like an infrastructure engineer learning ROS 2, or a backend developer experimenting with local inference.',
    ],
    pillars: [
      { title: 'Deep Technical Exchange', detail: 'Candid post-mortems, architecture reviews, and systems discussions.' },
      { title: 'Open-Source Sprints', detail: 'Collaborate on shared developer tools and regional public-good software.' },
      { title: 'Mentorship', detail: 'Sharpen your own clarity by guiding emerging builders.' },
    ],
    howToParticipate: 'Join as a Developer or propose a Tech Talk or Hands-on Workshop.',
  },
  founders: {
    slug: 'founders',
    eyebrow: 'COMMUNITY / FOUNDERS',
    headline: 'From an idea worth exploring to a product worth building.',
    subtitle:
      'Early technical validation, candid developer feedback, and engineering connections—without hype or false promises.',
    overview: [
      'Early-stage technical founders need honest feedback on architecture, developer experience, and real user workflows.',
      'HydBuilders connects founders with curious engineers and domain researchers. Note: HydBuilders is an independent community and does not promise funding, investment, or formal incubation.',
    ],
    pillars: [
      { title: 'Technical Validation', detail: 'Demo early prototypes at Demo Days and gather unfiltered feedback.' },
      { title: 'Collaborator Discovery', detail: 'Meet engineers and researchers aligned with hard technical problems.' },
      { title: 'Developer Education', detail: 'Host technical workshops when building developer-facing tools.' },
    ],
    howToParticipate: 'Join the community, submit a prototype to the Showcase, or explore Startup Partnerships.',
  },
  researchers: {
    slug: 'researchers',
    eyebrow: 'COMMUNITY / RESEARCHERS',
    headline: 'Connecting theoretical rigour with practical engineering.',
    subtitle:
      'Interdisciplinary dialogue across machine learning, cryptography, robotics, security, and systems research.',
    overview: [
      'Promising research frequently remains locked inside papers without reproducible code or engineering collaborators. HydBuilders bridges academic and applied researchers with builders eager to test and implement ideas.',
    ],
    pillars: [
      { title: 'Reproducible Prototypes', detail: 'Turn research hypotheses into open benchmarks and reference code.' },
      { title: 'Cross-Domain Dialogue', detail: 'Connect AI researchers with hardware, security, and HCI builders.' },
      { title: 'Responsible Innovation', detail: 'Advance evaluation, safety, and transparent limitation reporting.' },
    ],
    howToParticipate: 'Propose a research talk or collaborate through HydBuilders Labs.',
  },
  mentors: {
    slug: 'mentors',
    eyebrow: 'COMMUNITY / MENTORS',
    headline: 'Share hard-won engineering judgment.',
    subtitle:
      'Help the next wave of Hyderabad builders avoid common pitfalls through architecture reviews, workshops, and office hours.',
    overview: [
      'A 20-minute architecture review from an experienced practitioner can save a student or early founder weeks of frustration. Mentors contribute at hackathons, workshops, and project reviews.',
    ],
    pillars: [
      { title: 'Project & Code Reviews', detail: 'Offer constructive, practical feedback on real prototypes.' },
      { title: 'Workshop Leadership', detail: 'Lead focused hands-on sessions on tools you know deeply.' },
      { title: 'Career Perspective', detail: 'Help emerging engineers navigate technical depth and trade-offs.' },
    ],
    howToParticipate: 'Apply via Membership (select Mentor) or Volunteer pathways.',
  },
  'campus-chapters': {
    slug: 'campus-chapters',
    eyebrow: 'COMMUNITY / CAMPUS CHAPTERS',
    headline: 'Bringing builder culture to Hyderabad campuses.',
    subtitle:
      'A proposed distributed university model connecting student chapters with shared curriculum, mentors, and city-wide events.',
    badge: 'Proposed Programme',
    overview: [
      'HydBuilders Campus Chapters are currently a proposed framework. Once activated, student-led chapters at partner universities will host study groups, hands-on workshops, and local project showcases aligned with HydBuilders standards.',
    ],
    pillars: [
      { title: 'Chapter Objectives', detail: 'Bridge classroom theory and hands-on building on campus.' },
      { title: 'Standards & Reporting', detail: 'Open, inclusive events adhering to the HydBuilders Code of Conduct.' },
      { title: 'City-Wide Connection', detail: 'Connect campus builders directly to mentors and industry workshops.' },
    ],
    howToParticipate: 'University representatives and student leads can express interest via Contact or University Partnerships.',
  },
  ambassadors: {
    slug: 'ambassadors',
    eyebrow: 'COMMUNITY / AMBASSADORS',
    headline: 'Representing HydBuilders with integrity.',
    subtitle:
      'A proposed ambassador framework for community coordination, campus awareness, and welcoming onboarding.',
    badge: 'Proposed Programme',
    overview: [
      'The HydBuilders Ambassador programme is currently proposed and not yet active. When launched, ambassadors will help coordinate local study circles, welcome first-time attendees, and communicate upcoming opportunities responsibly—without unconfirmed perks or compensation.',
    ],
    pillars: [
      { title: 'Welcoming Onboarding', detail: 'Ensure newcomers feel comfortable at their first meetup or workshop.' },
      { title: 'Responsible Communication', detail: 'Share accurate event details and technical resources.' },
      { title: 'Local Coordination', detail: 'Surface campus and neighbourhood builder needs.' },
    ],
    howToParticipate: 'Join HydBuilders as a member or volunteer while this programme is being finalised.',
  },
  'working-groups': {
    slug: 'working-groups',
    eyebrow: 'COMMUNITY / WORKING GROUPS',
    headline: 'Focused technical circles built around shared curiosity.',
    subtitle:
      'Proposed peer-led working groups in AI engineering, blockchain, embedded systems, robotics, open source, and infrastructure.',
    badge: 'Proposed Programme',
    overview: [
      'Working groups are proposed small-group cohorts that meet regularly to study specifications, build open-source tools, and publish technical notes.',
    ],
    pillars: [
      { title: 'AI Engineering & Agents', detail: 'Evaluation harnesses, RAG reliability, and MCP tooling.' },
      { title: 'Blockchain & Cryptography', detail: 'Protocol internals, Foundry fuzzing, and verifiable credentials.' },
      { title: 'Embedded, IoT & Robotics', detail: 'RTOS firmware, MQTT telemetry, and ROS 2 simulation.' },
      { title: 'Open Source & Infrastructure', detail: 'Developer tooling, observability, and reproducible builds.' },
    ],
    howToParticipate: 'Indicate your preferred technology track in the Membership application.',
  },
};
