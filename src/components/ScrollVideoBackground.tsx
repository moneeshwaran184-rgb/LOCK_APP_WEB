import { useEffect, useRef, useState } from 'react';
import { clamp01, mapScrollToVideoProgress } from '../lib/videoTimeline';

type VideoMode = 'scrub' | 'fallback-loop' | 'poster';

interface ScrollVideoBackgroundProps {
  onProgressFrame?: (scrollProgress: number) => void;
  routeKey: string;
}

interface NetworkInfo {
  saveData?: boolean;
}

export function ScrollVideoBackground({ onProgressFrame, routeKey }: ScrollVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressCbRef = useRef(onProgressFrame);
  progressCbRef.current = onProgressFrame;

  const [videoMode, setVideoMode] = useState<VideoMode>(() => {
    if (typeof window === 'undefined') return 'poster';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'poster';
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (conn?.saveData) return 'poster';
    return 'scrub';
  });

  const [isMobileSrc, setIsMobileSrc] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(max-width: 767px)').matches ?? false;
  });

  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');

    const onMotionChange = (event: MediaQueryListEvent) => {
      setVideoMode(event.matches ? 'poster' : 'scrub');
    };
    const onMobileChange = (event: MediaQueryListEvent) => {
      setVideoReady(false);
      setIsMobileSrc(event.matches);
    };

    motionMq.addEventListener('change', onMotionChange);
    mobileMq.addEventListener('change', onMobileChange);
    return () => {
      motionMq.removeEventListener('change', onMotionChange);
      mobileMq.removeEventListener('change', onMobileChange);
    };
  }, []);

  // Full-page scroll-controlled scrubbing engine (zero React rerenders on scroll)
  useEffect(() => {
    const video = videoRef.current;
    if (videoMode !== 'scrub' || !video) return;

    const lowMemory =
      typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === 'number' &&
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory as number) <= 2;

    if (lowMemory) {
      setVideoMode('fallback-loop');
      return;
    }

    // Ensure autoplay never competes with scroll-controlled playback
    video.autoplay = false;
    video.loop = false;
    video.pause();

    let rafId: number | null = null;
    let duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    let targetScrollProgress = 0;
    let targetVideoProgress = 0;
    let currentVideoProgress = 0;
    let lastSeekDispatch = 0;
    let seekStartedAt = 0;
    let primed = false;
    const recentSeekDurations: number[] = [];

    const readScrollProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      if (doc.scrollHeight <= window.innerHeight + 2) return 0;
      return clamp01(window.scrollY / maxScroll);
    };

    const scheduleTick = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopTick = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncTarget = () => {
      targetScrollProgress = readScrollProgress();
      targetVideoProgress = mapScrollToVideoProgress(targetScrollProgress);
      progressCbRef.current?.(targetScrollProgress);
    };

    const tick = (now: number) => {
      rafId = null;

      const diff = targetVideoProgress - currentVideoProgress;
      if (Math.abs(diff) < 0.0008) {
        currentVideoProgress = targetVideoProgress;
      } else {
        currentVideoProgress += diff * 0.16;
      }

      if (duration > 0 && video.readyState >= 2 && !video.seeking) {
        const maxSeekTime = Math.max(0, duration - 0.04);
        const desiredTime = currentVideoProgress * maxSeekTime;
        const delta = Math.abs(video.currentTime - desiredTime);

        if (delta > 0.016 && now - lastSeekDispatch >= 16) {
          lastSeekDispatch = now;
          seekStartedAt = performance.now();
          try {
            video.currentTime = desiredTime;
          } catch {
            // Browser not ready for seek yet
          }
        }
      }

      if (Math.abs(targetVideoProgress - currentVideoProgress) > 0.0008) {
        scheduleTick();
      }
    };

    const onScroll = () => {
      syncTarget();
      scheduleTick();
    };

    const onResize = () => {
      syncTarget();
      scheduleTick();
    };

    const onSeeked = () => {
      if (seekStartedAt > 0) {
        const elapsed = performance.now() - seekStartedAt;
        seekStartedAt = 0;
        recentSeekDurations.push(elapsed);
        if (recentSeekDurations.length > 8) recentSeekDurations.shift();

        if (recentSeekDurations.length >= 6) {
          const avg =
            recentSeekDurations.reduce((sum, item) => sum + item, 0) / recentSeekDurations.length;
          if (avg > 175) {
            stopTick();
            setVideoMode('fallback-loop');
            return;
          }
        }
      }
      if (Math.abs(targetVideoProgress - currentVideoProgress) > 0.0008) {
        scheduleTick();
      }
    };

    const onMetadata = () => {
      video.pause();
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
      }
      syncTarget();
      currentVideoProgress = targetVideoProgress;
      if (duration > 0) {
        const maxSeekTime = Math.max(0, duration - 0.04);
        try {
          video.currentTime = currentVideoProgress * maxSeekTime;
        } catch {
          // Ignore seek errors before data arrives
        }
      }
    };

    const onLoadedData = () => {
      setVideoReady(true);
      onMetadata();
      scheduleTick();
    };

    const onError = () => {
      stopTick();
      setVideoReady(false);
      setVideoMode('poster');
    };

    // Prime mobile hardware decoder once on first touch while keeping playback paused
    const onFirstTouch = () => {
      if (primed) return;
      primed = true;
      const attempt = video.play();
      if (attempt && typeof attempt.then === 'function') {
        attempt
          .then(() => {
            video.pause();
            scheduleTick();
          })
          .catch(() => {
            // Leave poster visible or allow manual seek
          });
      }
    };

    // Recompute scroll range whenever content height changes (e.g. route change / release loaded)
    const resizeObserver = new ResizeObserver(() => {
      syncTarget();
      scheduleTick();
    });
    resizeObserver.observe(document.body);

    syncTarget();
    currentVideoProgress = targetVideoProgress;
    if (video.readyState >= 1) onMetadata();
    if (video.readyState >= 2) setVideoReady(true);

    video.addEventListener('loadedmetadata', onMetadata);
    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('touchstart', onFirstTouch, { passive: true, once: true });

    return () => {
      stopTick();
      resizeObserver.disconnect();
      video.removeEventListener('loadedmetadata', onMetadata);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('touchstart', onFirstTouch);
    };
  }, [videoMode, isMobileSrc, routeKey]);

  // Fallback lightweight looping playback for slow/low-memory decoders
  useEffect(() => {
    const video = videoRef.current;
    if (videoMode !== 'fallback-loop' || !video) return;

    video.loop = true;
    video.playbackRate = 0.85;
    const onLoadedData = () => setVideoReady(true);
    const onError = () => {
      setVideoReady(false);
      setVideoMode('poster');
    };

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('error', onError);
    video.play().catch(() => {
      setVideoMode('poster');
    });

    return () => {
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('error', onError);
    };
  }, [videoMode, isMobileSrc]);

  const videoSrc = isMobileSrc ? '/media/padlock-mobile.mp4' : '/media/padlock-desktop.mp4';

  return (
    <div
      data-video-bg-mode={videoMode}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#000E0D] via-[#031215] to-[#051A1F] md:bg-none md:bg-[#050A0E]"
    >
      {/* Matching poster always underneath for zero flash & reduced-motion/error fallback */}
      <picture className="ql-mobile-video-mask absolute inset-x-0 top-1/2 h-[68svh] w-full -translate-y-1/2 md:inset-0 md:top-0 md:h-full md:translate-y-0">
        <source srcSet="/media/padlock-poster.webp" type="image/webp" />
        <img
          src="/media/padlock-poster.jpg"
          alt=""
          width={1280}
          height={720}
          decoding="sync"
          className="h-full w-full object-cover object-[90%_48%] md:object-[76%_50%]"
        />
      </picture>

      {/* Full-viewport scroll-controlled titanium padlock video */}
      {videoMode !== 'poster' && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster="/media/padlock-poster.webp"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          className={`ql-mobile-video-mask absolute inset-x-0 top-1/2 h-[68svh] w-full -translate-y-1/2 object-cover object-[90%_48%] transition-opacity duration-500 md:inset-0 md:top-0 md:h-full md:translate-y-0 md:object-[76%_50%] ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle ambient metallic highlight pulse (desktop only to keep low-end mobile crisp & fast) */}
      <div className="ql-ambient-glow absolute inset-0 hidden bg-[radial-gradient(circle_at_76%_56%,rgba(170,199,255,0.16),transparent_44%)] md:block" />

      {/* Light mobile tint so the metallic padlock stays bright; desktop overlay unchanged */}
      <div className="absolute inset-0 bg-[#030A0E]/20 md:bg-transparent md:bg-gradient-to-r md:from-[#050A0E]/76 md:via-[#050A0E]/42 md:to-[#050A0E]/22" />
      <div className="absolute inset-0 hidden md:block md:bg-gradient-to-b md:from-[#050A0E]/35 md:via-transparent md:to-[#050A0E]/55" />
    </div>
  );
}
