import { useState } from 'react';
import { Download, Check, Copy, AlertTriangle, ShieldAlert } from 'lucide-react';
import type { ResolvedReleaseState } from '../lib/release';
import { formatBytes, formatDate, isValidSha256 } from '../lib/release';

interface DownloadSectionProps {
  releaseState: ResolvedReleaseState;
  packageName: string;
}

export function DownloadSection({ releaseState, packageName }: DownloadSectionProps) {
  const [copiedField, setCopiedField] = useState<'apk' | 'cert' | null>(null);

  const release = releaseState.release;
  const isReady = releaseState.status === 'ready' && !!releaseState.downloadUrl && !!release;

  const copyText = async (value: string, field: 'apk' | 'cert') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="download" className="border-t border-white/10 bg-transparent py-16 sm:py-24 md:bg-[#050A0E]/24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] md:drop-shadow-none">
          <h2 className="text-3xl font-bold tracking-tight text-[#E2E2E9] sm:text-4xl">
            Download QuietLock
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C4C6D0]">
            In version 1.7, open Settings → Check for updates whenever you want. You can skip any update. Email verification is required during setup. The original website release (1.0) used a different signing key. A fresh install clears local app settings and protection.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/12 bg-[#0A1116]/48 p-6 sm:p-8 md:bg-[#11161D]/62 md:backdrop-blur-md">
          {releaseState.status === 'loading' && (
            <p className="text-sm text-[#C4C6D0]">Loading release metadata…</p>
          )}

          {releaseState.status === 'unavailable' && (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#282A2F] text-[#FFB4AB]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#E2E2E9]">
                  Download currently unavailable
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#C4C6D0]">
                  {releaseState.unavailableReason ||
                    'No signed release APK has been published yet.'}
                </p>
                <p className="mt-2 text-xs text-[#969BA6]">
                  Debug builds are never distributed as public releases. Check back once a signed
                  APK and its SHA-256 checksum are uploaded to HTTPS hosting.
                </p>
              </div>
            </div>
          )}

          {isReady && release && (
            <>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                      Latest version
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#E2E2E9]">
                      {release.versionName}
                    </p>
                    <p className="text-xs text-[#969BA6]">Build {release.versionCode}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                      Release date
                    </p>
                    <p className="mt-1 text-base font-medium text-[#E2E2E9]">
                      {formatDate(release.releaseDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                      APK size
                    </p>
                    <p className="mt-1 text-base font-medium text-[#E2E2E9]">
                      {formatBytes(release.sizeBytes)}
                    </p>
                    {release.sizeBytes && (
                      <p className="text-xs text-[#969BA6]">
                        {release.sizeBytes.toLocaleString()} bytes
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                      Compatibility
                    </p>
                    <p className="mt-1 text-base font-medium text-[#E2E2E9]">
                      {release.minAndroid}
                    </p>
                    <p className="font-mono text-xs text-[#969BA6]">{packageName}</p>
                  </div>
                </div>

                <div className="lg:shrink-0">
                  <a
                    href={releaseState.downloadUrl!}
                    download
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#AAC7FF] px-7 py-3 text-base font-semibold text-[#0A305F] transition-colors hover:bg-[#BFD5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAC7FF] lg:w-auto"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    Download APK
                  </a>
                </div>
              </div>

              {release.releaseNotes && (
                <div className="mt-6 border-t border-[#2E323A] pt-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                    Release notes
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C4C6D0]">
                    {release.releaseNotes}
                  </p>
                </div>
              )}

              {isValidSha256(release.sha256) && (
                <div className="mt-5 space-y-3 border-t border-[#2E323A] pt-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                        SHA-256 checksum
                      </p>
                      <code className="mt-1 block break-all font-mono text-xs text-[#E2E2E9] sm:text-sm">
                        {release.sha256}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(release.sha256, 'apk')}
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#44474E] bg-[#1D2024] px-3.5 py-2 text-xs font-medium text-[#E2E2E9] transition-colors hover:bg-[#282A2F]"
                    >
                      {copiedField === 'apk' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#AAC7FF]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {release.signerCertSha256 && (
                    <div className="flex flex-col gap-2 border-t border-[#2E323A]/70 pt-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-[#969BA6]">
                          Release signing certificate SHA-256
                        </p>
                        <code className="mt-1 block break-all font-mono text-xs text-[#C4C6D0]">
                          {release.signerCertSha256}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(release.signerCertSha256!, 'cert')}
                        className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#44474E] bg-[#1D2024] px-3.5 py-2 text-xs font-medium text-[#C4C6D0] transition-colors hover:bg-[#282A2F] hover:text-[#E2E2E9]"
                      >
                        {copiedField === 'cert' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#AAC7FF]" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#070D11]/46 p-4 text-xs leading-relaxed text-[#C4C6D0] md:bg-[#090D12]/60">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#AAC7FF]" aria-hidden="true" />
                <p>
                  Only release-signed APKs are published here — never debug builds. Verify the
                  SHA-256 checksum after downloading. No private signing keys, passwords, or
                  keystore files are ever stored on this website.
                </p>
              </div>

              {release.previousReleases.length > 0 && (
                <div className="mt-6 border-t border-[#2E323A] pt-5">
                  <h3 className="text-sm font-semibold text-[#E2E2E9]">Previous releases</h3>
                  <ul className="mt-3 divide-y divide-[#2E323A]">
                    {release.previousReleases.map((prev) => (
                      <li
                        key={prev.versionCode}
                        className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <span className="text-sm font-medium text-[#E2E2E9]">
                            QuietLock {prev.versionName}
                          </span>
                          <span className="ml-2 text-xs text-[#969BA6]">
                            Build {prev.versionCode} · {formatDate(prev.releaseDate)}
                            {prev.sizeBytes ? ` · ${formatBytes(prev.sizeBytes)}` : ''}
                          </span>
                        </div>
                        <a
                          href={prev.apkUrl}
                          download
                          className="text-sm font-medium text-[#AAC7FF] hover:text-[#BFD5FF]"
                        >
                          Download APK
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
