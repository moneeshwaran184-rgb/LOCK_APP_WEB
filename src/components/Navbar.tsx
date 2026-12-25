import type React from 'react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ShieldLogo } from './ShieldLogo';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenPrivacyPage: () => void;
  onGoHome: () => void;
  progressBarRef: React.RefObject<HTMLSpanElement | null>;
}

const NAV_ITEMS = [
  { label: 'Features', id: 'features' },
  { label: 'Download', id: 'download' },
  { label: 'Installation', id: 'installation' },
  { label: 'Privacy', id: 'privacy' },
];

export function Navbar({
  onNavigateSection,
  onOpenPrivacyPage,
  onGoHome,
  progressBarRef,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040B0E]/92 md:bg-[#090D12]/65 md:backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onGoHome();
          }}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 text-[#E2E2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF]"
        >
          <ShieldLogo className="h-7 w-7 shrink-0" />
          <span className="text-lg font-semibold tracking-tight">QuietLock</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#C4C6D0] transition-colors hover:bg-[#1D2024] hover:text-[#E2E2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2E323A] bg-[#191C20] text-[#E2E2E9] transition-colors hover:bg-[#282A2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#040B0E]/88 px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#C4C6D0] transition-colors hover:bg-white/10 hover:text-[#E2E2E9]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/privacy"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onOpenPrivacyPage();
              }}
              className="mt-1 flex min-h-[44px] items-center border-t border-white/10 px-3 pt-2 text-sm font-medium text-[#AAC7FF] hover:text-[#BFD5FF]"
            >
              Full Privacy Policy
            </a>
          </div>
        </nav>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <span
          ref={progressBarRef}
          className="block h-full w-full origin-left scale-x-0 bg-[#AAC7FF]/85"
        />
      </div>
    </header>
  );
}
