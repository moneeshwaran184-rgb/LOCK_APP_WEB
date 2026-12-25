import { ShieldLogo } from './ShieldLogo';

interface FooterProps {
  versionName: string | null;
  sourceCodeUrl: string;
  onOpenPrivacyPage: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({
  versionName,
  sourceCodeUrl,
  onOpenPrivacyPage,
  onNavigateSection,
}: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#040B0E]/25 md:bg-[#050A0E]/55 md:backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <ShieldLogo className="h-6 w-6 shrink-0" />
          <span className="text-sm font-semibold text-[#E2E2E9]">QuietLock</span>
          {versionName && (
            <span className="text-xs text-[#969BA6]">v{versionName}</span>
          )}
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#C4C6D0]" aria-label="Footer">
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacyPage();
            }}
            className="min-h-[36px] inline-flex items-center hover:text-[#E2E2E9]"
          >
            Privacy
          </a>
          <a
            href="#installation"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('installation');
            }}
            className="min-h-[36px] inline-flex items-center hover:text-[#E2E2E9]"
          >
            Installation guide
          </a>
          {sourceCodeUrl && (
            <a
              href={sourceCodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] inline-flex items-center hover:text-[#E2E2E9]"
            >
              Source code
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
