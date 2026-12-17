'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { Brand } from './brand';
import { TOP_NAV_SECTIONS, type TopNavSection } from '@/lib/navigation';
import { SearchDialog } from './search-dialog';

const Bridge = () => (
  <div className="absolute -top-[20px] left-0 right-0 h-[20px]" aria-hidden="true" />
);

function Nub({ selectedId }: { selectedId: string | null }) {
  const [left, setLeft] = useState(0);

  useEffect(() => {
    if (!selectedId) return;
    const raf = requestAnimationFrame(() => {
      const hoveredTab = document.getElementById(`shift-tab-${selectedId}`);
      const overlayContent = document.getElementById('overlay-content');
      if (!hoveredTab || !overlayContent) return;

      const tabRect = hoveredTab.getBoundingClientRect();
      const { left: contentLeft } = overlayContent.getBoundingClientRect();
      const tabCenter = tabRect.left + tabRect.width / 2 - contentLeft;
      setLeft(tabCenter);
    });
    return () => cancelAnimationFrame(raf);
  }, [selectedId]);

  return (
    <motion.span
      aria-hidden="true"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 50% 50%, 0% 100%)',
      }}
      animate={{ left }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-tl border border-neutral-800 bg-black"
    />
  );
}

function ShiftingSectionContent({
  section,
  onNavigate,
}: {
  section: TopNavSection;
  onNavigate: () => void;
}) {
  return (
    <div className="space-y-4">
      <div
        className={`grid gap-6 ${
          section.columns.length === 3
            ? 'grid-cols-3'
            : section.featured
              ? 'grid-cols-3'
              : 'grid-cols-2'
        }`}
      >
        {section.columns.map((col) => (
          <div key={col.heading}>
            <p className="font-mono-tech mb-2.5 border-b border-neutral-800 pb-1.5 text-[10px] uppercase tracking-[0.14em] text-[#d4ff00]">
              {col.heading}
            </p>
            <ul className="space-y-1">
              {col.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="group block rounded px-2 py-1.5 transition-colors hover:bg-neutral-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-neutral-100 group-hover:text-[#d4ff00]">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="font-mono-tech border border-[#d4ff00]/40 bg-[#d4ff00]/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#d4ff00]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-neutral-400">
                      {item.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {section.featured && (
          <div className="flex flex-col justify-between rounded border border-neutral-800 bg-neutral-950 p-4">
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d4ff00]">
                {section.featured.eyebrow}
              </span>
              <h3 className="font-display mt-2 text-base font-medium leading-snug text-white">
                {section.featured.title}
              </h3>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-neutral-400">
                {section.featured.description}
              </p>
            </div>
            <Link
              href={section.featured.href}
              onClick={onNavigate}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#d4ff00] hover:text-white"
            >
              {section.featured.cta}
              <ArrowUpRight size={13} />
            </Link>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-neutral-800 pt-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-neutral-500">
          HYDBUILDERS // {section.label.toUpperCase()}
        </span>
        <Link
          href={section.href}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#d4ff00] hover:text-white"
        >
          <span>Explore {section.label}</span>
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [dir, setDir] = useState<'l' | 'r' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
        setDir(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function handleSetSelected(val: number | null) {
    if (typeof selectedIndex === 'number' && typeof val === 'number') {
      setDir(selectedIndex > val ? 'r' : 'l');
    } else if (val === null) {
      setDir(null);
    }
    setSelectedIndex(val);
  }

  const activeSection =
    selectedIndex !== null ? TOP_NAV_SECTIONS[selectedIndex] ?? null : null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`site-header sticky top-0 z-40 bg-black text-white transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_12px_32px_rgba(0,0,0,0.45)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between gap-4 px-[5%] lg:h-[96px]">
          <Brand />

          {/* Pitch Black ShiftingDropDown Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => handleSetSelected(null)}
            className="relative hidden h-fit items-center gap-1 xl:flex"
          >
            {TOP_NAV_SECTIONS.map((section, idx) => {
              const isSelected = selectedIndex === idx;
              const isCurrent =
                pathname === section.href ||
                (section.href !== '/' && pathname?.startsWith(`${section.href}/`));

              return (
                <button
                  key={section.id}
                  id={`shift-tab-${section.id}`}
                  type="button"
                  aria-expanded={isSelected}
                  aria-haspopup="true"
                  onMouseEnter={() => handleSetSelected(idx)}
                  onClick={() => handleSetSelected(isSelected ? null : idx)}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isSelected
                      ? 'bg-neutral-900 text-[#d4ff00]'
                      : isCurrent
                        ? 'bg-neutral-900/80 text-[#d4ff00]'
                        : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>{section.label}</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      isSelected ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              );
            })}

            <AnimatePresence>
              {activeSection && (
                <motion.div
                  id="overlay-content"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="absolute left-1/2 top-[calc(100%_+_20px)] z-50 w-[760px] max-w-[90vw] -translate-x-1/2 rounded-lg border border-neutral-800 bg-gradient-to-b from-black via-black to-neutral-950 p-5 text-white shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
                >
                  <Bridge />
                  <Nub selectedId={activeSection.id} />

                  <div className="overflow-hidden">
                    <motion.div
                      key={activeSection.id}
                      initial={{
                        opacity: 0,
                        x: dir === 'l' ? 80 : dir === 'r' ? -80 : 0,
                      }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <ShiftingSectionContent
                        section={activeSection}
                        onNavigate={() => handleSetSelected(null)}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search HydBuilders"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-xs text-neutral-300 transition-colors hover:border-[#d4ff00] hover:text-white"
            >
              <Search size={14} />
              <span className="hidden sm:inline">Search</span>
              <kbd className="font-mono-tech hidden border border-neutral-800 bg-neutral-900 px-1.5 py-0.5 text-[10px] text-neutral-400 md:inline">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/community/join"
              className="hidden items-center gap-2 rounded-full bg-[#d8ff00] px-4 py-2 text-xs font-semibold !text-black transition-colors hover:bg-[#eeff88] hover:!text-black sm:inline-flex"
            >
              Join HydBuilders
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded-full border border-neutral-800 p-2.5 text-white xl:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Pitch Black Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-86px)] overflow-y-auto border-t border-neutral-900 bg-black px-[5%] py-5 text-white xl:hidden"
          >
            <div className="divide-y divide-neutral-900">
              {TOP_NAV_SECTIONS.map((section, idx) => {
                const isExpanded = mobileExpanded === section.id;
                return (
                  <div key={section.id} className="py-3">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : section.id)
                      }
                      className="flex w-full items-center justify-between py-2 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono-tech text-[10px] text-neutral-500">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-lg font-medium text-white">
                          {section.label}
                        </span>
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-neutral-400 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#d4ff00]' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-2 space-y-4 border-l border-neutral-800 pl-4">
                        {section.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="font-mono-tech mb-1.5 text-[10px] uppercase tracking-[0.12em] text-[#d4ff00]">
                              {col.heading}
                            </p>
                            <ul className="space-y-1">
                              {col.items.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1.5 text-sm text-neutral-300 hover:text-[#d4ff00]"
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-neutral-900 pt-5 sm:hidden">
              <Link
                href="/community/join"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-between rounded-full bg-[#d8ff00] px-5 py-3.5 text-xs font-semibold !text-black hover:bg-[#eeff88]"
              >
                Join HydBuilders
                <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/partners/request-proposal"
                onClick={() => setMobileOpen(false)}
                className="btn-navy-outline w-full justify-between"
              >
                Partner With Us
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </nav>
        )}
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
