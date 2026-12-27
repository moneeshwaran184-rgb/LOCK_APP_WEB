import { ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    step: 1,
    title: 'Download the signed QuietLock APK',
    detail: 'Use the Download APK button above and optionally compare its SHA-256 checksum.',
  },
  {
    step: 2,
    title: 'Open the downloaded APK',
    detail:
      'If Android asks permission to install apps from your browser or file manager, review the system prompt and grant permission only if you trust the download.',
  },
  {
    step: 3,
    title: 'Install QuietLock',
    detail: 'Users of versions 1.5 and 1.6.x can update directly. The original website version 1.0 used a different signing key and requires a fresh installation. Uninstalling clears all QuietLock settings.',
  },
  {
    step: 4,
    title: 'Verify your email and set a PIN',
    detail: 'New users verify their email before creating a 4–6 digit PIN. Existing users enter their PIN first. Choose an inbox you can access even if you forget your PIN.',
  },
  {
    step: 5,
    title: 'Allow app monitoring',
    detail:
      'Tap Set up, read the disclosure and grant Usage Access. Return to QuietLock and repeat setup for Display over other apps.',
  },
  {
    step: 6,
    title: 'Select the apps you want to protect',
    detail:
      'Select apps and choose your relock delay in Settings. Android may delay monitoring after a restart. If protection has not resumed, open QuietLock and check App monitoring.',
  },
];

export function InstallationSection() {
  return (
    <section
      id="installation"
      className="border-t border-white/10 bg-transparent py-16 sm:py-24 md:bg-[#050A0E]/28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] md:drop-shadow-none">
          <h2 className="text-3xl font-bold tracking-tight text-[#E2E2E9] sm:text-4xl">
            Installation guide
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C4C6D0]">
            Six straightforward steps to install and set up QuietLock on Android 8.0 or newer.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map(({ step, title, detail }) => (
            <li
              key={step}
              className="flex flex-col rounded-2xl border border-white/12 bg-[#0A1116]/38 p-6 md:bg-[#11161D]/55 md:backdrop-blur-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#284777] text-sm font-semibold text-[#D6E3FF]">
                {step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#E2E2E9]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C4C6D0]">{detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/12 bg-[#0A1116]/46 p-5 sm:p-6 md:bg-[#11161D]/60 md:backdrop-blur-md">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#AAC7FF]" aria-hidden="true" />
          <div className="space-y-2 text-sm leading-relaxed text-[#C4C6D0]">
            <p className="font-semibold text-[#E2E2E9]">
              Before granting access
            </p>
            <p>
              Usage Access detects app changes. Display over other apps lets QuietLock cover a protected app while the PIN screen opens. Review both permissions in Android settings.
            </p>
            <p className="text-[#E2E2E9]">Keep Google Play Protect enabled.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
