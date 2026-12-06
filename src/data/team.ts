import { Team, TeamMember } from "@/types";

export const teamsData: Team[] = [
  {
    id: "executive",
    slug: "executive",
    name: "Executive Leadership",
    description: "Overall vision, university liaison, strategic steering, and chapter governance.",
    accentColor: "#4285F4", // Google Blue
    order: 0,
  },
  {
    id: "tech",
    slug: "technical-software",
    name: "Technical & Software Team",
    description: "Architects of the chapter's digital tools, open-source repositories, workshop curricula, and code review circles.",
    accentColor: "#4285F4", // Google Blue
    order: 1,
  },
  {
    id: "events",
    slug: "events-partnerships",
    name: "Events & Partnerships Team",
    description: "Driving flagship hackathons, tech trips to Google Munich, guest keynotes, and sponsor relations.",
    accentColor: "#EA4335", // Google Red
    order: 2,
  },
  {
    id: "marketing",
    slug: "social-media-marketing",
    name: "Social Media & Marketing Team",
    description: "Storytellers, visual designers, and content strategists building campus awareness and brand presence.",
    accentColor: "#FBBC04", // Google Yellow
    order: 3,
  },
  {
    id: "community-law",
    slug: "community-law-operations",
    name: "Community, Law & Operations Team",
    description: "Bridging technical execution with GDPR compliance, chapter bylaws, diversity initiatives, and member rapport.",
    accentColor: "#34A853", // Google Green
    order: 4,
  },
];

