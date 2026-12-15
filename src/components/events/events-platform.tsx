'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calendar, List, Search } from 'lucide-react';

const FORMATS = [
  'All Formats',
  'Hackathons',
  'Workshops',
  'Meetups',
  'Tech Talks',
  'Demo Days',
  'Conferences',
  'Bootcamps',
];

const TECHNOLOGIES = [
  'All Technologies',
  'Artificial Intelligence',
  'Web3 & Blockchain',
  'IoT & Embedded',
  'Robotics',
  'Cloud & DevOps',
  'Cybersecurity',
  'Open Source',
];

export function EventsPlatform() {
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('All Formats');
  const [technology, setTechnology] = useState('All Technologies');

  return (
    <div className="space-y-8">
      {/* Filter & View Controls */}
      <div className="flex flex-col justify-between gap-4 border border-[#292d22] bg-[#080a05] p-5 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a2a59b]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search upcoming events..."
              className="w-full border border-[#414936] bg-black py-2 pl-9 pr-3 text-xs text-[#f4f4ef] placeholder-[#a2a59b]"
            />
          </div>

          <select
            aria-label="Filter by event format"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="border border-[#414936] bg-black px-3 py-2 text-xs text-[#f4f4ef]"
          >
            {FORMATS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by technology"
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
            className="border border-[#414936] bg-black px-3 py-2 text-xs text-[#f4f4ef]"
          >
            {TECHNOLOGIES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1 self-start border border-[#414936] bg-black p-1 lg:self-auto">
          <button
            type="button"
            onClick={() => setView('list')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${
              view === 'list'
                ? 'bg-black text-white'
                : 'text-[#adb2a4] hover:text-[#f4f4ef]'
            }`}
          >
            <List size={13} />
            List View
          </button>
          <button
            type="button"
            onClick={() => setView('calendar')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${
              view === 'calendar'
                ? 'bg-black text-white'
                : 'text-[#adb2a4] hover:text-[#f4f4ef]'
            }`}
          >
            <Calendar size={13} />
            Calendar View
          </button>
        </div>
      </div>

      {/* Intentional Empty State (no fabricated events) */}
      <div className="blueprint-grid border border-[#292d22] bg-black p-8 sm:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono-tech inline-block border border-[#d9d2ec] bg-[#111507] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
            {view === 'calendar' ? 'CALENDAR VIEW // NO CONFIRMED DATES' : 'UPCOMING EVENTS // IN THE MAKING'}
          </span>
          <h2 className="font-display mt-5 text-2xl font-medium tracking-[-0.02em] text-[#f4f4ef] sm:text-3xl">
            The next experience is taking shape. Be the first to know when it goes live.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#adb2a4]">
            We only publish events once venues, speakers, and technical
            prerequisites are confirmed. Subscribe to receive immediate
            notifications when registration opens.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/#newsletter" className="btn-primary">
              Notify Me About Upcoming Events
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/community/speakers" className="btn-secondary">
              Propose a Session
            </Link>
            <Link href="/events/host-with-us" className="btn-secondary">
              Host With Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
