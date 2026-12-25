import { ShieldCheck, Fingerprint, Zap } from 'lucide-react';
import { PhonePreview } from './PhonePreview';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    text: 'Large thumb-friendly numeric keypad anchored at the bottom for one-handed entry.',
  },
  {
    icon: Zap,
    text: 'Automatic submission as soon as the final PIN digit is entered.',
  },
  {
    icon: Fingerprint,
    text: 'Optional strong fingerprint unlock sits right alongside the keypad when enabled.',
  },
];

export function AppPreviewSection() {
  return (
    <section
      id="preview"
      className="border-t border-white/10 bg-transparent py-16 sm:py-24 md:bg-[#050A0E]/20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] md:drop-shadow-none lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#AAC7FF]">Lock screen</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E2E2E9] sm:text-4xl">
              Built for quick, quiet unlocking
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C6D0]">
              When you open a protected app, QuietLock presents a dark, distraction-free PIN
              screen without ads, popups, or keyboard delays. Try the interactive layout preview.
            </p>

            <ul className="mt-8 space-y-4">
              {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#284777]/60 text-[#AAC7FF]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-[#C4C6D0]">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <PhonePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
