"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { TeamMember } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { fill, localize } from "@/lib/team";
import { cn, getInitials } from "@/lib/utils";

const SLIDE_MS = 4000;
const HOLD_MS = 300;
const colours = ["blue", "red", "yellow", "green"];
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

interface StoryPhotosProps {
  member: TeamMember;
  active: boolean; // false while the card shows its back
  children?: ReactNode;
}

export function StoryPhotos({ member, active, children }: StoryPhotosProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );

  const photoAlt = fill(t.team.photoOf, { name: member.name });
  const slides = [
    ...(member.photoUrl ? [{ src: member.photoUrl, alt: photoAlt }] : []),
    ...(member.profile?.gallery ?? []).map((photo) => ({
      src: photo.src,
      alt: localize(photo.alt ?? photo.caption, locale),
    })),
  ];
  const count = slides.length;
  const many = count > 1;

  const [show, setShow] = useState({ index: 0, elapsed: 0 });
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [holding, setHolding] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const pressedAt = useRef(0);
  const wasHeld = useRef(false);

  const paused = userPaused ?? reducedMotion;
  const running = many && active && !paused && !holding;

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      const delta = last === null ? 0 : Math.min(100, now - last);
      last = now;
      setShow(({ index, elapsed }) =>
        elapsed + delta >= SLIDE_MS ? { index: (index + 1) % count, elapsed: 0 } : { index, elapsed: elapsed + delta }
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, count]);

  const goTo = (index: number) => setShow({ index: (index + count) % count, elapsed: 0 });

  const zone = (step: -1 | 1, label: string) => (
    <button
      type="button"
      aria-label={label}
      className={cn("tp-zone", step === -1 ? "tp-zone-previous" : "tp-zone-next")}
      onPointerDown={() => {
        pressedAt.current = Date.now();
        wasHeld.current = false;
        setHolding(true);
      }}
      onPointerUp={() => {
        wasHeld.current = Date.now() - pressedAt.current > HOLD_MS;
        setHolding(false);
      }}
      onPointerLeave={() => setHolding(false)}
      onPointerCancel={() => setHolding(false)}
      onContextMenu={(event) => event.preventDefault()}
      onClick={() => {
        // Releasing a long press only resumes; it does not change the photo.
        if (!wasHeld.current) goTo(show.index + step);
        wasHeld.current = false;
      }}
    />
  );

  const initials = (
    <span className="tp-initials" role="img" aria-label={member.name}>
      {getInitials(member.name)}
    </span>
  );

  return (
    <div className="tp-photo">
      {count === 0 && initials}
      {/* .tp-slide is absolute, so it positions the <Image fill> inside it. */}
      {slides.map((slide, index) => (
        <div key={slide.src} className={cn("tp-slide", index === show.index && "tp-slide-on")} aria-hidden={index !== show.index}>
          {failed.includes(slide.src) ? (
            initials
          ) : (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              preload={index === 0}
              sizes="(min-width: 760px) 360px, 80vw"
              className="object-cover"
              onError={() => setFailed((list) => [...list, slide.src])}
            />
          )}
        </div>
      ))}

      {many && (
        <>
          <div className="tp-shade" aria-hidden="true" />
          <div className="tp-story-bar">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                className="tp-segment"
                aria-label={fill(t.team.showPhoto, { n: index + 1, total: count })}
                aria-current={index === show.index}
                onClick={() => goTo(index)}
                style={{ "--d": `var(--google-${colours[index % 4]})` } as CSSProperties}
              >
                <span>
                  <span
                    style={{
                      transform: `scaleX(${
                        index < show.index || (index === show.index && paused && show.elapsed === 0)
                          ? 1
                          : index > show.index
                            ? 0
                            : show.elapsed / SLIDE_MS
                      })`,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          {zone(-1, t.team.previousPhoto)}
          {zone(1, t.team.nextPhoto)}
          <button
            type="button"
            className="tp-play"
            aria-label={paused ? t.team.playSlideshow : t.team.pauseSlideshow}
            onClick={() => setUserPaused(!paused)}
          >
            {paused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
          </button>
        </>
      )}
      {children}
    </div>
  );
}
