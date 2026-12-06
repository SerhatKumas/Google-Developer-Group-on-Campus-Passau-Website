"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { TeamMember } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { fill, localize } from "@/lib/team";
import { cn, getInitials } from "@/lib/utils";

const colours = ["blue", "red", "yellow", "green"];

interface CardPhotosProps {
  member: TeamMember;
  accentColor: string;
  /** True while the card is hovered or focused: the story plays. */
  playing: boolean;
  sizes: string;
  className?: string;
  children?: ReactNode;
}

/** Card photo. On hover it plays the member's pictures like an Instagram story. */
export function CardPhotos({
  member,
  accentColor,
  playing,
  sizes,
  className,
  children,
}: CardPhotosProps) {
  const { locale, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [warmed, setWarmed] = useState(false);
  const [wasPlaying, setWasPlaying] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);

  // Restart from the portrait on every new hover. Extra pictures load only after the first hover.
  if (playing !== wasPlaying) {
    setWasPlaying(playing);
    setIndex(0);
    if (playing) setWarmed(true);
  }

  const portraitAlt = fill(t.team.photoOf, { name: member.name });
  const slides = [
    ...(member.photoUrl
      ? [{ src: member.photoUrl, alt: portraitAlt, caption: "" }]
      : []),
    ...(member.profile?.gallery ?? []).map((photo) => ({
      src: photo.src,
      alt: localize(photo.alt ?? photo.caption, locale),
      caption: localize(photo.caption, locale),
    })),
  ].filter((slide) => !failed.includes(slide.src));

  const count = slides.length;
  const many = count > 1;
  const current = playing && many ? index % count : 0;
  const showStory = playing && many;

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        backgroundColor: `color-mix(in srgb, ${accentColor} 14%, transparent)`,
      }}
    >
      {count === 0 && (
        <span
          className="absolute inset-0 grid place-items-center text-[44px] font-extrabold tracking-tight font-display"
          style={{ color: accentColor }}
          role="img"
          aria-label={member.name}
        >
          {getInitials(member.name)}
        </span>
      )}

      {slides.map((slide, i) =>
        i === 0 || warmed ? (
          <div
            key={slide.src}
            className={cn(
              "absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none",
              i === current ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={i !== current}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              onError={() => setFailed((list) => [...list, slide.src])}
            />
          </div>
        ) : null,
      )}

      {/* Story bar: one segment per picture, the current one fills, then the next picture shows */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-[2] h-16 bg-linear-to-b from-(--ink)/55 to-transparent transition-opacity duration-300",
          showStory ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />
      {many && (
        <div
          className={cn(
            "tc-bars pointer-events-none absolute inset-x-3 top-2 z-[3] flex gap-1 transition-opacity duration-300",
            showStory ? "opacity-100" : "opacity-0",
          )}
          aria-hidden="true"
        >
          {slides.map((slide, i) => (
            <span
              key={slide.src}
              className="block h-1 flex-1 overflow-hidden rounded-full bg-(--paper)/40"
              style={
                { "--d": `var(--google-${colours[i % 4]})` } as CSSProperties
              }
            >
              <span
                key={showStory && i === current ? `play-${current}` : "idle"}
                className={cn(
                  "block h-full origin-left",
                  showStory && i === current && "tc-fill",
                )}
                style={{
                  backgroundColor: "var(--d)",
                  transform:
                    showStory && i < current ? "scaleX(1)" : "scaleX(0)",
                }}
                onAnimationEnd={() => setIndex((current + 1) % count)}
              />
            </span>
          ))}
        </div>
      )}

      {showStory && current > 0 && slides[current].caption && (
        <span
          className="absolute bottom-3 left-3 right-3 z-[3] w-max max-w-[calc(100%-1.5rem)] truncate rounded-full bg-(--surface-elevated)/90 px-2.5 py-1 text-xs font-semibold text-(--text-primary) backdrop-blur-sm"
          aria-hidden="true"
        >
          {slides[current].caption}
        </span>
      )}

      {children}
      <span
        className="absolute inset-x-0 bottom-0 z-[2] h-1"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
    </div>
  );
}
