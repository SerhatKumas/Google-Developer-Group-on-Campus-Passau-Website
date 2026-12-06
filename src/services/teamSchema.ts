import { z } from "zod";
import { TeamMember } from "@/types";

const localized = z.object({ en: z.string().min(1), de: z.string().min(1) });
const url = z.url().optional();

const memberSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(2),
  role: localized,
  major: localized.optional(),
  photoUrl: z.string(),
  socials: z.object({ linkedin: url, instagram: url, github: url, website: url }),
  profile: z
    .object({
      bioShort: localized.refine((v) => v.en.length <= 140 && v.de.length <= 140).optional(),
      bioLong: localized.optional(),
      techStack: z.array(z.string().min(1)).max(12).optional(),
      hobbies: z.array(z.object({ icon: z.string().optional(), label: localized })).optional(),
      funFact: localized.optional(),
      gallery: z
        .array(z.object({ src: z.string().min(1), caption: localized, alt: localized.optional() }))
        .max(3)
        .optional(),
    })
    .optional(),
});

const teamDataSchema = z
  .array(memberSchema)
  .refine((members) => new Set(members.map((m) => m.slug)).size === members.length, {
    message: "Team member slugs must be unique",
  });

export function assertValidTeamData(members: TeamMember[]): void {
  teamDataSchema.parse(members);
}
