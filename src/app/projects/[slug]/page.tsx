import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function generateStaticParams() {
  return [{ slug: 'showcase-template' }];
}

export default function ProjectDetailTemplatePage() {
  return (
    <main className="bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          PROJECT SPECIFICATION TEMPLATE
        </div>
        <h1 className="font-display mt-4 text-4xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
          Community Project Blueprint
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#adb2a4]">
          Every published HydBuilders project documents its problem statement,
          technical background, proposed architecture, stack, development status,
          open repositories, and collaboration needs.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects/submit" className="btn-primary">
            Submit a Project
            <ArrowUpRight size={15} />
          </Link>
          <Link href="/projects" className="btn-secondary">
            Back to Showcase
          </Link>
        </div>
      </div>
    </main>
  );
}
