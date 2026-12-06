"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Team, TeamMember } from "@/types";
import { Degree, LeadBadge, RoleBadge } from "@/components/team/MemberBadges";
import { useLanguage } from "@/i18n/LanguageContext";
import { localize } from "@/lib/team";
import { cn } from "@/lib/utils";
import { PoppableBalloons } from "@/components/team/PoppableBalloons";
import { FlipCard } from "./FlipCard";
import { ProfileNav } from "./ProfileNav";
import { ProfileSocials } from "./ProfileSocials";
import { SectionHeading } from "./SectionHeading";

interface ProfileViewProps {
  member: TeamMember;
  team: Team;
  previous?: TeamMember;
  next?: TeamMember;
  number: number;
}

export function ProfileView({ member, team, previous, next, number }: ProfileViewProps) {
  const { locale, t } = useLanguage();
  const teamName = t.team.teams[team.id];
  const bio = localize(member.profile?.bioLong ?? member.profile?.bioShort, locale);
  const crumbLink = "text-(--text-secondary) hover:text-(--google-blue) hover:underline";

  return (
    <div className="bg-(--background) pb-16" style={{ "--accent": team.accentColor } as CSSProperties}>
      <nav aria-label={t.team.breadcrumb} className="tp-wrap pb-4 pt-5 text-[13px]">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/team" className={crumbLink}>{t.team.breadcrumbRoot}</Link>
          </li>
          <li aria-hidden="true" className="text-(--text-muted)">/</li>
          <li>
            <Link href="/team" className={cn(crumbLink, "inline-flex items-center gap-1.5")}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: team.accentColor }} aria-hidden="true" />
              {teamName}
            </Link>
          </li>
          <li aria-hidden="true" className="text-(--text-muted)">/</li>
          <li aria-current="page" className="font-semibold">{member.name}</li>
        </ol>
      </nav>

      <section className="tp-hero">
        <PoppableBalloons variant="profile" />
        <div className="tp-wrap tp-layout pointer-events-none *:pointer-events-auto">
          <FlipCard member={member} number={number} />

          <div className="tp-detail">
            <div className="flex flex-wrap items-center gap-2">
              {member.isLead && <LeadBadge label={t.team.lead} className="bg-(--paper) [text-shadow:none]" />}
              {/* Team-coloured dot (white ring keeps it visible for blue teams on the blue header) and tint */}
              <span
                className="inline-flex items-center gap-2 rounded-full border border-(--paper)/40 px-3 py-1 text-[12.5px] font-medium"
                style={{ backgroundColor: `color-mix(in srgb, ${team.accentColor} 40%, transparent)` }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full ring-2 ring-(--paper)"
                  style={{ backgroundColor: team.accentColor }}
                  aria-hidden="true"
                />
                {teamName}
              </span>
            </div>
            <h1 className="tp-name">{member.name}</h1>
            <div>
              <RoleBadge
                role={localize(member.role, locale)}
                accentColor={team.accentColor}
                className="bg-(--paper)! text-(--ink) [text-shadow:none]"
              />
            </div>
            {member.major && <Degree className="text-sm">{localize(member.major, locale)}</Degree>}
            <ProfileSocials member={member} />
            {bio && (
              <div>
                <SectionHeading>{t.team.fullProfile}</SectionHeading>
                <div className="space-y-3 text-[16.5px] leading-[1.65]">
                  {bio.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="tp-wrap">
        <ProfileNav previous={previous} next={next} />
      </div>
    </div>
  );
}
