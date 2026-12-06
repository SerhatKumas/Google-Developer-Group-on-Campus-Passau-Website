import { Metadata } from "next";
import { getExecutiveLeads, getTeamsWithMembers } from "@/services";
import { PoppableBalloons } from "@/components/team/PoppableBalloons";
import { Suspense } from "react";
import { TeamHeroText } from "@/components/team/TeamHeroText";
import { FilteredTeamView } from "@/components/team/FilteredTeamView";

export const metadata: Metadata = {
  title: "Core Leadership & Teams",
  description:
    "Meet the voluntary student leadership team powering GDG on Campus Passau across Technical & Software, Events, Marketing, and Legal Operations.",
};

export const revalidate = 60;

export default async function TeamPage() {
  const [executiveLeads, teamsWithMembers] = await Promise.all([
    getExecutiveLeads(),
    getTeamsWithMembers(),
  ]);

  return (
    <div className="bg-white dark:bg-[#121316]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-16 sm:pb-14">
        {/* Drifting Google-colour circles. Click one: it pops or splits. Kept faint so the heading stays readable. */}
        <div className="absolute inset-0 mask-b-from-60% mask-b-to-100%">
          <PoppableBalloons />
        </div>
        <div className="pointer-events-none relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 *:pointer-events-auto">
          <TeamHeroText />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-18">
        <Suspense fallback={null}>
          <FilteredTeamView
            executiveLeads={executiveLeads}
            teamsWithMembers={teamsWithMembers}
          />
        </Suspense>
      </div>
    </div>
  );
}
