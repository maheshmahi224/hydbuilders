'use client';

import { useState } from 'react';

const STAGES = [
  {
    stage: '01',
    title: 'Discovery',
    detail:
      'Understand your product, technical architecture, target developer audience, and educational objectives.',
  },
  {
    stage: '02',
    title: 'Experience Design',
    detail:
      'Co-design an authentic workshop, hackathon track, technical talk, or credit programme tailored to builders.',
  },
  {
    stage: '03',
    title: 'Community Engagement',
    detail:
      'Communicate the opportunity clearly to relevant participants through approved HydBuilders channels.',
  },
  {
    stage: '04',
    title: 'Technical Execution',
    detail:
      'Coordinate venue, speaker preparation, mentors, sandboxes, and hands-on troubleshooting.',
  },
  {
    stage: '05',
    title: 'Feedback & Evaluation',
    detail:
      'Collect verified attendance, workshop completion, and consent-based developer feedback.',
  },
  {
    stage: '06',
    title: 'Continued Collaboration',
    detail:
      'Review outcomes honestly and plan follow-on documentation, showcases, or long-term initiatives.',
  },
];

export function PartnershipLifecycle() {
  const [active, setActive] = useState(0);

  return (
    <div className="border border-[#292d22] bg-black p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#292d22] pb-4">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
          INTERACTIVE TIMELINE // PARTNERSHIP LIFECYCLE
        </span>
        <span className="font-mono-tech text-[10px] text-[#a2a59b]">
          STAGE {STAGES[active].stage} OF 06
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((s, idx) => (
          <button
            key={s.stage}
            type="button"
            onClick={() => setActive(idx)}
            className={`border p-3 text-left transition-colors ${
              idx === active
                ? 'border-[#d8ff00] bg-black text-white'
                : 'border-[#292d22] bg-[#080a05] text-[#f4f4ef] hover:border-[#d8ff00]'
            }`}
          >
            <span className="font-mono-tech text-[10px] opacity-75">
              {s.stage}
            </span>
            <div className="font-display mt-1 text-sm font-medium">{s.title}</div>
          </button>
        ))}
      </div>

      <div className="mt-6 border-t border-[#292d22] pt-5">
        <h3 className="font-display text-lg font-medium text-[#f4f4ef]">
          Stage {STAGES[active].stage} — {STAGES[active].title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#adb2a4]">
          {STAGES[active].detail}
        </p>
      </div>
    </div>
  );
}
