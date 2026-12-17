"use client";

import { StepStack, type Step } from "@/components/ui/step-stack";

const ITEMS = [
  { title: "Join the Network", line: "Connect with Hyderabad's builders, founders, and researchers." },
  { title: "Pick a Domain", line: "Dive into AI, Systems, Web3, Robotics, or Cloud." },
  { title: "Build in Public", line: "Form squads at labs, hackathons, and weekend sprints." },
  { title: "Ship & Demo", line: "Put real prototypes in front of mentors and peers." },
  { title: "Open-Source Impact", line: "Own your code, ship to production, and grow the ecosystem." },
];

const STEPS: Step[] = ITEMS.map((s, i) => ({
  label: `Step ${i + 1} of ${ITEMS.length}: ${s.title}. ${s.line}`,
  content: (
    <div className="h-full w-full border border-[#292d22] bg-[var(--step-bg,#111507)] text-[var(--step-ink,#f4f4ef)] [container-type:size]">
      <div className="flex h-full flex-col px-[8cqw] pt-[11cqw] pb-[8cqw]">
        <span className="font-display text-[30cqw] leading-[0.78] font-light tracking-[-0.07em] text-[var(--step-accent,#d8ff00)]">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="font-display mt-auto text-[9cqw] leading-[1.02] font-medium tracking-[-0.035em]">
          {s.title}
        </span>
        <span className="mt-[2.5cqw] text-[4.6cqw] leading-[1.35] text-[var(--step-mute,#adb2a4)]">
          {s.line}
        </span>
        <span className="mt-[7cqw] flex gap-[1.6cqw]">
          {ITEMS.map((_, j) => (
            <span
              key={j}
              className="h-[1.1cqw] flex-1 rounded-full"
              style={{
                background:
                  j <= i
                    ? "var(--step-accent, #d8ff00)"
                    : "var(--step-track, rgba(244,244,239,0.14))",
              }}
            />
          ))}
        </span>
      </div>
    </div>
  ),
}));

export function HowItWorksStack() {
  return (
    <div className="border-b border-[#292d22] bg-[#080a05] text-[#f4f4ef]">
      <StepStack
        steps={STEPS}
        marquee="How It Works"
        tint="#d8ff00"
        tintInk="#080a05"
        curl={110}
        bounce={0.5}
        className="max-md:!h-[340svh]"
        marqueeClassName="font-display text-[clamp(3.25rem,13vw,4.5rem)] md:text-[clamp(4.5rem,12vw,11rem)] leading-none font-light tracking-[-0.045em] text-[#f4f4ef]/85"
      >
        <div className="absolute inset-0 bg-[#080a05]" />
        <div className="absolute inset-x-[-20%] bottom-0 h-[70svh] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(216,255,0,0.18),rgba(216,255,0,0.04)_50%,transparent_80%)]" />
      </StepStack>
    </div>
  );
}
