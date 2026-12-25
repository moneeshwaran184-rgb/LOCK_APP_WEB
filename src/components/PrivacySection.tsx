import { Lock, Database, Fingerprint, EyeOff, WifiOff, RefreshCw, ArrowRight } from 'lucide-react';

interface PrivacySectionProps {
  onOpenPrivacyPage: () => void;
}

const PRIVACY_ITEMS = [
  {
    icon: Lock,
    title: 'PIN protection',
    body: '4–6 digit PINs are hashed with salted PBKDF2-HMAC-SHA256 (210,000 iterations) and the verifier is encrypted using an Android Keystore AES-GCM key. Five failed attempts trigger a persisted cooldown growing up to ten minutes. There is no cloud PIN recovery.',
  },
  {
    icon: Database,
    title: 'Local app settings',
    body: 'Locked app selections, relock timing, theme choice, biometric toggle, and update preferences stay on your phone in private app storage. Android cloud backup and device-transfer extraction are disabled.',
  },
  {
    icon: Fingerprint,
    title: 'Optional fingerprint authentication',
    body: 'Fingerprint unlock is off by default. When enabled, QuietLock uses Android’s strong-biometric system prompt. QuietLock never accesses, copies, or stores fingerprint data.',
  },
  {
    icon: EyeOff,
    title: 'Accessibility permission',
    body: 'QuietLock listens only for window-state change events with screen-content retrieval disabled. It does not read messages, passwords, or screen contents, and events are never sent off the device.',
  },
  {
    icon: WifiOff,
    title: 'Offline functionality',
    body: 'App locking, PIN verification, fingerprint unlock, and relocking work completely offline. QuietLock contains no ads, analytics SDKs, or tracking.',
  },
  {
    icon: RefreshCw,
    title: 'Optional update checks',
    body: 'The v1.0 release APK on this page has no INTERNET permission. Updated source builds add optional HTTPS update checks at most once every 24 hours after unlock, with a Settings toggle, a Later button, and SHA-256 plus certificate verification.',
  },
];

export function PrivacySection({ onOpenPrivacyPage }: PrivacySectionProps) {
  return (
    <section id="privacy" className="border-t border-white/10 bg-transparent py-16 sm:py-24 md:bg-[#050A0E]/28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] sm:flex-row sm:items-end sm:justify-between md:drop-shadow-none">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#E2E2E9] sm:text-4xl">
              Privacy &amp; data handling
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C4C6D0]">
              Based directly on the QuietLock Android source code. No data collection, no ads, and
              full control over optional updates.
            </p>
          </div>
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacyPage();
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#AAC7FF] hover:text-[#BFD5FF]"
          >
            Read full privacy policy
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRIVACY_ITEMS.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/12 bg-[#0A1116]/38 p-6 md:bg-[#11161D]/55 md:backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-[#AAC7FF]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#E2E2E9]">{title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#C4C6D0]">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
