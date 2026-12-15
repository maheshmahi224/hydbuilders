'use client';

import { useEffect, useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Clock, Search, X } from 'lucide-react';
import { getSearchIndex, type SearchItem } from '@/lib/search-index';

const SUGGESTED_QUERIES = [
  'Artificial Intelligence',
  'RAG',
  'Smart Contract',
  'MQTT',
  'ROS 2',
  'Partnerships',
  'Hackathons',
];

const RECENT_KEY = 'hydbuilders_recent_searches';

function HighlightMatch({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const safe = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${safe})`, 'ig'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark
            key={i}
            className="bg-[#111507] px-0.5 font-medium text-[#d8ff00]"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [recent, setRecent] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]') as string[];
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const index = useMemo(() => getSearchIndex(), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const scored: { item: SearchItem; score: number }[] = [];
    for (const item of index) {
      const titleLower = item.title.toLowerCase();
      const descLower = item.description.toLowerCase();
      const kwLower = (item.keywords || '').toLowerCase();
      let score = 0;
      if (titleLower === q) score += 100;
      else if (titleLower.startsWith(q)) score += 60;
      else if (titleLower.includes(q)) score += 35;
      if (descLower.includes(q)) score += 15;
      if (kwLower.includes(q)) score += 8;
      if (score > 0) scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 24).map((s) => s.item);
  }, [index, query]);

  const grouped = useMemo(() => {
    const map = new Map<SearchItem['category'], SearchItem[]>();
    for (const item of results) {
      const arr = map.get(item.category) ?? [];
      arr.push(item);
      map.set(item.category, arr);
    }
    return Array.from(map.entries());
  }, [results]);

  function saveRecent(term: string) {
    const cleaned = term.trim();
    if (!cleaned || typeof window === 'undefined') return;
    const next = [cleaned, ...recent.filter((r) => r !== cleaned)].slice(0, 5);
    setRecent(next);
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }

  function navigateTo(item: SearchItem) {
    if (query.trim()) saveRecent(query);
    onOpenChange(false);
    router.push(item.href);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) navigateTo(target);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" />
        <Dialog.Content
          className="fixed left-1/2 top-[8vh] z-50 w-[94vw] max-w-2xl -translate-x-1/2 border border-[#292d22] bg-black shadow-2xl"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">
            Search HydBuilders knowledge hub
          </Dialog.Title>
          <div className="flex items-center gap-3 border-b border-[#292d22] px-4 py-3.5">
            <Search size={18} className="shrink-0 text-[#d8ff00]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search technologies, 100+ glossary terms, 24+ articles, events, partnerships..."
              className="w-full bg-transparent text-sm text-[#f4f4ef] placeholder-[#a2a59b] focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs text-[#a2a59b] hover:text-[#f4f4ef]"
              >
                Clear
              </button>
            )}
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close search"
                className="border border-[#292d22] p-1.5 text-[#a2a59b] hover:border-[#081638] hover:text-[#f4f4ef]"
              >
                <X size={15} />
              </button>
            </Dialog.Close>
          </div>

          <div className="max-h-[64vh] overflow-y-auto p-4">
            {!query.trim() ? (
              <div className="space-y-6">
                {recent.length > 0 && (
                  <div>
                    <p className="font-mono-tech mb-2.5 text-[10px] uppercase tracking-[0.14em] text-[#a2a59b]">
                      Recent Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setQuery(term)}
                          className="inline-flex items-center gap-1.5 border border-[#292d22] bg-[#080a05] px-3 py-1.5 text-xs text-[#f4f4ef] hover:border-[#d8ff00] hover:text-[#d8ff00]"
                        >
                          <Clock size={12} />
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="font-mono-tech mb-2.5 text-[10px] uppercase tracking-[0.14em] text-[#a2a59b]">
                    Suggested Topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUERIES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuery(s)}
                        className="border border-[#292d22] px-3 py-1.5 text-xs text-[#334155] transition-colors hover:border-[#d8ff00] hover:bg-[#111507] hover:text-[#d8ff00]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-display text-lg font-medium text-[#f4f4ef]">
                  No matching entries for &ldquo;{query}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-[#a2a59b]">
                  Try searching for a technology vertical, a glossary term (e.g. MQTT, RAG, ZKP), or a programme page.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {grouped.map(([category, items]) => (
                  <div key={category}>
                    <p className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.14em] text-[#545f78]">
                      {category} ({items.length})
                    </p>
                    <div className="divide-y divide-[#e7e9f0] border border-[#292d22]">
                      {items.map((item) => {
                        const globalIdx = results.indexOf(item);
                        const isActive = globalIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigateTo(item)}
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            className={`flex w-full items-start justify-between gap-4 px-3.5 py-3 text-left transition-colors ${
                              isActive ? 'bg-[#111507]' : 'bg-black hover:bg-[#080a05]'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-medium text-[#f4f4ef]">
                                <HighlightMatch text={item.title} query={query} />
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-[#a2a59b]">
                                <HighlightMatch text={item.description} query={query} />
                              </p>
                            </div>
                            <ArrowUpRight
                              size={15}
                              className={`mt-0.5 shrink-0 ${
                                isActive ? 'text-[#d8ff00]' : 'text-[#94a3b8]'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#292d22] bg-[#080a05] px-4 py-2.5 text-[11px] text-[#a2a59b]">
            <span className="font-mono-tech">↑↓ Navigate · Enter Open · Esc Close</span>
            <span className="font-mono-tech">{index.length} indexed entries</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
