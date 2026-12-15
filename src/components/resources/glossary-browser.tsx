'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import type { Term } from '@/lib/types';

export function GlossaryBrowser({ terms }: { terms: Term[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(terms.map((t) => t.category)))],
    [terms]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (category !== 'All' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.plain.toLowerCase().includes(q) ||
        t.technical.toLowerCase().includes(q)
      );
    });
  }, [terms, category, query]);

  return (
    <div>
      <div className="mb-8 space-y-4 border-b border-[#292d22] pb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a2a59b]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 100+ technical terms (e.g., RAG, MQTT, Merkle, ZKP)..."
              className="w-full border border-[#414936] bg-black py-2.5 pl-9 pr-3 text-xs text-[#f4f4ef] placeholder-[#a2a59b] focus:border-[#d8ff00] focus:outline-none"
            />
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#a2a59b]">
            Showing {filtered.length} of {terms.length} terms
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1 text-[11px] transition-colors ${
                category === cat
                  ? 'bg-black text-white'
                  : 'border border-[#292d22] bg-[#080a05] text-[#adb2a4] hover:border-[#d8ff00] hover:text-[#d8ff00]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => {
          const id = encodeURIComponent(
            item.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          );
          return (
            <article
              key={item.term}
              id={id}
              className="scroll-mt-28 border border-[#292d22] bg-black p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                  {item.category}
                </span>
                <Link
                  href={item.route}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#f4f4ef] hover:text-[#d8ff00]"
                >
                  Deep Dive
                  <ArrowUpRight size={12} />
                </Link>
              </div>
              <h2 className="font-display mt-2 text-lg font-medium text-[#f4f4ef]">
                {item.term}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {item.plain}
              </p>
              <p className="mt-2 border-l-2 border-[#292d22] pl-3 text-xs leading-relaxed text-[#a2a59b]">
                <strong className="text-[#f4f4ef]">Technical:</strong>{' '}
                {item.technical}
              </p>
              <p className="mt-2 text-xs text-[#adb2a4]">
                <strong className="text-[#f4f4ef]">Example:</strong>{' '}
                {item.example}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
