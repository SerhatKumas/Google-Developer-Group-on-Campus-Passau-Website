import { Localized, TeamMember } from "@/types";

/**
 * SAMPLE content copied from the design mock (docs/use-cases/landing-website/mocks).
 * It is invented, so do not present it as real. It shows in `npm run dev` only
 * (turn off with `TEAM_PREVIEW_DATA=0`) and is never part of a production build.
 * Delete this file once real, consented member content is in `team.ts`.
 */
type Sample = [stack: string[], hobbies: [icon: string, label: string][], funFact: string, captions: string[]];

const samples: Record<string, Sample> = {
  "serhat-kumas": [
    ["Kotlin", "Flutter", "Firebase", "Google Cloud", "TypeScript"],
    [["🧗", "Bouldering"], ["☕", "Specialty coffee"], ["🎮", "Indie games"]],
    "Has visited every GDG chapter in Bavaria — at least once just for the pizza.",
    ["Info Day keynote", "Team retreat on the Inn", "Google Munich trip", "Hackathon finals"],
  ],
  "elena-weber": [
    ["Python", "PyTorch", "Vertex AI", "Notion", "Figma"],
    [["🚴", "Cycling"], ["📚", "Sci-fi novels"], ["🎹", "Piano"]],
    "Runs the chapter on a Notion board with exactly four colours.",
    ["ML study jam", "Orga sprint", "Women Techmakers panel"],
  ],
  "maximilian-brunner": [
    ["Go", "Kubernetes", "Terraform", "GCP", "Rust", "PostgreSQL"],
    [["⛰️", "Hiking the Bavarian Forest"], ["♟️", "Chess"], ["🍳", "Cooking"]],
    "Once fixed a production bug from the train between Passau and Regensburg.",
    ["Code review circle", "Cloud workshop", "DevFest stage", "Infra whiteboard"],
  ],
  "sophia-lindner": [
    ["Next.js", "TypeScript", "React", "Tailwind CSS", "Figma"],
    [["🎨", "Illustration"], ["🏊", "Swimming"], ["🎧", "Lo-fi playlists"]],
    "Can name every Tailwind spacing step from memory.",
    ["UI jam session", "Website sprint"],
  ],
  "lukas-wagner": [
    ["Python", "Gemini API", "LangChain", "JAX", "Docker"],
    [["🎲", "Board games"], ["🏃", "Running"], ["📷", "Film photography"]],
    "Built a RAG bot that answers questions about the Mensa menu.",
    ["Gemini hackathon", "Poster session", "Late-night debugging"],
  ],
  "felix-bauer": [
    ["Docker", "GitHub Actions", "GCP", "Bash", "Terraform"],
    [["🚵", "Mountain biking"], ["🎸", "Guitar"]],
    "His CI pipeline has a 100-day green streak.",
    ["Git fundamentals workshop", "Server room tour"],
  ],
  "annika-fischer": [
    ["Notion", "Google Sheets", "Canva", "Looker Studio"],
    [["✈️", "Travel"], ["🎤", "Public speaking"], ["🧘", "Yoga"]],
    "Booked a coach to Google Munich in under four minutes.",
    ["Google Munich trip", "Sponsor dinner", "Hackathon opening", "Networking night"],
  ],
  "tim-schneider": [
    ["OBS Studio", "Raspberry Pi", "Arduino", "Google Workspace"],
    [["🔧", "Electronics tinkering"], ["⚽", "Football"]],
    "Knows every power outlet in the IM building.",
    ["Livestream desk", "Workshop setup"],
  ],
  "carla-richter": [
    ["Notion", "Google Slides", "HubSpot"],
    [["🎻", "Violin"], ["🌍", "Languages"], ["🍝", "Cooking for friends"]],
    "Speaks four languages, including fluent Bavarian.",
    ["CV clinic", "Founder talk"],
  ],
  "leon-schmidt": [
    ["Premiere Pro", "After Effects", "Figma", "Canva"],
    [["🎬", "Short films"], ["🛹", "Skateboarding"], ["💿", "Vinyl"]],
    "Every chapter reel is cut to exactly 30 seconds.",
    ["Reel shoot", "Brand workshop", "Event aftermovie"],
  ],
  "maya-hoffmann": [
    ["Figma", "Illustrator", "Canva", "Notion"],
    [["✏️", "Sketching"], ["🪴", "Plants"], ["📱", "Instagram stories"]],
    "Designed the chapter sticker that lives on half the campus laptops.",
    ["Poster wall", "Sticker drop", "Design critique"],
  ],
  "niklas-wolf": [
    ["Lightroom", "DaVinci Resolve", "Sony Alpha"],
    [["📷", "Street photography"], ["🛶", "Kayaking on the Inn"], ["☕", "Coffee"]],
    "Has shot over 10,000 photos for the chapter.",
    ["Golden hour on the Inn", "Hackathon night", "Workshop candid", "Group photo"],
  ],
  "hannah-becker": [
    ["Legal-tech tooling", "Notion", "Python (basics)"],
    [["📖", "Crime novels"], ["🎾", "Tennis"], ["🗣️", "Debating"]],
    "Can summarise the EU AI Act in a single post.",
    ["AI & Law panel", "Bylaws workshop"],
  ],
  "jonas-meier": [
    ["WhatsApp Communities", "Discord", "Google Forms", "Notion"],
    [["☕", "Coffee & Tech host"], ["🎳", "Bowling"], ["👾", "Retro games"]],
    "Remembers the name of every new member.",
    ["Coffee & Tech meetup", "Welcome evening", "Board game night"],
  ],
  "laura-kraemer": [
    ["GDPR tooling", "OSS licences", "Notion"],
    [["🧩", "Puzzles"], ["🏔️", "Skiing"]],
    "Wrote the chapter privacy notice in plain language.",
    ["Privacy-by-design talk"],
  ],
};

// Stand-in scene photos, in the same order the mock uses them.
const scenes = [
  "1515187029135-18ee286d815b",
  "1531482615713-2afd69097998",
  "1528605248644-14dd04022da1",
  "1572021335469-31706a17aaef",
  "1522071820081-009f0129c71c",
  "1517245386807-bb43f82c33c4",
  "1522202176988-66273c2fd55f",
  "1543269865-cbf427effbad",
  "1529156069898-49953e39b3ac",
  "1517048676732-d65bc937f952",
  "1556761175-5973dc0f32e7",
  "1531403009284-440f080d1e12",
];

const same = (text: string): Localized => ({ en: text, de: text });
const stock = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export function withPreviewProfiles(members: TeamMember[]): TeamMember[] {
  const order = Object.keys(samples);

  return members.map((member) => {
    const sample = samples[member.slug];
    const profile = member.profile;
    // Real extra content always wins over samples.
    if (!sample || profile?.techStack || profile?.hobbies || profile?.funFact || profile?.gallery) return member;

    const [techStack, hobbies, funFact, captions] = sample;
    const base = order.indexOf(member.slug) * 3;
    const gallery = [captions[0], captions[1] ?? "Team moment", captions[2] ?? "Off campus"].map((caption, i) => ({
      src: stock(scenes[(base + i) % scenes.length]),
      caption: same(caption),
    }));

    return {
      ...member,
      profile: {
        ...profile,
        techStack,
        hobbies: hobbies.map(([icon, label]) => ({ icon, label: same(label) })),
        funFact: same(funFact),
        gallery,
      },
    };
  });
}
