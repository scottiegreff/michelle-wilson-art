"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";

export type CarouselItem = { src: string; alt: string; href: string };

const INTERVAL_MS = 6000;
const TRANSITION_MS = 1600;
const EASING = "cubic-bezier(0.45, 0, 0.2, 1)";
const MAX_PER_VIEW = 3;

// Paintings visible at once: 1 on mobile, 2 on tablet (md), 3 on desktop (lg).
// Must match the --per-view classes on the track below.
const MD = "(min-width: 768px)";
const LG = "(min-width: 1024px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const lists = [MD, LG, REDUCED_MOTION].map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}
const perViewSnapshot = () =>
  window.matchMedia(LG).matches ? 3 : window.matchMedia(MD).matches ? 2 : 1;
const reducedMotionSnapshot = () => window.matchMedia(REDUCED_MOTION).matches;

export default function ArtworkCarousel({ items }: { items: CarouselItem[] }) {
  const n = items.length;
  const perView = useSyncExternalStore(subscribe, perViewSnapshot, () => 1);
  const reducedMotion = useSyncExternalStore(subscribe, reducedMotionSnapshot, () => false);

  // The first few paintings are repeated after the last one, so the track can
  // keep moving forward; on reaching the copies it jumps back to the start unseen.
  const clones = Math.min(MAX_PER_VIEW, n);
  const track = [...items, ...items.slice(0, clones)];
  const canSlide = n > perView;

  const [index, setIndex] = useState(0); // 0..n, where n is the first copy
  const [animate, setAnimate] = useState(true);
  const [step, setStep] = useState(0); // counts moves, to restart the timer
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);

  // Autoplay is off by default for visitors who ask for reduced motion.
  const paused = userPaused ?? reducedMotion;
  const rotating = canSlide && !paused && !hovering && !focused;
  const duration = reducedMotion ? 0 : TRANSITION_MS;

  const next = useCallback(() => {
    setAnimate(true);
    setIndex((i) => Math.min(i + 1, n));
    setStep((s) => s + 1);
  }, [n]);

  const prev = useCallback(() => {
    setStep((s) => s + 1);
    if (index > 0) {
      setAnimate(true);
      setIndex(index - 1);
      return;
    }
    // At the start: jump unseen to the copies at the end, then slide back one.
    setAnimate(false);
    setIndex(n);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true);
        setIndex(n - 1);
      })
    );
  }, [index, n]);

  // After sliding onto the copies, jump back to the real first painting.
  useEffect(() => {
    if (index !== n) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, duration + 50);
    return () => clearTimeout(t);
  }, [index, n, duration]);

  // Autoplay.
  useEffect(() => {
    if (!rotating) return;
    const t = setTimeout(next, INTERVAL_MS);
    return () => clearTimeout(t);
  }, [rotating, step, next]);

  if (n === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Selected paintings"
      className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 pt-16 md:pt-24 pb-10 md:pb-14"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
      onFocus={(e) => {
        // Keyboard focus pauses rotation; a mouse click on the arrows does not.
        if (e.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div
        className="overflow-hidden md:-mx-5 lg:-mx-7"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null || !canSlide) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        }}
      >
        <div
          className="flex [--per-view:1] md:[--per-view:2] lg:[--per-view:3]"
          style={{
            transform: `translateX(calc(${-index} * 100% / var(--per-view)))`,
            transition: animate && duration ? `transform ${duration}ms ${EASING}` : "none",
          }}
          aria-live={rotating ? "off" : "polite"}
        >
          {track.map((item, i) => {
            const visible = i >= index && i < index + perView;
            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(i % n) + 1} of ${n}`}
                inert={!visible}
                className="shrink-0 basis-[calc(100%/var(--per-view))] px-3 md:px-5 lg:px-7"
              >
                <Link href={item.href} className="group block">
                  <div className="relative aspect-square">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      loading="eager"
                      fetchPriority="low"
                      className="object-contain transition-opacity duration-500 group-hover:opacity-90"
                    />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {canSlide && (
        <div className="mt-10 md:mt-12 flex items-center justify-center gap-8 text-accent">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous painting"
            className="p-2 opacity-70 hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          >
            <FiChevronLeft size={20} strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={() => setUserPaused(!paused)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            className="p-2 opacity-70 hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          >
            {paused ? <FiPlay size={14} strokeWidth={1.25} /> : <FiPause size={14} strokeWidth={1.25} />}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next painting"
            className="p-2 opacity-70 hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          >
            <FiChevronRight size={20} strokeWidth={1.25} />
          </button>
        </div>
      )}
    </section>
  );
}
