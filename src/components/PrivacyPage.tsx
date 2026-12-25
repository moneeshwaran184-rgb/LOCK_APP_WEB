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
        December 25, 2026
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#C4C6D0] sm:text-base">
        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">1. No account, ads, or analytics</h2>
          <p className="mt-2">
            QuietLock does not require an account, does not display advertisements, and does not
            include analytics, crash-reporting, or tracking SDKs. QuietLock does not collect or
            sell personal information.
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
            There is no remote PIN recovery service. If you forget your PIN and do not have
            fingerprint unlock enabled, clearing QuietLock’s storage in Android settings resets the
            PIN and clears your locked app selections.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">3. Local storage and backups</h2>
          <p className="mt-2">
            Locked package names, relock delay, appearance theme, biometric preference, cooldown
            timestamps, and optional update preferences are stored locally in Android private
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
          <h2 className="text-xl font-semibold text-[#E2E2E9]">5. Accessibility permission</h2>
          <p className="mt-2">
            QuietLock declares an Accessibility service restricted to{' '}
            <code className="font-mono text-[#E2E2E9]">typeWindowStateChanged</code> events with{' '}
            <code className="font-mono text-[#E2E2E9]">canRetrieveWindowContent=&quot;false&quot;</code>.
            It uses the foreground package name strictly on-device to decide whether to open its
            unlock screen. It does not read text, notifications, passwords, or on-screen content.
            Android Settings, SystemUI, launchers, QuietLock itself, and the default dialer are
            excluded from app locking. You can revoke Accessibility permission at any time in
            Android settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">
            6. Offline use and optional update checks
          </h2>
          <p className="mt-2">
            Core app locking requires no internet connection. The currently published{' '}
            <code className="font-mono text-[#E2E2E9]">QuietLock-1.0.apk</code> release binary does
            not declare the <code className="font-mono text-[#E2E2E9]">INTERNET</code> permission.
          </p>
          <p className="mt-2">
            Updated source builds add{' '}
            <code className="font-mono text-[#E2E2E9]">INTERNET</code> and{' '}
            <code className="font-mono text-[#E2E2E9]">REQUEST_INSTALL_PACKAGES</code> strictly for
            optional update checks against a single configurable HTTPS{' '}
            <code className="font-mono text-[#E2E2E9]">version.json</code> file. Automatic checks
            run only after you unlock QuietLock, at most once every 24 hours, and can be disabled
            in Settings. No personal data, PINs, or locked app lists are transmitted in update
            requests. Updates are never forced and never interrupt unlocking a protected app.
            Downloaded APKs must match the declared SHA-256 checksum, package name, higher version
            code, and installed release signing certificate before Android’s standard installer is
            launched for your approval.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#E2E2E9]">7. Protection boundaries</h2>
          <p className="mt-2">
            QuietLock is a supplemental privacy gate, not OS-level app isolation. A protected app
            may flash briefly before Android delivers its window event. Notifications, recent-app
            previews, widgets, split screen, and picture-in-picture are not blocked. Force stop,
            safe mode, uninstalling, clearing storage, or revoking Accessibility stops protection.
            Always keep Android’s own screen lock enabled.
          </p>
        </section>
      </div>
      </div>
    </main>
  );
}
