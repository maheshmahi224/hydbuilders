'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import type { JournalArticle } from '@/data/journal';

const CATEGORIES = [
  { id: 'all', label: 'All Topics' },
  { id: 'artificial-intelligence', label: 'Artificial Intelligence' },
  { id: 'web3', label: 'Web3 & Blockchain' },
  { id: 'hardware', label: 'Hardware & IoT' },
  { id: 'engineering', label: 'Cloud & Engineering' },
  { id: 'community', label: 'Community' },
  { id: 'research', label: 'Research' },
  { id: 'opinions', label: 'Perspectives' },
];

export function JournalBrowser({
  articles,
  initialCategory = 'all',
}: {
  articles: JournalArticle[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catOk = category === 'all' || a.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [articles, category, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#292d22] pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`px-3 py-1.5 text-xs transition-colors ${
                category === c.id
                  ? 'bg-black text-white'
                  : 'border border-[#292d22] bg-black text-[#adb2a4] hover:border-[#d8ff00] hover:text-[#d8ff00]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a2a59b]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter articles..."
            className="w-full border border-[#414936] bg-black py-2 pl-9 pr-3 text-xs text-[#f4f4ef] placeholder-[#a2a59b] focus:border-[#d8ff00] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#292d22] bg-[#080a05] p-10 text-center">
          <p className="font-display text-lg font-medium text-[#f4f4ef]">
            No articles match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-3 text-xs font-medium text-[#d8ff00] underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group flex flex-col justify-between border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/30"
            >
              <div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-mono-tech uppercase tracking-[0.12em] text-[#d8ff00]">
                    {article.categoryLabel}
                  </span>
                  <span className="font-mono-tech text-[#a2a59b]">
                    {article.readingMinutes} MIN READ
                  </span>
                </div>
                <h2 className="font-display mt-3 text-xl font-medium leading-snug tracking-[-0.02em] text-[#f4f4ef] group-hover:text-[#d8ff00]">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#adb2a4]">
                  {article.summary}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#292d22] pt-4 text-xs font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                <span>{article.byline}</span>
                <ArrowUpRight size={15} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
