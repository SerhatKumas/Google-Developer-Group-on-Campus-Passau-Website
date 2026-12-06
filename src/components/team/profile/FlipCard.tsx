"use client";

import { useId, useState, type CSSProperties } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { TeamMember } from "@/types";
import { LeadBadge } from "@/components/team/MemberBadges";
import { useLanguage } from "@/i18n/LanguageContext";
import { localize } from "@/lib/team";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { StoryPhotos } from "./StoryPhotos";

const colours = ["blue", "red", "yellow", "green"];

export function FlipCard({ member, number }: { member: TeamMember; number: number }) {
  const { locale, t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const cardId = useId();

  const stack = member.profile?.techStack ?? [];
  const hobbies = member.profile?.hobbies ?? [];
  const funFact = localize(member.profile?.funFact, locale);
  // Without any back-side content there is nothing to flip to.
  const hasBack = stack.length > 0 || hobbies.length > 0 || funFact !== "";

  return (
    <div className="tp-stage">
      <div id={cardId} className={cn("tp-card", flipped && "tp-flipped")}>
        <div className="tp-face tp-front" inert={flipped} aria-hidden={flipped}>
          <StoryPhotos member={member} active={!flipped}>
            {member.isLead && <LeadBadge label={t.team.lead} className="tp-card-lead" />}
            <span className="tp-number">#{String(number).padStart(2, "0")}</span>
          </StoryPhotos>
        </div>

        {hasBack && (
          <div className="tp-face tp-back" inert={!flipped} aria-hidden={!flipped}>
            <div className="tp-back-inner">
              {stack.length > 0 && (
                <section>
                  <SectionHeading muted>{t.team.techStack}</SectionHeading>
                  <ul className="flex flex-wrap gap-2">
                    {stack.map((item, index) => (
                      <li
                        key={item}
                        className="tp-chip"
                        style={
                          {
                            "--c": `var(--google-${colours[index % 4]})`,
                            "--c-soft": `var(--google-${colours[index % 4]}-soft)`,
                          } as CSSProperties
                        }
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {hobbies.length > 0 && (
                <section>
                  <SectionHeading muted>{t.team.hobbies}</SectionHeading>
                  <ul className="flex flex-wrap gap-2">
                    {hobbies.map((hobby) => (
                      <li key={hobby.label.en} className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--background) py-1 pl-1 pr-3.5 text-[13.5px] font-medium">
                        <span className="flex w-7 h-7 items-center justify-center rounded-full bg-(--accent)/15 text-[15px]" aria-hidden="true">
                          {hobby.icon ?? "•"}
                        </span>
                        {localize(hobby.label, locale)}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {funFact && (
                <section className="rounded-r-[20px] border-l-4 border-(--accent) bg-(--surface) px-[18px] py-4">
                  <SectionHeading icon={Sparkles} compact muted>
                    {t.team.funFact}
                  </SectionHeading>
                  <p className="font-display text-sm font-semibold">{funFact}</p>
                </section>
              )}
            </div>
          </div>
        )}
      </div>

      {hasBack && (
        <button
          type="button"
          className="tp-flip-button"
          aria-pressed={flipped}
          aria-controls={cardId}
          onClick={() => setFlipped((value) => !value)}
        >
          <RefreshCw className="w-[18px] h-[18px]" aria-hidden="true" />
          {flipped ? t.team.showFront : t.team.flipCard}
        </button>
      )}
    </div>
  );
}
