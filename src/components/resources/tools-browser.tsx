'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import type { Tool } from '@/lib/types';

export function ToolsBrowser({
  tools,
  initialCategory = 'All',
}: {
  tools: Tool[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(tools.map((t) => t.category)))],
    [tools]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (category !== 'All' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.use.toLowerCase().includes(q)
      );
    });
  }, [tools, category, query]);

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
              placeholder="Search tools, SDKs, frameworks..."
              className="w-full border border-[#414936] bg-black py-2.5 pl-9 pr-3 text-xs text-[#f4f4ef] placeholder-[#a2a59b] focus:border-[#d8ff00] focus:outline-none"
            />
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#a2a59b]">
            {filtered.length} tools listed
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

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((tool) => {
          const id = encodeURIComponent(
            tool.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          );
          return (
            <article
              key={tool.name}
              id={id}
              className="scroll-mt-28 flex flex-col justify-between border border-[#292d22] bg-black p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                    {tool.category}
                  </span>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#f4f4ef] hover:text-[#d8ff00]"
                  >
                    Official Docs
                    <ArrowUpRight size={13} />
                  </a>
                </div>
                <h2 className="font-display mt-2 text-xl font-medium text-[#f4f4ef]">
                  {tool.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {tool.description}
                </p>

                <dl className="mt-4 space-y-2 border-t border-[#292d22] pt-4 text-xs">
                  <div>
                    <dt className="font-medium text-[#f4f4ef]">Architectural role:</dt>
                    <dd className="text-[#adb2a4]">{tool.role}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[#f4f4ef]">Typical use cases:</dt>
                    <dd className="text-[#adb2a4]">{tool.use}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[#f4f4ef]">Important limitations:</dt>
                    <dd className="text-[#a2a59b]">{tool.limitation}</dd>
                  </div>
                </dl>
              </div>
              <p className="font-mono-tech mt-4 text-[10px] text-[#a2a59b]">
                AUDIENCE: {tool.audience}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
