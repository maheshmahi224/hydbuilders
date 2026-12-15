export type PolicyPage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  notice: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const LEGAL_PAGES: Record<string, PolicyPage> = {
  support: {
    eyebrow: 'SUPPORT',
    title: 'Community & Platform Support',
    subtitle: 'How to get help with membership applications, event registrations, accessibility, or technical content.',
    notice: 'For urgent venue or accessibility assistance at a confirmed event, contact details will be provided on your registration confirmation.',
    sections: [
      {
        heading: 'General assistance',
        paragraphs: [
          'If you have questions about joining HydBuilders, submitting a project, or proposing a session, start with our 25-question FAQ or reach out directly through the Contact page.',
        ],
      },
    ],
  },
  accessibility: {
    eyebrow: 'ACCESSIBILITY STATEMENT',
    title: 'Commitment to WCAG 2.2 AA Accessibility',
    subtitle: 'Designing an inclusive digital platform and welcoming physical spaces for all builders.',
    notice: 'We actively test keyboard navigation, visible focus states, semantic landmarks, colour contrast, and reduced-motion preferences.',
    sections: [
      {
        heading: 'Digital accessibility standards',
        paragraphs: [
          'HydBuilders targets WCAG 2.2 Level AA compliance across all public pages, forms, interactive diagrams, and navigation menus. All animations respect prefers-reduced-motion settings.',
        ],
      },
      {
        heading: 'Event accessibility',
        paragraphs: [
          'Every confirmed HydBuilders event page includes venue accessibility notes, and registration forms allow attendees to request reasonable accommodations in advance.',
        ],
      },
    ],
  },
  'code-of-conduct': {
    eyebrow: 'CODE OF CONDUCT',
    title: 'A safe, respectful environment for every builder.',
    subtitle: 'Expected standards of behaviour across all HydBuilders events, online spaces, and collaborations.',
    notice: 'Applies equally to attendees, speakers, mentors, volunteers, organisers, and sponsors.',
    sections: [
      {
        heading: 'Expected behaviour',
        paragraphs: [
          'Be welcoming, considerate, and intellectually honest. Critique ideas and architectures constructively; never attack individuals. Respect personal boundaries and diverse experience levels.',
        ],
      },
      {
        heading: 'Unacceptable behaviour',
        paragraphs: [
          'Harassment, discrimination, intimidation, unwelcome sexual attention, disruption of sessions, or sharing others’ private information without consent are strictly not tolerated.',
        ],
      },
    ],
  },
  'community-guidelines': {
    eyebrow: 'COMMUNITY GUIDELINES',
    title: 'How we collaborate and share knowledge.',
    subtitle: 'Practical norms for discussions, project feedback, and open-source contributions.',
    notice: 'High-signal technical communities depend on generosity paired with honesty.',
    sections: [
      {
        heading: 'Constructive technical exchange',
        paragraphs: [
          'Ask questions openly without fear of judgment. When sharing feedback on someone’s prototype, explain what works well alongside concrete, actionable suggestions.',
          'Avoid unsolicited promotional spam, deceptive claims, or uncredited reuse of another builder’s work.',
        ],
      },
    ],
  },
  'event-guidelines': {
    eyebrow: 'EVENT GUIDELINES',
    title: 'Participation guidelines for workshops, hackathons, and meetups.',
    subtitle: 'What to expect before, during, and after a HydBuilders gathering.',
    notice: 'Specific venue rules and prerequisites are always listed on individual confirmed event pages.',
    sections: [
      {
        heading: 'Before & during events',
        paragraphs: [
          'Register honestly and cancel promptly if you can no longer attend so waitlisted builders can take your seat. Follow venue safety instructions and uphold the Code of Conduct at all times.',
        ],
      },
    ],
  },
  privacy: {
    eyebrow: 'PRIVACY POLICY',
    title: 'Responsible handling of personal information.',
    subtitle: 'How HydBuilders collects, uses, and protects information submitted through this platform.',
    notice: 'Review required prior to formal organisational launch. Reflects the actual static and optional Supabase data architecture of this website.',
    sections: [
      {
        heading: 'Data we collect',
        paragraphs: [
          'We collect only the information you explicitly submit in forms (such as membership applications, newsletter subscriptions, partnership enquiries, volunteer/speaker proposals, and project submissions) with your recorded consent.',
          'In static preview mode without a configured database, form submissions are stored only in your own browser’s localStorage and are never transmitted to external servers.',
        ],
      },
      {
        heading: 'How we use and protect data',
        paragraphs: [
          'Information is used strictly to coordinate community programmes, respond to enquiries, and share opted-in updates. We never sell personal data to third parties.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'TERMS OF USE',
    title: 'Terms governing use of the HydBuilders platform.',
    subtitle: 'Clear terms for using HydBuilders educational resources, community forms, and showcases.',
    notice: 'Review required prior to formal organisational launch.',
    sections: [
      {
        heading: 'Educational purpose & intellectual property',
        paragraphs: [
          'Technical guides, glossaries, and learning pathways are provided for educational purposes. Builders retain ownership of projects they submit while granting HydBuilders permission to display approved showcase summaries.',
        ],
      },
    ],
  },
  'cookie-policy': {
    eyebrow: 'COOKIE POLICY',
    title: 'Minimal, transparent local storage usage.',
    subtitle: 'HydBuilders avoids invasive third-party advertising trackers.',
    notice: 'In static mode, only essential browser localStorage is used for recent search history and optional local form previews.',
    sections: [
      {
        heading: 'Essential storage only',
        paragraphs: [
          'We do not run third-party ad-tech tracking cookies. Recent search queries and local preview submissions are stored strictly in your browser and can be cleared at any time.',
        ],
      },
    ],
  },
  'responsible-disclosure': {
    eyebrow: 'SECURITY / RESPONSIBLE DISCLOSURE',
    title: 'Reporting security vulnerabilities responsibly.',
    subtitle: 'Working with security researchers to keep HydBuilders and community data safe.',
    notice: 'Please report suspected vulnerabilities privately before public disclosure.',
    sections: [
      {
        heading: 'Reporting guidelines',
        paragraphs: [
          'If you discover a security issue in the HydBuilders platform, submit clear reproduction steps through the Contact page (selecting Security / Responsible Disclosure). Do not access or modify other users’ data or degrade service availability during testing.',
        ],
      },
    ],
  },
};
