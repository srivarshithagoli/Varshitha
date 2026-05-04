import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <>{children}</>;
}

interface ScrollVideoProps {
  src: string;
}

export function ScrollVideo({ src }: ScrollVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    // Target time set by GSAP, actual seek dispatched on RAF
    let targetTime = 0;
    let rafId: number | null = null;
    let isSeeking = false;

    /**
     * FIX 1: Decouple GSAP updates from actual video seeks.
     * GSAP writes to `targetTime` every tick, but we only call
     * fastSeek() once the previous seek has settled. This prevents
     * a backlog of seek requests that cause stuttering.
     */
    const flushSeek = () => {
      rafId = null;

      if (isSeeking) {
        // Another seek is already in-flight; revisit after it completes
        return;
      }

      const delta = Math.abs(video.currentTime - targetTime);
      // Skip trivially small updates (< 1 video frame at 30fps ≈ 0.033s)
      if (delta < 0.033) return;

      isSeeking = true;

      /**
       * FIX 2: Use fastSeek() when available.
       * fastSeek() is spec'd for scrubbing — it snaps to the nearest
       * keyframe instead of doing a full precise decode, which is much
       * faster and prevents the "waiting for decode" stall.
       */
      if (typeof video.fastSeek === 'function') {
        video.fastSeek(targetTime);
      } else {
        video.currentTime = targetTime;
      }
    };

    /**
     * FIX 3: Listen for `seeked` to clear the in-flight flag.
     * Without this, rapid updates queue up and the browser tries
     * to execute dozens of seeks simultaneously → frame skips.
     */
    const onSeeked = () => {
      isSeeking = false;
      // If GSAP moved targetTime while we were seeking, seek again now
      const delta = Math.abs(video.currentTime - targetTime);
      if (delta > 0.033) {
        flushSeek();
      }
    };
    video.addEventListener('seeked', onSeeked);

    const ctx = gsap.context(() => {});

    const setupScrub = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;

      const proxy = { time: 0 };

      ctx.add(() => {
        gsap.to(proxy, {
          time: video.duration,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            /**
             * FIX 4: Increase scrub value (1–2).
             * scrub: 0.5 means GSAP tries to catch up in 0.5s, firing
             * many rapid seeks. A higher value smooths the motion and
             * gives the decoder time to keep up.
             */
            scrub: 1.5,
          },
          onUpdate() {
            targetTime = Math.min(proxy.time, video.duration);

            // FIX 5: Batch seeks to one per animation frame maximum
            if (rafId === null) {
              rafId = requestAnimationFrame(flushSeek);
            }
          },
        });
      });
    };

    if (video.readyState >= 1) {
      setupScrub();
    } else {
      video.addEventListener('loadedmetadata', setupScrub, { once: true });
    }

    return () => {
      video.removeEventListener('seeked', onSeeked);
      if (rafId !== null) cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-x-0 bottom-0 z-30 pointer-events-none flex justify-center"
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full max-w-xl h-auto opacity-100"
        muted
        playsInline
        preload="auto"
        {...({ 'x-webkit-airplay': 'deny' } as object)}
      />
    </div>
  );
}