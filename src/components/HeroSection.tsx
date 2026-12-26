import { Download, AlertCircle, ChevronDown } from 'lucide-react';
import type { ResolvedReleaseState } from '../lib/release';
import { formatBytes } from '../lib/release';

interface HeroSectionProps {
  releaseState: ResolvedReleaseState;
  defaultMinAndroid: string;
  onViewFeatures: () => void;
  onJumpToDownload: () => void;
}

export function HeroSection({
  releaseState,
  defaultMinAndroid,
  onViewFeatures,
  onJumpToDownload,
}: HeroSectionProps) {
  const release = releaseState.release;
  const isReady = releaseState.status === 'ready' && !!releaseState.downloadUrl;
  const versionLabel = release ? `v${release.versionName}` : 'Unavailable';
  const sizeLabel = release?.sizeBytes ? formatBytes(release.sizeBytes) : '—';
  const androidLabel = release?.minAndroid || defaultMinAndroid;

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] w-full items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="ql-fade-in max-w-xl drop-shadow-[0_1px_12px_rgba(0,0,0,0.9)] md:drop-shadow-none">
          <p className="mb-3.5 text-sm font-semibold tracking-wide text-[#BFD5FF] md:font-medium md:text-[#AAC7FF]">
            QuietLock for Android
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-[#E2E2E9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Protect your apps with QuietLock
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D0D3DD] sm:text-lg">
            Lock selected Android apps with a PIN or optional fingerprint authentication. Verify your email once, then unlock offline.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {isReady ? (
              <a
                href={releaseState.downloadUrl!}
                download
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#AAC7FF] px-6 py-3 text-base font-semibold text-[#0A305F] transition-colors hover:bg-[#BFD5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF]"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Download APK {versionLabel}
              </a>
            ) : (
              <button
                type="button"
                onClick={onJumpToDownload}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#11161D]/62 px-6 py-3 text-base font-semibold text-[#E2E2E9] transition-colors hover:bg-[#1E2530]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF] md:bg-[#11161D]/75 md:backdrop-blur-sm"
              >
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
                {releaseState.status === 'loading' ? 'Checking release…' : 'Download Unavailable'}
              </button>
            )}

            <button
              type="button"
              onClick={onViewFeatures}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/24 bg-[#0D1218]/44 px-6 py-3 text-base font-semibold text-[#E2E2E9] transition-colors hover:border-[#AAC7FF]/60 hover:bg-[#161E29]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF] md:border-white/22 md:bg-[#0D1218]/45 md:backdrop-blur-sm"
            >
              View Features
            </button>
          </div>

          <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm">
            <div className="flex items-center gap-2">
              <dt className="text-[#A8B0BE]">Latest version</dt>
              <dd className="font-medium text-[#E2E2E9]">{versionLabel}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-[#A8B0BE]">APK size</dt>
              <dd className="font-medium text-[#E2E2E9]">{sizeLabel}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-[#A8B0BE]">Requires</dt>
              <dd className="font-medium text-[#E2E2E9]">{androidLabel}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium tracking-wide text-[#D0D3DD]/80"
      >
        <span>Scroll to unlock</span>
        <ChevronDown className="h-4 w-4 text-[#AAC7FF]" />
      </div>
    </section>
  );
}
