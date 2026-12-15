'use client';

import { useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';

export function InteractivePipelineDiagram({
  title,
  nodes,
}: {
  title: string;
  nodes: string[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="my-8 border border-[#292d22] bg-[#080a05] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#545f78]">
          INTERACTIVE ARCHITECTURE // {title}
        </span>
        <span className="font-mono-tech text-[10px] text-[#d8ff00]">
          STAGE {String(activeIdx + 1).padStart(2, '0')} OF{' '}
          {String(nodes.length).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {nodes.map((node, i) => {
          const active = i === activeIdx;
          return (
            <div key={node} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#d8ff00] bg-black text-white'
                    : 'border-[#292d22] bg-black text-[#f4f4ef] hover:border-[#d8ff00] hover:text-[#d8ff00]'
                }`}
              >
                <span className="font-mono-tech mr-1.5 text-[10px] opacity-70">
                  0{i + 1}
                </span>
                {node}
              </button>
              {i < nodes.length - 1 && (
                <ArrowRight size={14} className="shrink-0 text-[#94a3b8]" />
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-4 border-t border-[#292d22] pt-3 text-xs leading-relaxed text-[#adb2a4]">
        Selected stage: <strong className="text-[#f4f4ef]">{nodes[activeIdx]}</strong> — Each
        stage in this pipeline enforces explicit boundaries, validation, and observability
        before passing state downstream.
      </p>
    </div>
  );
}

async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const data = new TextEncoder().encode(input);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 16);
  }
  let acc = 0;
  for (let i = 0; i < input.length; i++) {
    acc = (acc * 31 + input.charCodeAt(i)) >>> 0;
  }
  return acc.toString(16).padStart(8, '0');
}

export function BlockchainHashSimulator() {
  const [blocks, setBlocks] = useState([
    { id: 1, data: 'Genesis: HydBuilders Credential Root' },
    { id: 2, data: 'Workshop #01 Completion Hash' },
    { id: 3, data: 'Open-Source Grant Milestone #1' },
  ]);
  const [tamperedIndex, setTamperedIndex] = useState<number | null>(null);
  const [hashes, setHashes] = useState<string[]>([
    'a4f9c210e8b31d02',
    '7c2e1904b8a1f34d',
    '3e91b042c7d8a615',
  ]);

  async function recompute(nextBlocks: typeof blocks, changedIdx: number | null) {
    let prev = '0000000000000000';
    const nextHashes: string[] = [];
    for (let i = 0; i < nextBlocks.length; i++) {
      const h = await sha256Hex(`${nextBlocks[i].id}|${prev}|${nextBlocks[i].data}`);
      nextHashes.push(h);
      prev = h;
    }
    setHashes(nextHashes);
    setTamperedIndex(changedIdx);
  }

  function updateBlock(index: number, value: string) {
    const next = blocks.map((b, i) => (i === index ? { ...b, data: value } : b));
    setBlocks(next);
    void recompute(next, index);
  }

  function resetChain() {
    const initial = [
      { id: 1, data: 'Genesis: HydBuilders Credential Root' },
      { id: 2, data: 'Workshop #01 Completion Hash' },
      { id: 3, data: 'Open-Source Grant Milestone #1' },
    ];
    setBlocks(initial);
    void recompute(initial, null);
  }

  return (
    <div className="my-8 border border-[#292d22] bg-[#080a05] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
            INTERACTIVE SIMULATION // HASH CHAIN VERIFICATION
          </span>
          <p className="mt-1 text-xs text-[#adb2a4]">
            Edit any block&apos;s payload below to observe how cryptographic linking invalidates every downstream block hash.
          </p>
        </div>
        <button
          type="button"
          onClick={resetChain}
          className="inline-flex items-center gap-1.5 border border-[#292d22] bg-black px-3 py-1.5 text-xs text-[#f4f4ef] hover:border-[#d8ff00]"
        >
          <RefreshCw size={12} />
          Reset Chain
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {blocks.map((block, idx) => {
          const isAffected = tamperedIndex !== null && idx >= tamperedIndex;
          return (
            <div
              key={block.id}
              className={`border p-4 ${
                isAffected
                  ? 'border-[#d8ff00] bg-[#111507]'
                  : 'border-[#292d22] bg-black'
              }`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-mono-tech font-medium text-[#f4f4ef]">
                  BLOCK #{block.id}
                </span>
                <span
                  className={`font-mono-tech uppercase ${
                    isAffected ? 'text-[#d8ff00]' : 'text-emerald-700'
                  }`}
                >
                  {isAffected ? 'HASH CHANGED' : 'VERIFIED'}
                </span>
              </div>

              <label className="mt-3 block text-[11px] text-[#a2a59b]">
                Block Data
                <input
                  type="text"
                  value={block.data}
                  onChange={(e) => updateBlock(idx, e.target.value)}
                  className="mt-1 w-full border border-[#414936] bg-black px-2.5 py-1.5 text-xs text-[#f4f4ef]"
                />
              </label>

              <div className="mt-3 space-y-1 border-t border-[#292d22] pt-2.5 text-[10px]">
                <div className="font-mono-tech text-[#a2a59b]">
                  PREV: {idx === 0 ? '0000000000000000' : hashes[idx - 1]}
                </div>
                <div className="font-mono-tech font-medium text-[#d8ff00]">
                  HASH: {hashes[idx]}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
