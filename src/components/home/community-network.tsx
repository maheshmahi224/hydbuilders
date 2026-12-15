'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type GroupNode = {
  id: string;
  label: string;
  role: string;
  participation: string;
  href: string;
  x: number;
  y: number;
};

const GROUPS: GroupNode[] = [
  {
    id: 'students',
    label: 'Students',
    role: 'Foundational learners & campus builders',
    participation:
      'Gain hands-on engineering practice alongside academic study through workshops, peer cohorts, and open-source starter projects.',
    href: '/community/students',
    x: 240,
    y: 44,
  },
  {
    id: 'developers',
    label: 'Developers',
    role: 'Software & full-stack practitioners',
    participation:
      'Exchange architectural judgment, explore emerging toolchains, and collaborate on production-grade open-source software.',
    href: '/community/developers',
    x: 400,
    y: 95,
  },
  {
    id: 'engineers',
    label: 'Engineers',
    role: 'Systems, hardware & infrastructure builders',
    participation:
      'Bridge cloud, embedded systems, robotics, and security through deep technical sessions and interdisciplinary labs.',
    href: '/technologies/embedded-systems',
    x: 438,
    y: 220,
  },
  {
    id: 'founders',
    label: 'Founders',
    role: 'Early-stage product builders',
    participation:
      'Validate technical architectures, run developer demos, and connect with curious early adopters and collaborators.',
    href: '/community/founders',
    x: 382,
    y: 345,
  },
  {
    id: 'researchers',
    label: 'Researchers',
    role: 'Applied & academic explorers',
    participation:
      'Translate theoretical advances in AI, cryptography, and robotics into reproducible prototypes and open technical writing.',
    href: '/community/researchers',
    x: 240,
    y: 392,
  },
  {
    id: 'mentors',
    label: 'Mentors',
    role: 'Experienced industry practitioners',
    participation:
      'Guide architecture reviews, lead hands-on workshops, and share hard-won engineering judgment without gatekeeping.',
    href: '/community/mentors',
    x: 98,
    y: 345,
  },
  {
    id: 'companies',
    label: 'Technology Companies',
    role: 'Global & regional engineering teams',
    participation:
      'Run technical workshops, sponsor hackathons, provide developer credits, and engage meaningfully with Hyderabad talent.',
    href: '/partners/corporate',
    x: 42,
    y: 220,
  },
  {
    id: 'universities',
    label: 'Universities',
    role: 'Academic institutions & faculty',
    participation:
      'Co-host technical bootcamps, support proposed campus chapters, and connect classrooms to practical industry tooling.',
    href: '/partners/universities',
    x: 98,
    y: 95,
  },
  {
    id: 'opensource',
    label: 'Open-Source Contributors',
    role: 'Maintainers & public-good builders',
    participation:
      'Build shared developer tools, steward documentation, and mentor first-time contributors across Hyderabad.',
    href: '/innovation/open-source',
    x: 155,
    y: 170,
  },
];

export function CommunityNetwork() {
  const [selectedId, setSelectedId] = useState<string>('students');
  const active = GROUPS.find((g) => g.id === selectedId) ?? GROUPS[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <div className="border border-[#292d22] bg-black p-4">
          <svg
            viewBox="0 0 480 436"
            className="h-auto w-full"
            role="img"
            aria-label="Interactive HydBuilders community ecosystem network"
          >
            {/* Subtle concentric rings */}
            <circle
              cx="240"
              cy="218"
              r="110"
              fill="none"
              stroke="#e7e9f0"
              strokeDasharray="3 5"
            />
            <circle
              cx="240"
              cy="218"
              r="175"
              fill="none"
              stroke="#e7e9f0"
            />

            {/* Edges to centre */}
            {GROUPS.map((g) => {
              const isSelected = g.id === active.id;
              return (
                <line
                  key={`edge-${g.id}`}
                  x1="240"
                  y1="218"
                  x2={g.x}
                  y2={g.y}
                  stroke={isSelected ? '#d8ff00' : '#cbd5e1'}
                  strokeWidth={isSelected ? 1.8 : 1}
                  strokeDasharray={isSelected ? undefined : '3 3'}
                />
              );
            })}

            {/* Centre Hub */}
            <g>
              <circle
                cx="240"
                cy="218"
                r="40"
                fill="#081638"
                stroke="#d8ff00"
                strokeWidth="2"
              />
              <text
                x="240"
                y="215"
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="Space Grotesk Variable, sans-serif"
                fontSize="11.5"
                fontWeight="600"
              >
                HydBuilders
              </text>
              <text
                x="240"
                y="230"
                textAnchor="middle"
                fill="#c4b5fd"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8"
              >
                ECOSYSTEM
              </text>
            </g>

            {/* Group Nodes */}
            {GROUPS.map((g) => {
              const isSelected = g.id === active.id;
              return (
                <g
                  key={g.id}
                  className="cursor-pointer"
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${g.label}`}
                  onClick={() => setSelectedId(g.id)}
                  onMouseEnter={() => setSelectedId(g.id)}
                  onFocus={() => setSelectedId(g.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(g.id);
                    }
                  }}
                >
                  <circle
                    cx={g.x}
                    cy={g.y}
                    r={isSelected ? 14 : 10}
                    fill={isSelected ? '#d8ff00' : '#ffffff'}
                    stroke={isSelected ? '#d8ff00' : '#081638'}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={g.x}
                    cy={g.y}
                    r={3.5}
                    fill={isSelected ? '#ffffff' : '#d8ff00'}
                  />
                  <text
                    x={g.x}
                    y={g.y + (g.y < 218 ? -18 : 24)}
                    textAnchor="middle"
                    fontFamily="Inter Variable, sans-serif"
                    fontSize="10.5"
                    fontWeight={isSelected ? '600' : '500'}
                    fill={isSelected ? '#d8ff00' : '#081638'}
                  >
                    {g.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="border border-[#292d22] bg-black p-6 sm:p-8">
          <span className="eyebrow">ECOSYSTEM PARTICIPANT</span>
          <h3 className="font-display mt-3 text-2xl font-medium tracking-[-0.02em] text-[#f4f4ef]">
            {active.label}
          </h3>
          <p className="font-mono-tech mt-1 text-[11px] text-[#d8ff00]">
            {active.role}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#adb2a4]">
            {active.participation}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#292d22] pt-5">
            {GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedId(g.id)}
                className={`px-2.5 py-1 text-[11px] transition-colors ${
                  g.id === active.id
                    ? 'bg-black text-white'
                    : 'border border-[#292d22] bg-[#080a05] text-[#adb2a4] hover:border-[#d8ff00] hover:text-[#d8ff00]'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <Link
            href={active.href}
            className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#d8ff00] hover:text-[#f4f4ef]"
          >
            Explore {active.label} programme
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
