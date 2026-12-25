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
    detail: 'Confirm the installation prompt. Updating over an older signed release preserves your PIN, locked apps, and settings.',
  },
  {
    step: 4,
    title: 'Open QuietLock and create a private PIN',
    detail: 'Choose a 4–6 digit PIN and confirm it. You can optionally enable fingerprint unlock later in Settings.',
  },
  {
    step: 5,
    title: 'Enable app monitoring in Accessibility settings',
    detail:
      'Read the in-app monitoring disclosure, tap Agree and open settings, and turn on QuietLock under Accessibility.',
  },
  {
    step: 6,
    title: 'Select the apps you want to protect',
    detail:
      'Toggle the apps you want locked. You can search, sort locked apps first, and adjust the relock delay in Settings.',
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
              About Android security prompts and restricted settings
            </p>
            <p>
              For apps installed outside Google Play, Android may display security warnings and
              restricted-settings controls before allowing Accessibility access. On Android 13 and
              newer, open QuietLock’s App info screen, review the restricted settings option if
              shown, and decide whether to allow it before returning to Accessibility settings.
            </p>
            <p className="text-[#E2E2E9]">Keep Google Play Protect enabled.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
