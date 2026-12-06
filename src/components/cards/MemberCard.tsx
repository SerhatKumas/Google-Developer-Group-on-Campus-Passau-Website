"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { TeamMember } from "@/types";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { CardPhotos } from "@/components/team/CardPhotos";
import { Degree, LeadBadge, RoleBadge } from "@/components/team/MemberBadges";
import { useLanguage } from "@/i18n/LanguageContext";
import { fill, localize } from "@/lib/team";
import { cn } from "@/lib/utils";

interface MemberCardProps {
  member: TeamMember;
  accentColor?: string;
  /** Wide horizontal layout used for the executive leads. */
  isFeatured?: boolean;
}

const networks = [
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "github", label: "GitHub", Icon: GitHubIcon },
  { key: "website", label: "Website", Icon: Globe },
] as const;

export function MemberCard({
  member,
  accentColor = "#4285F4",
  isFeatured = false,
}: MemberCardProps) {
  const { t, locale } = useLanguage();
  const [playing, setPlaying] = useState(false);

  const bio = localize(
    member.profile?.bioShort ?? member.profile?.bioLong,
    locale,
  ).split("\n")[0];
  const major = localize(member.major, locale);
  const links = networks.filter(({ key }) => member.socials[key]);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--border) bg-(--surface-elevated) transition-[transform,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg",
        isFeatured && "md:grid md:grid-cols-[44%_1fr] md:grid-rows-[1fr_auto]",
      )}
      style={{ "--accent": accentColor } as React.CSSProperties}
      onPointerEnter={(event) =>
        event.pointerType !== "touch" && setPlaying(true)
      }
      onPointerLeave={() => setPlaying(false)}
      onFocus={() => setPlaying(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setPlaying(false);
      }}
    >
      {/* Photo: plays the member's pictures like a story on hover */}
      <CardPhotos
        member={member}
        accentColor={accentColor}
        playing={playing}
        sizes={
          isFeatured
            ? "(max-width: 768px) 100vw, 450px"
            : "(max-width: 640px) 100vw, 300px"
        }
        className={cn(
          "aspect-[4/3.4]",
          isFeatured && "md:row-span-2 md:aspect-auto md:min-h-[300px]",
        )}
      >
        {member.isLead && (
          <LeadBadge
            label={t.team.lead}
            className="absolute left-3 top-4 z-[4]"
          />
        )}
      </CardPhotos>

      {/* Body */}
      <div
        className={cn(
          "grid flex-1 content-start gap-2 px-[18px] pb-2 pt-4",
          isFeatured && "md:p-[22px] md:pb-2",
        )}
      >
        <h3
          className={cn(
            "text-lg font-bold tracking-tight text-(--text-primary)",
            isFeatured && "md:text-[22px]",
          )}
        >
          <Link
            href={`/team/${member.slug}`}
            className="no-underline after:absolute after:inset-0 after:z-[1] after:rounded-3xl focus-visible:outline-none"
          >
            {member.name}
          </Link>
        </h3>
        <div>
          <RoleBadge
            role={localize(member.role, locale)}
            accentColor={accentColor}
            className="text-(--text-primary)"
          />
        </div>
        {major && (
          <Degree className="text-[13px] text-(--text-secondary)">
            {major}
          </Degree>
        )}
        {bio && (
          <p
            className={cn(
              "line-clamp-2 text-[13.5px] text-(--text-secondary)",
              isFeatured && "md:line-clamp-4",
            )}
          >
            {bio}
          </p>
        )}
      </div>

      {/* Footer: CTA + socials */}
      <div className="flex items-center justify-between gap-2 py-2.5 pb-3.5 pl-[18px] pr-3.5">
        <span
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-(--google-blue)"
          aria-hidden="true"
        >
          {t.team.viewProfile}
          <ArrowRight className="w-4 h-4 transition-transform motion-safe:group-hover:translate-x-1" />
        </span>
        {links.length > 0 && (
          <ul className="relative z-[2] flex flex-wrap gap-2">
            {links.map(({ key, label, Icon }) => (
              <li key={key}>
                <a
                  href={member.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(t.team.socialOn, {
                    name: member.name,
                    network: label,
                  })}
                  title={label}
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-(--border) bg-(--surface-elevated) text-(--text-secondary) transition-colors hover:border-(--google-blue) hover:bg-(--google-blue) hover:text-(--paper) focus-visible:outline-2 focus-visible:outline-(--google-blue)"
                >
                  <Icon size={15} className="w-[15px] h-[15px]" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
