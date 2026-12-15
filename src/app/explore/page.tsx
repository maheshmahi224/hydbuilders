import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Explore Our Ecosystem',
  description:
    'Explore the eight core technology categories of HydBuilders: AI, Web3, IoT, Robotics, Open Source, Cloud, Cybersecurity, and Emerging Technologies.',
};

const CORE_EXPLORE = [
  {
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    summary: 'Foundation models, generative AI, autonomous agents, machine learning, and reliable evaluation.',
  },
  {
    slug: 'web3',
    name: 'Web3 & Blockchain',
    summary: 'Cryptographic verification, smart contracts, distributed consensus, and decentralised infrastructure.',
  },
  {
    slug: 'iot',
    name: 'IoT & Embedded Systems',
    summary: 'Sensors, microcontrollers, RTOS firmware, MQTT telemetry, and edge computing.',
  },
  {
    slug: 'robotics',
    name: 'Robotics & Automation',
    summary: 'Kinematics, sensor fusion, ROS 2 middleware, simulation, and autonomous navigation.',
  },
  {
    slug: 'open-source',
    name: 'Open Source & Developer Tools',
    summary: 'Public collaboration, SDKs, licences, reproducible builds, and shared engineering tools.',
  },
  {
    slug: 'cloud',
    name: 'Cloud & Infrastructure',
    summary: 'Containers, Kubernetes, CI/CD, observability, and resilient distributed systems.',
  },
  {
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    summary: 'Zero-trust architecture, threat modelling, privacy engineering, and responsible disclosure.',
  },
  {
    slug: 'emerging-technologies',
    name: 'Emerging Technologies',
    summary: 'Quantum computing, spatial computing, digital twins, and interdisciplinary frontier research.',
  },
];

export default function ExplorePage() {
  return (
    <main className="bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          EXPLORE THE ECOSYSTEM
        </div>
        <h1 className="font-display mt-4 max-w-3xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
          Eight frontiers. One shared engineering culture.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
          Select a discipline below to explore its technical architecture,
          tooling ecosystem, beginner-to-advanced roadmaps, and hands-on project
          ideas.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {CORE_EXPLORE.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/explore/${item.slug}`}
              className="group border border-[#292d22] bg-[#080a05] p-7 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/50"
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
                0{idx + 1} / FRONTIER
              </span>
              <h2 className="font-display mt-2 flex items-center justify-between text-2xl font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                <span>{item.name}</span>
                <ArrowUpRight size={18} />
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#adb2a4]">
                {item.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
