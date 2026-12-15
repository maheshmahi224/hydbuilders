import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Brand } from './brand';
import { FOOTER_COLUMNS } from '@/lib/navigation';

export function Footer() {
  return (
    <footer className="border-t border-[#292d22] bg-[#080a05] text-[#f4f4ef]">
      <div className="mx-auto max-w-[1400px] px-[6%] pt-16 pb-10">
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-[#292d22] pb-12 lg:flex-row lg:items-end">
          <div>
            <Brand className="mb-6" />
            <h2 className="font-display max-w-2xl text-[clamp(34px,4.2vw,56px)] font-medium leading-[1.08] tracking-[-0.04em]">
              The future is a collective effort.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#545f78]">
              Hyderabad, Telangana, India
            </p>
            <p className="text-sm text-[#a2a59b]">
              Independent. Curious. Building.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href="/community/join" className="btn-primary">
                Become a Builder
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/partners/request-proposal" className="btn-secondary">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 border-b border-[#292d22] pb-14 sm:grid-cols-3 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-mono-tech mb-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#545f78]">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#334155] transition-colors hover:text-[#d8ff00]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-b border-[#292d22] py-8">
          <div
            className="font-display select-none text-[clamp(48px,13.2vw,196px)] font-medium leading-[0.95] tracking-[-0.07em] text-[#f4f4ef]"
            aria-hidden="true"
          >
            HydBuilders<span className="font-light text-[#d8ff00]">↗</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[11px] text-[#a2a59b] sm:flex-row sm:items-center">
          <span className="font-mono-tech uppercase tracking-[0.12em]">
            Built for builders. Made in Hyderabad.
          </span>
          <span className="font-mono-tech uppercase tracking-[0.12em]">
            Local roots. Global ambitions.
          </span>
        </div>
      </div>
    </footer>
  );
}
