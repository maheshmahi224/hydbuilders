'use client';

import { useMemo, useState } from 'react';
import {
  Award,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  PackageCheck,
  Search,
  Users,
  X,
} from 'lucide-react';
import type { ProblemStatement } from '@/lib/problem-statements';

const PAGE_SIZE = 24;

const PACK_STYLE: Record<string, string> = {
  Starter: 'border-[#d8ff00]/45 bg-[#d8ff00]/10 text-[#d8ff00]',
  Intermediate: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
  'Moderate-Hard': 'border-amber-400/45 bg-amber-400/10 text-amber-300',
};

export function ProblemStatementsDirectory({
  items,
}: {
  items: ProblemStatement[];
}) {
  const [query, setQuery] = useState('');
  const [pack, setPack] = useState<string>('All');
  const [chain, setChain] = useState<string>('All');
  const [targetUser, setTargetUser] = useState<string>('All');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const packs = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.pack)))],
    [items],
  );

  const chains = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.chain))).sort()],
    [items],
  );

  const targetUsers = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.targetUsers))).sort()],
    [items],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (pack !== 'All' && item.pack !== pack) return false;
      if (chain !== 'All' && item.chain !== chain) return false;
      if (targetUser !== 'All' && item.targetUsers !== targetUser) return false;
      if (!q) return true;
      return (
        String(item.id).includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.problemStatement.toLowerCase().includes(q) ||
        item.chain.toLowerCase().includes(q) ||
        item.targetUsers.toLowerCase().includes(q) ||
        item.rpcFeatures.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [items, query, pack, chain, targetUser]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleItems = useMemo(() => {
    if (showAll) return filtered;
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage, showAll]);

  const resetFilters = () => {
    setQuery('');
    setPack('All');
    setChain('All');
    setTargetUser('All');
    setPage(1);
  };

  const hasActiveFilters =
    query.trim() !== '' || pack !== 'All' || chain !== 'All' || targetUser !== 'All';

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="border border-[#292d22] bg-[#080a05] p-4 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#adb2a4]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search #ID, title, chain, RPC feature, or use case..."
              aria-label="Search problem statements"
              className="w-full border border-[#292d22] bg-black py-2.5 pr-9 pl-10 text-sm text-[#f4f4ef] placeholder:text-[#6e7663] focus:border-[#d8ff00] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#adb2a4] hover:text-[#d8ff00]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="lg:col-span-3">
            <select
              value={chain}
              onChange={(e) => {
                setChain(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by chain"
              className="w-full border border-[#292d22] bg-black px-3 py-2.5 text-sm text-[#f4f4ef] focus:border-[#d8ff00] focus:outline-none"
            >
              {chains.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Chains (12)' : c}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <select
              value={targetUser}
              onChange={(e) => {
                setTargetUser(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by target users"
              className="w-full border border-[#292d22] bg-black px-3 py-2.5 text-sm text-[#f4f4ef] focus:border-[#d8ff00] focus:outline-none"
            >
              {targetUsers.map((u) => (
                <option key={u} value={u}>
                  {u === 'All' ? 'All Target Users' : u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#292d22] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {packs.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPack(p);
                  setPage(1);
                }}
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  pack === p
                    ? 'border-[#d8ff00] bg-[#d8ff00] text-[#080a05] font-semibold'
                    : 'border-[#292d22] bg-black text-[#adb2a4] hover:border-[#d8ff00]/60 hover:text-[#f4f4ef]'
                }`}
              >
                {p}
              </button>
            ))}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 inline-flex items-center gap-1 text-xs text-[#d8ff00] hover:underline"
              >
                <X size={12} />
                Reset
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#adb2a4]">
              Showing {visibleItems.length} of {filtered.length} matching ({items.length} total)
            </span>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="border border-[#292d22] bg-black px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#d8ff00] transition-colors hover:border-[#d8ff00]"
            >
              {showAll ? 'Paginate (24/page)' : `Show All (${filtered.length})`}
            </button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {visibleItems.length === 0 ? (
        <div className="border border-[#292d22] bg-[#080a05] p-12 text-center">
          <p className="font-display text-xl text-[#f4f4ef]">
            No problem statements match your current filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-primary mt-5"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              id={`problem-${item.id}`}
              className="flex flex-col justify-between border border-[#292d22] bg-[#080a05] p-6 transition-colors hover:border-[#d8ff00]/60 sm:p-7"
            >
              <div>
                {/* Card Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292d22] pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech border border-[#292d22] bg-black px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-[#f4f4ef]">
                      #{String(item.id).padStart(3, '0')}
                    </span>
                    <span
                      className={`font-mono-tech border px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] ${
                        PACK_STYLE[item.pack] ??
                        'border-[#292d22] bg-black text-[#adb2a4]'
                      }`}
                    >
                      {item.pack}
                    </span>
                  </div>

                  <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[#292d22] bg-[#111507] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#f4f4ef]">
                    <Boxes size={12} className="text-[#d8ff00]" />
                    {item.chain}
                  </span>
                </div>

                {/* Title & Problem Statement */}
                <h2 className="font-display mt-5 text-xl font-medium leading-snug tracking-[-0.02em] text-[#f4f4ef] sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#adb2a4]">
                  {item.problemStatement}
                </p>
              </div>

              {/* Full Metadata Breakdown */}
              <div className="mt-6 space-y-3 border-t border-[#292d22] pt-5 text-xs">
                <div className="flex items-start gap-2.5">
                  <Users size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                      Target Users:{' '}
                    </span>
                    <span className="text-[#f4f4ef] capitalize">{item.targetUsers}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Cpu size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                  <div className="space-y-1.5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                      RPC Features
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.rpcFeatures.map((feat) => (
                        <span
                          key={feat}
                          className="border border-[#292d22] bg-black px-2 py-0.5 font-mono text-[11px] text-[#f4f4ef]"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <PackageCheck size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                      Deliverables:{' '}
                    </span>
                    <span className="text-[#adb2a4]">{item.deliverable}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Award size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                      Judging Criteria:{' '}
                    </span>
                    <span className="text-[#adb2a4]">{item.judgingCriteria}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!showAll && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#292d22] bg-[#080a05] px-5 py-4">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#adb2a4]">
            <Layers size={14} className="text-[#d8ff00]" />
            Page {safePage} of {totalPages}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 border border-[#292d22] bg-black px-3.5 py-2 text-xs text-[#f4f4ef] transition-colors hover:border-[#d8ff00] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={14} />
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 border border-[#292d22] bg-black px-3.5 py-2 text-xs text-[#f4f4ef] transition-colors hover:border-[#d8ff00] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
