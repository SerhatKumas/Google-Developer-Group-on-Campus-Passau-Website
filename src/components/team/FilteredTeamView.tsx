"use client";

import { useSearchParams } from "next/navigation";
import { TeamView, TeamViewProps } from "@/components/team/TeamView";

/** Keeps the selected team in the URL (`/team?team=<slug>`). Must be rendered inside <Suspense>. */
export function FilteredTeamView(props: TeamViewProps) {
  const searchParams = useSearchParams();

  const select = (slug: string | null) => {
    window.history.replaceState(null, "", slug ? `/team?team=${slug}` : "/team");
  };

  return <TeamView {...props} activeSlug={searchParams.get("team")} onSelect={select} />;
}
