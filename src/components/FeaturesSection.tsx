import {
  ShieldCheck,
  KeyRound,
  Fingerprint,
  RotateCcw,
  WifiOff,
  Download,
} from 'lucide-react';

const FEATURES = [
  {
    title: 'App Lock',
    description: 'Choose which installed apps to protect.',
    icon: ShieldCheck,
  },
  {
    title: 'PIN Protection',
    description: 'Unlock protected apps using a custom numeric keypad.',
    icon: KeyRound,
  },
  {
    title: 'Fingerprint Unlock',
    description: 'Enable fingerprint authentication if supported by the phone.',
    icon: Fingerprint,
  },
  {
    title: 'Automatic Relocking',
    description: 'Relock on exit or screen off. After a restart, QuietLock prepares to resume protection at your first phone unlock.',
    icon: RotateCcw,
  },
  {
    title: 'Offline Support',
    description: 'Unlock offline after verifying your recovery email. Forgotten PIN resets require internet.',
    icon: WifiOff,
  },
  {
    title: 'Optional updates',
    description: 'Choose Check for updates in Settings. Download the new APK or tap Not now to keep your current version.',
    icon: Download,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-white/10 bg-transparent py-16 sm:py-24 md:bg-[#050A0E]/28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] md:drop-shadow-none">
          <h2 className="text-3xl font-bold tracking-tight text-[#E2E2E9] sm:text-4xl">
            Features
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C4C6D0]">
            Focused app locking essentials without bloat, ads, or background clutter.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/12 bg-[#0A1116]/38 p-6 transition-colors hover:border-[#AAC7FF]/35 hover:bg-[#151C26]/58 md:bg-[#11161D]/55 md:backdrop-blur-sm md:hover:bg-[#151C26]/65"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#284777]/60 text-[#AAC7FF]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#E2E2E9]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C4C6D0]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
