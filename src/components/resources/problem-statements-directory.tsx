'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Cpu,
  GitBranch,
  Layers,
  PackageCheck,
  Search,
  Sparkles,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import type { ProblemDomain, ProblemStatement } from '@/lib/problem-statements';

const PAGE_SIZE = 24;

const PACK_STYLE: Record<string, string> = {
  Starter: 'border-[#d8ff00]/45 bg-[#d8ff00]/10 text-[#d8ff00]',
  Intermediate: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
  'Moderate-Hard': 'border-amber-400/45 bg-amber-400/10 text-amber-300',
};

const DOMAIN_STYLE: Record<ProblemDomain, string> = {
  'Multi-Domain': 'border-[#d8ff00]/35 bg-[#111507] text-[#d8ff00]',
  AI: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
  Web3: 'border-violet-400/40 bg-violet-400/10 text-violet-300',
};

export function ProblemStatementsDirectory({
  items,
}: {
  items: ProblemStatement[];
}) {
  const [domain, setDomain] = useState<'All' | ProblemDomain>('All');
  const [track, setTrack] = useState<string>('All');
  const [pack, setPack] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const multiCount = useMemo(
    () => items.filter((i) => i.domain === 'Multi-Domain').length,
    [items],
  );
  const aiCount = useMemo(
    () => items.filter((i) => i.domain === 'AI').length,
    [items],
  );
  const web3Count = useMemo(
    () => items.filter((i) => i.domain === 'Web3').length,
    [items],
  );

  const tracks = useMemo(() => {
    const scoped = domain === 'All' ? items : items.filter((i) => i.domain === domain);
    return ['All', ...Array.from(new Set(scoped.map((i) => i.track))).sort()];
  }, [items, domain]);

  const packs = useMemo(() => ['All', 'Starter', 'Intermediate', 'Moderate-Hard'], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (domain !== 'All' && item.domain !== domain) return false;
      if (track !== 'All' && item.track !== track) return false;
      if (pack !== 'All' && item.pack !== pack) return false;
      if (!q) return true;
      return (
        String(item.id).includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.problemStatement.toLowerCase().includes(q) ||
        item.track.toLowerCase().includes(q) ||
        (item.targetUsers?.toLowerCase().includes(q) ?? false) ||
        (item.useCase?.toLowerCase().includes(q) ?? false) ||
        (item.stack?.some((s) => s.toLowerCase().includes(q)) ?? false) ||
        (item.rpcFeatures?.some((f) => f.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [items, domain, track, pack, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const handleDomainChange = (next: 'All' | ProblemDomain) => {
    setDomain(next);
    setTrack('All');
    setPage(1);
  };

  const resetFilters = () => {
    setDomain('All');
    setTrack('All');
    setPack('All');
    setQuery('');
    setPage(1);
  };

  const hasActiveFilters =
    domain !== 'All' || track !== 'All' || pack !== 'All' || query.trim() !== '';

  return (
    <div className="space-y-8">
      {/* Domain Selector */}
      <div className="border border-[#292d22] bg-[#080a05] p-4 sm:p-6">
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
          Choose Domain Collection
        </div>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {[
            { id: 'All' as const, label: `All Domains (${items.length.toLocaleString()})` },
            {
              id: 'Multi-Domain' as const,
              label: `25 Domains 10K (${multiCount.toLocaleString()})`,
            },
            { id: 'AI' as const, label: `AI & Applied (${aiCount.toLocaleString()})` },
            { id: 'Web3' as const, label: `Web3 & RPC (${web3Count.toLocaleString()})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleDomainChange(tab.id)}
              className={`border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                domain === tab.id
                  ? 'border-[#d8ff00] bg-[#d8ff00] font-semibold text-[#080a05]'
                  : 'border-[#292d22] bg-black text-[#f4f4ef] hover:border-[#d8ff00]/60 hover:text-[#d8ff00]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search + Track/Chain */}
        <div className="mt-5 grid gap-4 border-t border-[#292d22] pt-5 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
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
              placeholder="Search #ID, title, domain, chain, stack, or use case..."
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

          <div className="lg:col-span-6">
            <select
              value={track}
              onChange={(e) => {
                setTrack(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by domain, track, or chain"
              className="w-full border border-[#292d22] bg-black px-3 py-2.5 text-sm text-[#f4f4ef] focus:border-[#d8ff00] focus:outline-none"
            >
              {tracks.map((t) => (
                <option key={t} value={t}>
                  {t === 'All'
                    ? `All Domains, Tracks & Chains (${tracks.length - 1})`
                    : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Difficulty Pills + Counts */}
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
                    ? 'border-[#d8ff00] bg-[#d8ff00] font-semibold text-[#080a05]'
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

          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#adb2a4]">
            Showing {visibleItems.length} of {filtered.length.toLocaleString()} matching (
            {items.length.toLocaleString()} total)
          </span>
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
              key={`${item.domain}-${item.id}`}
              className="flex flex-col justify-between border border-[#292d22] bg-[#080a05] p-6 transition-colors hover:border-[#d8ff00]/60 sm:p-7"
            >
              <div>
                {/* Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292d22] pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech border border-[#292d22] bg-black px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-[#f4f4ef]">
                      #{String(item.id).padStart(item.domain === 'Web3' ? 3 : 4, '0')}
                    </span>
                    <span
                      className={`font-mono-tech border px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] ${DOMAIN_STYLE[item.domain]}`}
                    >
                      {item.domain}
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
                    {item.domain === 'Web3' ? (
                      <Boxes size={12} className="text-[#d8ff00]" />
                    ) : (
                      <Sparkles size={12} className="text-[#d8ff00]" />
                    )}
                    {item.track}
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
                {item.useCase && (
                  <div className="flex items-start gap-2.5">
                    <Workflow size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                        Use Case:{' '}
                      </span>
                      <span className="text-[#adb2a4]">{item.useCase}</span>
                    </div>
                  </div>
                )}

                {item.stack && item.stack.length > 0 && (
                  <div className="flex items-start gap-2.5">
                    <Cpu size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                    <div className="space-y-1.5">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                        Recommended Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#292d22] bg-black px-2 py-0.5 font-mono text-[11px] text-[#f4f4ef]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {item.targetUsers && (
                  <div className="flex items-start gap-2.5">
                    <Users size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                        Target Users:{' '}
                      </span>
                      <span className="text-[#f4f4ef] capitalize">{item.targetUsers}</span>
                    </div>
                  </div>
                )}

                {item.rpcFeatures && item.rpcFeatures.length > 0 && (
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
                )}

                {item.deliverable && (
                  <div className="flex items-start gap-2.5">
                    <PackageCheck size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                        Deliverables:{' '}
                      </span>
                      <span className="text-[#adb2a4]">{item.deliverable}</span>
                    </div>
                  </div>
                )}

                {item.judgingCriteria && (
                  <div className="flex items-start gap-2.5">
                    <Award size={14} className="mt-0.5 shrink-0 text-[#d8ff00]" />
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7a826f]">
                        Judging Criteria:{' '}
                      </span>
                      <span className="text-[#adb2a4]">{item.judgingCriteria}</span>
                    </div>
                  </div>
                )}

                {(item.githubUrl || item.searchSimilarUrl) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#292d22] bg-black px-3 py-1.5 font-mono text-[11px] text-[#d8ff00] transition-colors hover:border-[#d8ff00]"
                      >
                        <GitBranch size={12} />
                        Reference Repo
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                    {item.searchSimilarUrl && (
                      <a
                        href={item.searchSimilarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#292d22] bg-black px-3 py-1.5 font-mono text-[11px] text-[#f4f4ef] transition-colors hover:border-[#d8ff00] hover:text-[#d8ff00]"
                      >
                        <Search size={12} />
                        Search Similar
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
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