export const teamMembersData: TeamMember[] = [
  // Executive Leadership
  {
    id: "lead-1",
    slug: "serhat-kumas",
    name: "Serhat Kumaş",
    role: { en: "GDG on Campus Lead", de: "GDG on Campus Lead" },
    isLead: true,
    isExecutive: true,
    teamId: "executive",
    major: { en: "M.Sc. Computer Science", de: "M.Sc. Informatik" },
    profile: {
      bioLong: {
        en: "Passionate about empowering students to build real products. Bridging university research with modern developer ecosystems.",
        de: "Begeistert davon, Studierende zu befähigen, echte Produkte zu bauen. Verbindet universitäre Forschung mit modernen Entwickler-Ökosystemen.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/serhatkumas/",
      instagram: "https://www.instagram.com/serhatkumas/",
      github: "https://github.com/serhatkumas",
    },
    order: 1,
  },
  {
    id: "vice-lead-1",
    slug: "elena-weber",
    name: "Elena Weber",
    role: { en: "GDG Vice Lead & Operations", de: "GDG Vice Lead & Organisation" },
    isLead: true,
    isExecutive: true,
    teamId: "executive",
    major: { en: "M.Sc. AI Engineering", de: "M.Sc. AI Engineering" },
    profile: {
      bioLong: {
        en: "Focused on interdisciplinary team orchestration, applied machine learning projects, and scaling campus-wide student engagement.",
        de: "Schwerpunkt auf interdisziplinärer Teamkoordination, angewandten Machine-Learning-Projekten und dem Ausbau der campusweiten studentischen Beteiligung.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/elena-weber-passau/",
      instagram: "https://www.instagram.com/elena_weber/",
      github: "https://github.com/elenaweber",
    },
    order: 2,
  },

  // 1. Technical & Software Team
  {
    id: "tech-lead",
    slug: "maximilian-brunner",
    name: "Maximilian Brunner",
    role: { en: "Technical Lead", de: "Technische Leitung" },
    isLead: true,
    isExecutive: false,
    teamId: "tech",
    major: { en: "M.Sc. Computer Science", de: "M.Sc. Informatik" },
    profile: {
      bioLong: {
        en: "Cloud & distributed systems enthusiast. Leads developer workshops, code review circles, and chapter internal infrastructure.",
        de: "Begeistert von Cloud und verteilten Systemen. Leitet Entwickler-Workshops, Code-Review-Runden und die interne Infrastruktur des Chapters.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/maximilian-brunner/",
      instagram: "https://www.instagram.com/max.brunner/",
      github: "https://github.com/maxbrunner-tech",
    },
    order: 1,
  },
  {
    id: "tech-member-1",
    slug: "sophia-lindner",
    name: "Sophia Lindner",
    role: { en: "Full-Stack Developer", de: "Full-Stack-Entwicklung" },
    isLead: false,
    isExecutive: false,
    teamId: "tech",
    major: { en: "B.Sc. Internet Computing", de: "B.Sc. Internet Computing" },
    profile: {
      bioLong: {
        en: "Next.js, TypeScript, and UI engineering builder. Passionate about creating seamless user experiences for chapter web tools.",
        de: "Baut mit Next.js, TypeScript und UI-Engineering. Setzt sich für reibungslose Nutzererlebnisse in den Web-Tools des Chapters ein.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/sophia-lindner/",
      instagram: "https://www.instagram.com/sophia.codes/",
      github: "https://github.com/sophialindner",
    },
    order: 2,
  },
  {
    id: "tech-member-2",
    slug: "lukas-wagner",
    name: "Lukas Wagner",
    role: { en: "AI & ML Specialist", de: "KI- & ML-Spezialisierung" },
    isLead: false,
    isExecutive: false,
    teamId: "tech",
    major: { en: "M.Sc. AI Engineering", de: "M.Sc. AI Engineering" },
    profile: {
      bioLong: {
        en: "Researching multimodal LLMs and RAG pipelines. Coordinates the chapter's Gemini API hackathon challenges.",
        de: "Forscht zu multimodalen LLMs und RAG-Pipelines. Koordiniert die Gemini-API-Hackathon-Challenges des Chapters.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/lukas-wagner-ai/",
      instagram: "https://www.instagram.com/lukas.wagner/",
      github: "https://github.com/lukaswagner",
    },
    order: 3,
  },
  {
    id: "tech-member-3",
    slug: "felix-bauer",
    name: "Felix Bauer",
    role: { en: "DevOps & Cloud Engineer", de: "DevOps- & Cloud-Engineering" },
    isLead: false,
    isExecutive: false,
    teamId: "tech",
    major: { en: "B.Sc. Computer Science", de: "B.Sc. Informatik" },
    profile: {
      bioLong: {
        en: "Containerization, CI/CD pipelines, and Google Cloud Platform automation. Mentors junior students in Git fundamentals.",
        de: "Containerisierung, CI/CD-Pipelines und Automatisierung auf der Google Cloud Platform. Betreut jüngere Studierende bei Git-Grundlagen.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/felix-bauer-dev/",
      instagram: "https://www.instagram.com/felix.cloud/",
      github: "https://github.com/felixbauer",
    },
    order: 4,
  },

  // 2. Events & Partnerships Team
  {
    id: "events-lead",
    slug: "annika-fischer",
    name: "Annika Fischer",
    role: { en: "Events & Partnerships Lead", de: "Leitung Events & Partnerschaften" },
    isLead: true,
    isExecutive: false,
    teamId: "events",
    major: { en: "B.Sc. Business Administration & Economics", de: "B.Sc. Betriebswirtschaftslehre & Volkswirtschaftslehre" },
    profile: {
      bioLong: {
        en: "Orchestrating large-scale student conferences, corporate networking trips to Google Munich, and hackathon sponsorships.",
        de: "Organisiert große Studierendenkonferenzen, Networking-Fahrten zu Google München und Hackathon-Sponsoring.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/annika-fischer-events/",
      instagram: "https://www.instagram.com/annika.events/",
    },
    order: 1,
  },
  {
    id: "events-member-1",
    slug: "tim-schneider",
    name: "Tim Schneider",
    role: { en: "Event Logistics Coordinator", de: "Eventlogistik-Koordination" },
    isLead: false,
    isExecutive: false,
    teamId: "events",
    major: { en: "B.Sc. Computer Science", de: "B.Sc. Informatik" },
    profile: {
      bioLong: {
        en: "Handles venue management in the IM building, live streaming, catering, and interactive hardware setups for workshops.",
        de: "Kümmert sich um Raumplanung im IM-Gebäude, Livestreaming, Catering und interaktive Hardware-Setups für Workshops.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/tim-schneider-passau/",
      instagram: "https://www.instagram.com/tim.schneider/",
    },
    order: 2,
  },
  {
    id: "events-member-2",
    slug: "carla-richter",
    name: "Carla Richter",
    role: { en: "Industry Relations Officer", de: "Industriekontakte" },
    isLead: false,
    isExecutive: false,
    teamId: "events",
    major: { en: "M.A. Governance & Public Policy", de: "M.A. Governance & Public Policy" },
    profile: {
      bioLong: {
        en: "Coordinates tech company outreach, CV clinics, and startup founder tech talks across Bavaria and Upper Austria.",
        de: "Koordiniert den Kontakt zu Tech-Unternehmen, Lebenslauf-Checks und Tech-Talks von Gründerinnen und Gründern aus Bayern und Oberösterreich.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/carla-richter/",
      instagram: "https://www.instagram.com/carla.richter/",
    },
    order: 3,
  },

  // 3. Social Media & Marketing Team
  {
    id: "marketing-lead",
    slug: "leon-schmidt",
    name: "Leon Schmidt",
    role: { en: "Marketing & Brand Lead", de: "Leitung Marketing & Marke" },
    isLead: true,
    isExecutive: false,
    teamId: "marketing",
    major: { en: "B.A. Media and Communication", de: "B.A. Medien und Kommunikation" },
    profile: {
      bioLong: {
        en: "Visual brand storyteller. Oversees video production, social reels, typography standards, and newsletter dissemination.",
        de: "Erzählt die Marke visuell. Verantwortet Videoproduktion, Social Reels, Typografie-Standards und den Newsletter.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/leon-schmidt-media/",
      instagram: "https://www.instagram.com/leon.creative/",
    },
    order: 1,
  },
  {
    id: "marketing-member-1",
    slug: "maya-hoffmann",
    name: "Maya Hoffmann",
    role: { en: "Content Creator & Designer", de: "Content Creation & Design" },
    isLead: false,
    isExecutive: false,
    teamId: "marketing",
    major: { en: "B.A. Media and Communication", de: "B.A. Medien und Kommunikation" },
    profile: {
      bioLong: {
        en: "Passionate about Figma UI designs, event posters, and student spotlight storytelling on Instagram and LinkedIn.",
        de: "Begeistert von Figma-UI-Designs, Eventplakaten und Studierendenporträts auf Instagram und LinkedIn.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/maya-hoffmann-design/",
      instagram: "https://www.instagram.com/maya.creates/",
    },
    order: 2,
  },
  {
    id: "marketing-member-2",
    slug: "niklas-wolf",
    name: "Niklas Wolf",
    role: { en: "Photographer & Video Editor", de: "Fotografie & Videoschnitt" },
    isLead: false,
    isExecutive: false,
    teamId: "marketing",
    major: { en: "B.Sc. Internet Computing", de: "B.Sc. Internet Computing" },
    profile: {
      bioLong: {
        en: "Capturing the raw energy of hackathons, workshop moments, and community vibes along the Inn river.",
        de: "Fängt die Energie von Hackathons, Workshop-Momente und die Community-Stimmung am Inn ein.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/niklas-wolf-media/",
      instagram: "https://www.instagram.com/niklas.lens/",
    },
    order: 3,
  },

  // 4. Community, Law & Operations Team
  {
    id: "community-law-lead",
    slug: "hannah-becker",
    name: "Hannah Becker",
    role: { en: "Community & Legal Lead", de: "Leitung Community & Recht" },
    isLead: true,
    isExecutive: false,
    teamId: "community-law",
    major: { en: "State Exam (Law) / Legal Tech Specialization", de: "Staatsexamen (Rechtswissenschaft) / Schwerpunkt Legal Tech" },
    profile: {
      bioLong: {
        en: "Pioneering the intersection of algorithmic governance, EU AI Act compliance, and university community bylaws.",
        de: "Arbeitet an der Schnittstelle von algorithmischer Governance, Compliance mit der KI-Verordnung der EU und den Satzungen der Hochschulgemeinschaft.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/hannah-becker-law/",
      instagram: "https://www.instagram.com/hannah.legaltech/",
    },
    order: 1,
  },
  {
    id: "community-member-1",
    slug: "jonas-meier",
    name: "Jonas Meier",
    role: { en: "Community Manager", de: "Community Management" },
    isLead: false,
    isExecutive: false,
    teamId: "community-law",
    major: { en: "B.Sc. Business Informatics", de: "B.Sc. Wirtschaftsinformatik" },
    profile: {
      bioLong: {
        en: "Welcomes new members, facilitates WhatsApp subgroups, and organizes bi-weekly Coffee & Tech meetups at the Nikolakloster.",
        de: "Begrüßt neue Mitglieder, betreut die WhatsApp-Untergruppen und organisiert zweiwöchentliche Coffee-&-Tech-Treffen im Nikolakloster.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/jonas-meier-passau/",
      instagram: "https://www.instagram.com/jonas.techlife/",
    },
    order: 2,
  },
  {
    id: "community-member-2",
    slug: "laura-kraemer",
    name: "Laura Krämer",
    role: { en: "GDPR & AI Ethics Advisor", de: "Beratung DSGVO & KI-Ethik" },
    isLead: false,
    isExecutive: false,
    teamId: "community-law",
    major: { en: "LL.B. Legal Tech", de: "LL.B. Legal Tech" },
    profile: {
      bioLong: {
        en: "Advises student dev teams on privacy-by-design, data processing agreements, and open-source licensing.",
        de: "Berät studentische Entwicklerteams zu Privacy by Design, Auftragsverarbeitungsverträgen und Open-Source-Lizenzen.",
      },
    },
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    socials: {
      linkedin: "https://www.linkedin.com/in/laura-kraemer-legal/",
      instagram: "https://www.instagram.com/laura.law.tech/",
    },
    order: 3,
  },
];
