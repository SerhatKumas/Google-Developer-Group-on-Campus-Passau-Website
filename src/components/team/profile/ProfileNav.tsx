"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Users } from "lucide-react";
import { TeamMember } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn, getInitials } from "@/lib/utils";

const box = "flex min-w-0 items-center gap-3 border border-(--border) bg-(--surface-elevated) px-4 py-3 transition-colors hover:border-(--text-muted)";

function Neighbour({ member, label, isNext = false }: { member: TeamMember; label: string; isNext?: boolean }) {
  const Arrow = isNext ? ArrowRight : ArrowLeft;
  return (
    <Link href={`/team/${member.slug}`} className={cn(box, "rounded-[20px]", isNext && "justify-end text-right")}>
      {!isNext && <Arrow className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
      <span className="relative flex w-10 h-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--google-blue-soft) text-sm font-bold" aria-hidden="true">
        {getInitials(member.name)}
        {member.photoUrl && <Image src={member.photoUrl} alt="" fill sizes="40px" className="object-cover" />}
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-(--text-secondary)">{label}</span>
        <span className="block truncate font-display text-sm font-semibold">{member.name}</span>
      </span>
      {isNext && <Arrow className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
    </Link>
  );
}

export function ProfileNav({ previous, next }: { previous?: TeamMember; next?: TeamMember }) {
  const { t } = useLanguage();
  return (
    <nav aria-label={t.team.moreProfiles} className="mt-12 grid gap-2.5 md:grid-cols-[1fr_auto_1fr]">
      {previous ? <Neighbour member={previous} label={t.team.previous} /> : <span className="hidden md:block" aria-hidden="true" />}
      <Link href="/team" className={cn(box, "justify-center rounded-full text-sm font-semibold")}>
        <Users className="w-4 h-4" aria-hidden="true" />
        {t.team.backToTeam}
      </Link>
      {next ? <Neighbour member={next} label={t.team.next} isNext /> : <span className="hidden md:block" aria-hidden="true" />}
    </nav>
  );
}
