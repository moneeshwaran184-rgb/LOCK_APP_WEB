import { useEffect, useRef, useState } from 'react';
import { ShieldLogo } from './ShieldLogo';

const KEYS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['Clear', '0', 'Delete'],
];

const PIN_LENGTH = 6;

export function PhonePreview() {
  const [entered, setEntered] = useState(0);
  const [demoUnlocked, setDemoUnlocked] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleKey = (label: string) => {
    if (demoUnlocked) return;
    if (label === 'Clear') {
      setEntered(0);
      return;
    }
    if (label === 'Delete') {
      setEntered((count) => Math.max(0, count - 1));
      return;
    }
    setEntered((count) => {
      const next = Math.min(PIN_LENGTH, count + 1);
      if (next === PIN_LENGTH) {
        setDemoUnlocked(true);
        resetTimerRef.current = window.setTimeout(() => {
          setDemoUnlocked(false);
          setEntered(0);
          resetTimerRef.current = null;
        }, 950);
      }
      return next;
    });
  };

  return (
    <div
      className="mx-auto w-full max-w-[264px] sm:max-w-[296px] lg:max-w-[312px]"
      aria-label="Interactive QuietLock Android lock screen preview"
    >
      <div className="aspect-[9/19] w-full rounded-[2.45rem] border-[6px] border-[#282A2F] bg-[#0C0E13] p-[7px] shadow-2xl shadow-black/55">
        <div className="ql-phone-screen relative flex h-full w-full flex-col overflow-hidden rounded-[1.9rem] border border-[#282A2F]/80 bg-[#111318]">
          {/* Subtle Android status bar */}
          <div
            className="flex shrink-0 items-center justify-between px-[8cqw] pb-[1.5cqw] pt-[4.5cqw] text-[3.8cqw] font-medium text-[#C4C6D0]"
            aria-hidden="true"
          >
            <span>9:41</span>
            <span className="h-[3.2cqw] w-[3.2cqw] rounded-full bg-[#0C0E13] ring-1 ring-[#282A2F]" />
            <div className="flex items-center gap-[1.8cqw]">
              <svg viewBox="0 0 16 12" className="h-[3.2cqw] w-[4.2cqw] fill-current">
                <path d="M8 10.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z" transform="translate(0 -1.6)" />
                <path d="M4.6 7.9a4.8 4.8 0 0 1 6.8 0l1.1-1.1a6.4 6.4 0 0 0-9 0l1.1 1.1Z" />
                <path d="M1.8 5.1a8.8 8.8 0 0 1 12.4 0l1.1-1.1a10.4 10.4 0 0 0-14.6 0l1.1 1.1Z" />
              </svg>
              <span className="inline-flex h-[3.2cqw] w-[6.2cqw] items-center rounded-[1cqw] border border-[#C4C6D0]/70 p-[0.5cqw]">
                <span className="h-full w-4/5 rounded-[0.4cqw] bg-[#E2E2E9]" />
              </span>
            </div>
          </div>

          {/* Lock interface anchored cleanly toward the bottom */}
          <div className="flex min-h-0 flex-1 flex-col justify-end px-[5.5cqw] pb-[3.5cqw] pt-[6cqw]">
            <div className="mb-[9cqw] flex flex-col items-center text-center">
              <ShieldLogo className="h-[15cqw] w-[15cqw]" />
              <p className="mt-[4cqw] text-[8.4cqw] font-medium leading-tight tracking-tight text-[#E2E2E9]">
                App locked
              </p>
              <p
                className={`mt-[1.8cqw] text-[4.8cqw] leading-snug ${
                  demoUnlocked ? 'text-[#AAC7FF]' : 'text-[#C4C6D0]'
                }`}
              >
                {demoUnlocked ? 'Preview unlocked' : 'Enter your PIN'}
              </p>

              <div
                className="mt-[7cqw] flex items-center justify-center gap-[5cqw]"
                aria-label={`${entered} of ${PIN_LENGTH} digits entered`}
              >
                {Array.from({ length: PIN_LENGTH }).map((_, index) => {
                  const filled = index < entered;
                  return (
                    <span
                      key={index}
                      className={`h-[4.2cqw] w-[4.2cqw] rounded-full transition-colors duration-150 ${
                        filled ? 'bg-[#AAC7FF]' : 'bg-[#44474E]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Keypad filling most of the phone width */}
            <div className="grid w-full grid-cols-3 gap-[3.5cqw]">
              {KEYS.flat().map((label) => {
                const isDigit = label.length === 1;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleKey(label)}
                    aria-label={isDigit ? `Demo digit ${label}` : `Demo ${label}`}
                    className={`flex aspect-[1.46/1] w-full items-center justify-center rounded-[6.4cqw] bg-[#3E4759] text-[#DAE2F9] transition-colors hover:bg-[#4B556B] active:bg-[#58647D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#AAC7FF] ${
                      isDigit ? 'text-[8.6cqw] font-normal' : 'text-[4.6cqw] font-medium'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Small Android gesture navigation safe area */}
            <div className="mt-[6.5cqw] flex shrink-0 justify-center pb-[1cqw]" aria-hidden="true">
              <span className="h-[1.5cqw] w-[36%] rounded-full bg-[#C4C6D0]/35" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
