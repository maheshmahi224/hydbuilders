'use client';

import { useState } from 'react';
import Link from 'next/link';

const NODES = [
  {
    id: 'ai',
    code: '01 / AI & AGENTS',
    x: 68,
    y: 205,
    href: '/technologies/artificial-intelligence',
    note: 'Foundation models, evaluation & agentic workflows',
  },
  {
    id: 'web3',
    code: '02 / WEB3',
    x: 428,
    y: 168,
    href: '/technologies/web3',
    note: 'Cryptographic verification & decentralised state',
  },
  {
    id: 'iot',
    code: '03 / IoT & EDGE',
    x: 404,
    y: 342,
    href: '/technologies/internet-of-things',
    note: 'Sensors, firmware, MQTT & real-world telemetry',
  },
  {
    id: 'robotics',
    code: '04 / ROBOTICS',
    x: 92,
    y: 342,
    href: '/technologies/robotics',
    note: 'Perception, ROS 2, kinematics & control',
  },
];

export function HeroBlueprint() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState<string>('ai');

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setOffset({ x: nx, y: ny });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const current = NODES.find((n) => n.id === activeNode) ?? NODES[0];

  return (
    <div
      className="relative border border-[#292d22] bg-black p-4 sm:p-6"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive architectural blueprint inspired by Charminar"
    >
      <div className="mb-2 flex items-center justify-between text-[10px] text-[#545f78]">
        <span className="font-mono-tech tracking-[0.12em]">
          BLUEPRINT // CHARMINAR WIREFRAME
        </span>
        <span className="font-mono-tech tracking-[0.1em]">
          17.3616° N / 78.4747° E
        </span>
      </div>

      <div className="relative overflow-hidden border border-[#292d22] bg-[#fcfcfe]">
        <svg
          viewBox="0 0 500 420"
          className="h-auto w-full transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${offset.x * 0.6}px, ${offset.y * 0.6}px, 0)`,
          }}
          role="img"
          aria-label="Charminar architectural wireframe with orbital paths and connected technology nodes"
        >
          <defs>
            <pattern
              id="hero-blueprint-grid"
              width="25"
              height="25"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 25 0 L 0 0 0 25"
                fill="none"
                stroke="#e7e9f0"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>

          <rect width="500" height="420" fill="url(#hero-blueprint-grid)" />

          {/* Orbital paths inspired by HydBuilders logo */}
          <g fill="none" stroke="#d8ff00" strokeWidth="1.1">
            <ellipse
              cx="250"
              cy="238"
              rx="212"
              ry="74"
              transform="rotate(-22 250 238)"
              strokeDasharray="4 6"
              opacity="0.75"
            />
            <ellipse
              cx="250"
              cy="238"
              rx="208"
              ry="64"
              transform="rotate(22 250 238)"
              opacity="0.3"
            />
          </g>

          {/* Connection lines to Charminar centre */}
          <g stroke="#081638" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.35">
            {NODES.map((node) => (
              <line key={node.id} x1="250" y1="238" x2={node.x} y2={node.y} />
            ))}
          </g>

          {/* Charminar Architectural Wireframe */}
          <g
            fill="none"
            stroke="#081638"
            strokeWidth="1.25"
            style={{
              transform: `translate3d(${offset.x * -0.35}px, ${offset.y * -0.35}px, 0)`,
            }}
          >
            {/* Left & Right Minarets */}
            <path d="M134 335V142h34v193M332 335V142h34v193" />
            <path d="M132 142l19-36 19 36M330 142l19-36 19 36" />
            <path d="M142 106V78l9-17 9 17v28M340 106V78l9-17 9 17v28" />
            {/* Balconies */}
            <path d="M130 160h42M328 160h42M130 202h42M328 202h42M130 296h42M328 296h42" />
            {/* Central Structure & Arch */}
            <path d="M168 184h164v151H168" />
            <path d="M168 208h164M168 272h164" />
            <path d="M214 335v-62q36-68 72 0v62" stroke="#d8ff00" strokeWidth="1.4" />
            {/* Upper parapet arches */}
            <path d="M180 208v-16m18 16v-16m18 16v-16m18 16v-16m18 16v-16m18 16v-16m18 16v-16m18 16v-16" />
            {/* Plinth */}
            <path d="M118 335h264M124 341h252" />
            {/* Subtle coding symbol inside central arch */}
            <path d="M241 288l-9 9 9 9M259 288l9 9-9 9M253 285l-6 24" stroke="#d8ff00" strokeWidth="1.5" />
          </g>

          {/* Interactive Technology Nodes */}
          {NODES.map((node) => {
            const isActive = activeNode === node.id;
            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onMouseEnter={() => setActiveNode(node.id)}
                onClick={() => setActiveNode(node.id)}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 13 : 9}
                  fill={isActive ? '#f5f2ff' : '#ffffff'}
                  stroke={isActive ? '#d8ff00' : '#081638'}
                  strokeWidth={isActive ? 2 : 1.2}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={3.5}
                  fill={isActive ? '#d8ff00' : '#d8ff00'}
                />
                <text
                  x={node.x < 250 ? node.x - 10 : node.x + 16}
                  y={node.y - 14}
                  textAnchor={node.x < 250 ? 'start' : 'end'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fontWeight={isActive ? '600' : '400'}
                  fill={isActive ? '#d8ff00' : '#081638'}
                >
                  {node.code}
                </text>
              </g>
            );
          })}

          <text
            x="250"
            y="386"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            letterSpacing="1.6"
            fill="#545f78"
          >
            LOCAL ROOTS. GLOBAL AMBITIONS.
          </text>
        </svg>
      </div>

      {/* Active Node Inspection Strip */}
      <div className="mt-3 flex flex-col justify-between gap-2 border-t border-[#292d22] pt-3 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
            {current.code}
          </span>
          <p className="text-xs text-[#adb2a4]">{current.note}</p>
        </div>
        <Link
          href={current.href}
          className="font-mono-tech shrink-0 text-[11px] uppercase tracking-[0.1em] text-[#f4f4ef] underline decoration-[#d8ff00] underline-offset-4 hover:text-[#d8ff00]"
        >
          Inspect Track →
        </Link>
      </div>
    </div>
  );
}
