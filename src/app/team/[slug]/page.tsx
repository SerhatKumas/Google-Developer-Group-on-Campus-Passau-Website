import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileView } from "@/components/team/profile/ProfileView";
import { getAdjacentMembers, getTeamMemberBySlug, getTeamMemberSlugs, getTeams } from "@/services";

interface MemberPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getTeamMemberSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) return { title: "Member Not Found" };

  const title = `${member.name} | Team`;
  const description = member.profile?.bioShort?.en ?? member.profile?.bioLong?.en.split("\n\n")[0] ?? member.role.en;

  return {
    title,
    description,
    openGraph: { title, description, images: member.photoUrl ? [member.photoUrl] : undefined },
  };
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { slug } = await params;
  const [member, adjacent, teams] = await Promise.all([
    getTeamMemberBySlug(slug),
    getAdjacentMembers(slug),
    getTeams(),
  ]);
  const team = teams.find((item) => item.id === member?.teamId);

  if (!member || !adjacent || !team) {
    notFound();
  }

  return <ProfileView key={member.slug} member={member} team={team} {...adjacent} />;
}
