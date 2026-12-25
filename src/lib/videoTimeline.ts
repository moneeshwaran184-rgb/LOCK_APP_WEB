export interface VideoMilestone {
  scroll: number;
  video: number;
}

/**
 * Scroll-to-video milestones adapted to the actual 8.0s Titanium_padlock_enhanced.mp4 footage:
 * - 0%   -> 0.00s: Lock closed (key tip barely off-frame left)
 * - 25%  -> 1.50s: Key approaches beside the padlock
 * - 50%  -> 2.50s: Key enters keyhole and begins turning as shackle releases
 * - 75%  -> 4.00s: Padlock shackle fully open
 * - 100% -> ~7.96s: Shackle closes, key withdraws, animation completes
 */
export const VIDEO_MILESTONES: ReadonlyArray<VideoMilestone> = [
  { scroll: 0.0, video: 0.0 },
  { scroll: 0.25, video: 0.1875 },
  { scroll: 0.5, video: 0.3125 },
  { scroll: 0.75, video: 0.5 },
  { scroll: 1.0, video: 1.0 },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function mapScrollToVideoProgress(
  scrollProgress: number,
  milestones: ReadonlyArray<VideoMilestone> = VIDEO_MILESTONES,
): number {
  const s = clamp01(scrollProgress);
  if (milestones.length === 0) return s;
  if (s <= milestones[0].scroll) return clamp01(milestones[0].video);

  for (let i = 1; i < milestones.length; i++) {
    const prev = milestones[i - 1];
    const next = milestones[i];
    if (s <= next.scroll) {
      const span = next.scroll - prev.scroll;
      if (span <= 0) return clamp01(next.video);
      const t = (s - prev.scroll) / span;
      return clamp01(prev.video + (next.video - prev.video) * t);
    }
  }

  return clamp01(milestones[milestones.length - 1].video);
}
