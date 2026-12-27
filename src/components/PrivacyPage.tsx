import { ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  onBack: () => void;
  packageName: string;
}

export function PrivacyPage({ onBack, packageName }: PrivacyPageProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="rounded-2xl border border-white/12 bg-[#0A1116]/58 p-6 sm:p-10 md:bg-[#0D1218]/72 md:backdrop-blur-md">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg pr-3 text-sm font-medium text-[#AAC7FF] hover:text-[#BFD5FF]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to QuietLock home
      </button>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#E2E2E9] sm:text-4xl">
        QuietLock Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[#969BA6]">
        Package: <code className="font-mono text-[#C4C6D0]">{packageName}</code> · Last reviewed
        December 27, 2026
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#C4C6D0] sm:text-base">
        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">1. Email verification</h2>
          <p className="mt-2">
            QuietLock requires a verified recovery email. Google Apps Script processes the address
            and one-time code for enrollment and forgotten PIN resets. QuietLock stores the address
            encrypted on your phone. The app contains no ads or analytics SDKs.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">2. PIN protection</h2>
          <p className="mt-2">
            Your 4–6 digit PIN is never stored in plain text. QuietLock generates a random 16-byte
            salt and derives a verifier using PBKDF2-HMAC-SHA256 with 210,000 iterations via the
            bundled native BoringSSL library. The derived verifier is encrypted with an AES-GCM key
            held inside Android Keystore. Five consecutive failed attempts activate a local
            cooldown that grows up to 10 minutes.
          </p>
          <p className="mt-2">
            To change a known PIN, verify the current PIN offline. For a forgotten PIN, request a
            code at the original address. Codes expire in ten minutes or after five incorrect attempts.
            The PIN and the protected app list stay on your phone.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">3. Local storage and backups</h2>
          <p className="mt-2">
            Locked package names, relock delay, appearance theme, biometric preference, cooldown
            timestamps, and the encrypted recovery address are stored locally in Android private
            SharedPreferences (<code className="font-mono text-[#E2E2E9]">MODE_PRIVATE</code>). Cloud
            backup and device-transfer extraction are disabled in the manifest (
            <code className="font-mono text-[#E2E2E9]">allowBackup=&quot;false&quot;</code> and{' '}
            <code className="font-mono text-[#E2E2E9]">data_extraction.xml</code>). Both the main
            activity and unlock screen enable{' '}
            <code className="font-mono text-[#E2E2E9]">FLAG_SECURE</code> to discourage screenshots
            and recent-app snapshots of QuietLock’s own UI.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">
            4. Optional fingerprint authentication
          </h2>
          <p className="mt-2">
            Fingerprint unlock is disabled by default. When turned on in Settings, QuietLock invokes
            Android’s <code className="font-mono text-[#E2E2E9]">BiometricPrompt</code> API with{' '}
            <code className="font-mono text-[#E2E2E9]">BIOMETRIC_STRONG</code>. Authentication is
            performed entirely by Android’s system service; QuietLock only receives a success or
            cancellation callback and never sees biometric templates.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">5. Usage Access and overlays</h2>
          <p className="mt-2">
            QuietLock checks Android usage events locally to identify the foreground app and uses
            Display over other apps to cover protected apps. It does not read screen contents.
            You can revoke these permissions in Android settings.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">6. Offline use and optional registration records</h2>
          <p className="mt-2">
            Everyday unlocking works offline. Recovery and the in-app uninstall option require an email code.
            The script keeps temporary verification and rate-limit records using a keyed digest of
            your email address. Google processes email delivery. If you opt in, the app owner also
            stores your verified email, first and latest verification dates, and registration count
            in a private spreadsheet. Clearing app storage removes local protection and the email
            binding but does not erase that optional spreadsheet entry.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">7. Protection boundaries</h2>
          <p className="mt-2">
            QuietLock is a supplemental privacy gate, not OS-level app isolation. A protected app
            may flash briefly before Android reports the switch. Notifications, recent-app
            previews, widgets, split screen, and picture-in-picture are not blocked. Force stop,
            safe mode, uninstalling, clearing storage, or revoking special access stops protection.
            QuietLock stores the monitoring switch separately so it can prepare during a restart. It waits for the first Android unlock to read your selected apps and check recent app activity. Android can delay startup.
            The in-app uninstall button requires a fresh PIN and an email code. Android can still
            remove the app independently through system settings or the launcher.
            Keep Android’s own screen lock enabled.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">8. Manual update checks</h2>
          <p className="mt-2">
            Only tapping Check for updates contacts the release site for version information.
            The app compares versions locally. Your PIN, email and app selections stay out of that request.
            Choose Download APK to open the download in your browser or Not now to keep using QuietLock.
          </p>
        </section>
      </div>
      </div>
    </main>
  );
}
