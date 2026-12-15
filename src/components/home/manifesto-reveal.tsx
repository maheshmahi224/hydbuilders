'use client';

import { motion } from 'motion/react';

const STATEMENTS = [
  'Curiosity over credentials.',
  'Creation over consumption.',
  'Collaboration over competition.',
  'Experimentation over assumptions.',
  'Impact over impressions.',
  'Progress over perfection.',
];

export function ManifestoReveal() {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <div className="eyebrow justify-center">
        <span className="dot" />
        THE BUILDER&apos;S MINDSET
      </div>

      <div className="mt-10 space-y-5">
        {STATEMENTS.map((line, idx) => (
          <motion.h2
            key={line}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className={`font-display text-[clamp(26px,3.8vw,52px)] font-medium leading-[1.12] tracking-[-0.035em] ${
              idx % 2 === 0 ? 'text-[#f4f4ef]' : 'text-[#a2a59b]'
            }`}
          >
            {line}
          </motion.h2>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mt-12 border-t border-[#292d22] pt-8"
      >
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#adb2a4]">
          We believe the future belongs to those willing to question, experiment,
          fail, learn and build again.
        </p>
        <p className="font-display mt-4 text-xl font-medium text-[#d8ff00]">
          We are HydBuilders.
        </p>
      </motion.div>
    </div>
  );
}
