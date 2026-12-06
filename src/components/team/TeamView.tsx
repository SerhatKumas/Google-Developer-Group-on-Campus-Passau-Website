"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Team, TeamMember } from "@/types";
import { MemberCard } from "@/components/cards/MemberCard";
import { Sparkles, Users, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/team/Reveal";
import { useLanguage } from "@/i18n/LanguageContext";

export interface TeamViewProps {
  executiveLeads: TeamMember[];
  teamsWithMembers: { team: Team; members: TeamMember[] }[];
  /** Slug of the section to jump to and highlight. */
  activeSlug?: string | null;
  onSelect?: (slug: string | null) => void;
}

const ALL = "all";
const EXECUTIVE = "executive";

export function TeamView({
  executiveLeads,
  teamsWithMembers,
  activeSlug = null,
  onSelect,
}: TeamViewProps) {
  const { t } = useLanguage();
  const copy = t.teamPage;
  const teamName = (team: Team) => t.team.teams[team.id] ?? team.name;
  const teamDescription = (team: Team) =>
    copy.teamDescriptions[team.id] ?? team.description;
  // Exclude executive team from the 4 sub-teams
  const coreTeamsWithMembers = teamsWithMembers.filter(
    (item) => item.team.id !== "executive",
  );
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked ?? activeSlug ?? ALL;

  const scrollTo = useCallback((slug: string) => {
    const id = slug === ALL ? "core-teams" : `team-${slug}`;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
  }, []);

  // Deep link (/team?team=<slug>): jump to the section once on load.
  useEffect(() => {
    if (activeSlug) scrollTo(activeSlug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (slug: string) => {
    setPicked(slug);
    onSelect?.(slug === ALL ? null : slug);
    scrollTo(slug);
  };

  const chips = [
    { slug: ALL, label: copy.allTeams, color: null as string | null },
    ...coreTeamsWithMembers.map(({ team }) => ({
      slug: team.slug,
      label: teamName(team).replace(/ Team$/, "").replace(/^Team /, ""),
      color: team.accentColor,
    })),
  ];

  return (
    <div id="team-list">
      {/* 1. Executive Leadership Tier */}
      <section id={`team-${EXECUTIVE}`} className="scroll-mt-40">
        <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#4285F4] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{copy.executiveBoard}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-[#F1F3F4] tracking-tight font-display">
            {copy.executiveTitle}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6]">
            {copy.executiveSubtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {executiveLeads.map((exec, index) => (
            <Reveal key={exec.id} delay={index * 100} className="h-full">
              <MemberCard
                member={exec}
                accentColor="#4285F4"
                isFeatured={true}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core teams */}
      <div id="core-teams" className="mt-16 sm:mt-20 scroll-mt-40">
        {/* Team filter chips: sticky below the navbar, selecting one scrolls to that section */}
        <div className="sticky top-20 z-30 -mx-4 sm:-mx-6 lg:-mx-8 mb-10 border-b border-(--border-subtle) bg-(--background)/90 backdrop-blur-md">
          <div
            role="group"
            aria-label={copy.filterByTeam}
            className="flex gap-2 overflow-x-auto px-4 sm:px-6 lg:px-8 py-3 scrollbar-none"
          >
            {chips.map((chip) => (
              <button
                key={chip.slug}
                type="button"
                onClick={() => select(chip.slug)}
                aria-pressed={active === chip.slug}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--google-blue)",
                  active === chip.slug
                    ? "border-(--text-primary) bg-(--text-primary) text-(--background)"
                    : "border-(--border) bg-(--surface-elevated) text-(--text-secondary) hover:text-(--text-primary)",
                )}
              >
                {chip.color && (
                  <i
                    className="block h-2 w-2 rounded-full"
                    style={{ backgroundColor: chip.color }}
                    aria-hidden="true"
                  />
                )}
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Leadership Teams: all listed, each in its own Google colour */}
        <div className="space-y-14 sm:space-y-16">
          {coreTeamsWithMembers.map(({ team, members }) => {
            const sorted = [...members].sort(
              (a, b) => Number(b.isLead) - Number(a.isLead),
            );

            return (
              <section
                key={team.id}
                id={`team-${team.slug}`}
                aria-labelledby={`h-${team.slug}`}
                className="scroll-mt-40"
              >
                <Reveal className="mb-5">
                  <header className="flex items-start gap-3.5">
                    <span
                      className="w-1.5 self-stretch shrink-0 rounded-full"
                      style={{ backgroundColor: team.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h2
                        id={`h-${team.slug}`}
                        className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-[#F1F3F4] tracking-tight font-display"
                      >
                        {teamName(team)}
                      </h2>
                      <p className="mt-1 max-w-[70ch] text-sm text-[#5F6368] dark:text-[#9AA0A6]">
                        {teamDescription(team)}
                      </p>
                    </div>
                    <span
                      className="ml-auto shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold text-(--text-secondary)"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${team.accentColor} 16%, transparent)`,
                      }}
                    >
                      {members.length}{" "}
                      {members.length === 1 ? t.common.member : t.common.members}
                    </span>
                  </header>
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {sorted.map((member, index) => (
                    <Reveal
                      key={member.id}
                      delay={(index % 4) * 70}
                      className="h-full"
                    >
                      <MemberCard
                        member={member}
                        accentColor={team.accentColor}
                      />
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-16 sm:mt-20">
        {/* Join the Team CTA Banner */}
        <section className="rounded-3xl bg-neutral-100 dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-8 sm:p-12 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-[#4285F4] flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-[#F1F3F4] tracking-tight font-display">
              {copy.ctaTitle}
            </h3>
            <p className="text-sm text-[#5F6368] dark:text-[#9AA0A6] leading-relaxed">
              {copy.ctaText}
            </p>
            <div className="pt-2">
              <Link
                href="/contact?intent=team"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#4285F4] hover:bg-[#1A73E8] shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>{copy.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
