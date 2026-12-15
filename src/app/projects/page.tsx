'use client';

import Link from 'next/link';
import { ArrowUpRight, Layers } from 'lucide-react';
import { useLocalSubmissions } from '@/lib/use-local-submissions';

type LocalProject = {
  referenceId: string;
  name: string;
  summary: string;
  tech_stack: string[];
  development_status: string;
  github_url?: string;
  demo_url?: string;
  collaboration_needs?: string;
  submitter_name: string;
};

export default function ProjectsPage() {
  const localProjects = useLocalSubmissions<LocalProject>('projects');

  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            PROJECTS &amp; INNOVATION
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            Ideas are only the beginning.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            A space for unfinished experiments, ambitious prototypes,
            open-source contributions and ideas that deserve collaborators.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects/submit" className="btn-primary">
              Submit a Project
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/innovation" className="btn-secondary">
              Explore HydBuilders Labs
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          {localProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {localProjects.map((p) => (
                <article
                  key={p.referenceId}
                  className="border border-[#292d22] bg-black p-6"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-mono-tech uppercase text-[#d8ff00]">
                      {p.development_status}
                    </span>
                    <span className="font-mono-tech text-[#a2a59b]">
                      LOCAL SUBMISSION
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-xl font-medium text-[#f4f4ef]">
                    {p.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#adb2a4]">{p.summary}</p>
                  {p.tech_stack && p.tech_stack.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech_stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#292d22] bg-[#080a05] px-2 py-0.5 text-[11px] text-[#334155]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="font-mono-tech mt-4 text-[10px] text-[#a2a59b]">
                    CONTRIBUTOR: {p.submitter_name}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="blueprint-grid border border-[#292d22] bg-[#080a05] p-10 text-center sm:p-14">
              <Layers size={28} className="mx-auto text-[#d8ff00]" />
              <h2 className="font-display mt-4 text-2xl font-medium text-[#f4f4ef]">
                No published community projects yet.
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#adb2a4]">
                We do not populate the showcase with fabricated community
                achievements. Submit your prototype, experiment, or open-source
                repository to be among the first projects featured.
              </p>
              <Link href="/projects/submit" className="btn-primary mt-6">
                Submit Your Project
                <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
