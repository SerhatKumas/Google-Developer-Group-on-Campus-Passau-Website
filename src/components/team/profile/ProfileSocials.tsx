"use client";

import { Globe } from "lucide-react";
import { TeamMember } from "@/types";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useLanguage } from "@/i18n/LanguageContext";
import { fill } from "@/lib/team";

const networks = [
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "github", label: "GitHub", Icon: GitHubIcon },
  { key: "website", label: "Website", Icon: Globe },
] as const;

/** Renders a button only for the links a member actually has. */
export function ProfileSocials({ member }: { member: TeamMember }) {
  const { t } = useLanguage();
  const links = networks.filter(({ key }) => member.socials[key]);
  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {links.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={member.socials[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={fill(t.team.socialOn, { name: member.name, network: label })}
            title={label}
            className="flex w-10 h-10 items-center justify-center rounded-full border border-(--paper)/40 bg-(--paper)/15 text-(--paper) transition-colors hover:border-(--paper) hover:bg-(--paper) hover:text-(--ink)"
          >
            <Icon size={18} className="w-[18px] h-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
