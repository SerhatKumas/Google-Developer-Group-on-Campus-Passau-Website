import { Translations } from "../types";
import { enPages } from "../pages/en";

export const en: Translations = {
  ...enPages,
  team: {
    lead: "Lead",
    breadcrumb: "Breadcrumb",
    breadcrumbRoot: "Team",
    flipCard: "Flip card",
    showFront: "Show front",
    viewProfile: "View profile",
    fullProfile: "About me",
    techStack: "Tech stack",
    hobbies: "Hobbies",
    funFact: "Fun fact",
    moreProfiles: "More profiles",
    previous: "Previous",
    next: "Next",
    backToTeam: "Back to team",
    photoOf: "Photo of {name}",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    showPhoto: "Show photo {n} of {total}",
    playSlideshow: "Play slideshow",
    pauseSlideshow: "Pause slideshow",
    socialOn: "{name} on {network}",
    teams: {
      executive: "Executive Leadership",
      tech: "Technical & Software Team",
      events: "Events & Partnerships Team",
      marketing: "Social Media & Marketing Team",
      "community-law": "Community, Law & Operations Team",
    },
  },
  nav: {
    home: "Home",
    team: "Team",
    events: "Events",
    partners: "Partners",
    gallery: "Gallery",
    contact: "Join Us",
    joinUs: "Join Us",
    memberDashboard: "Member Dashboard",
    joinCommunity: "Member Dashboard",
    joinWhatsApp: "Join WhatsApp Hub",
    officialBevy: "Official GDG Chapter Page",
    campusTag: "Passau",
  },
  hero: {
    chapterTagline: "on Campus",
    subtitle:
      "The premier student engineering & interdisciplinary network bridging Computer Science, AI, and Technical Law.",
    innovate: "Innovate.",
    bridge: "Bridge.",
    build: "Build.",
    campusBadge: "University of Passau • Lower Bavaria",
    andWord: "and ",
    leadDescription: {
      part1:
        "The premier technical & interdisciplinary network at the University of Passau. We bring together builders in",
      cs: "Computer Science",
      ai: "AI Engineering",
      law: "Technical Law",
      part2: "to transform bold concepts into production-grade applications.",
    },
    joinCta: "Join the Community",
    exploreEventsCta: "Explore Upcoming Events",
    memberCount: "250+ Passau students",
    memberCountSub: "building together",
    scrollToExplore: "Scroll to Explore",
    bentoHackathonTag: "Civic Hackathon",
    bentoHackathonTitle: "Code for Passau 2026",
    bentoHackathonSub: "48-hour student build sprints",
    bentoMentorshipTag: "Peer-to-Peer Mentorship",
    bentoMentorshipTitle: "Master's Mentors • Bachelor's Builders",
    bentoMentorshipSub: "Pairing talent across all semesters",
  },
  stats: {
    activeMembers: "Active Members",
    events: "Events & Workshops",
    coreTeams: "Core Leadership Teams",
    partners: "Partner Organizations",
  },
  pillars: {
    sectionTag: "Core Architecture",
    sectionTitle: "Built on 6 Interdisciplinary Pillars",
    sectionSubtitle:
      "Designed to accelerate every member's technical proficiency, leadership capabilities, and career readiness at the University of Passau.",
    items: [
      {
        id: "mentorship",
        title: "Tiered Peer-to-Peer Mentorship",
        tagline: "Bridging Bachelor's & Master's",
        description:
          "Master's students mentor Bachelor's students through direct project pairings, code reviews, and thesis/study guidance, creating continuous knowledge transfer across cohorts.",
      },
      {
        id: "synergy",
        title: "Interdisciplinary Synergy",
        tagline: "Tech meets Law & Business",
        description:
          "Passau's unique blend of Computer Science, AI Engineering, and Technical Law (Rechtsinformatik/GDPR) united to transform abstract legal-business ideas into compliant, production-grade applications.",
      },
      {
        id: "creation",
        title: "Tangible Product Creation",
        tagline: "From Concepts to Deployment",
        description:
          "We build real things. Hackathons, 48-hour build weekends, internal tooling, and startup prototyping incubators that yield deployable GitHub repos instead of slide decks.",
      },
      {
        id: "industry",
        title: "Professional Industry Readiness",
        tagline: "Graduate 1–2 Steps Ahead",
        description:
          "Google Munich tech trips, senior developer Q&As, CV clinics, and mock algorithmic/behavioral interviews that pave direct pathways into tier-one engineering and research roles.",
      },
      {
        id: "community",
        title: "Mutual Support & Community Rapport",
        tagline: "More Than Just Code",
        description:
          "Open-air Inn river mixers, Bavarian Biergarten tech talks, Show & Tell nights, and relaxed coffee hours that forge lifelong friendships and co-founder relationships.",
      },
      {
        id: "excellence",
        title: "Collaborative Technical Excellence",
        tagline: "Quality-First Craftsmanship",
        description:
          "Bi-weekly Code Review Circles, open-source contribution sprints, and deep-dive technical explorations across Cloud, Gemini AI, Web3, and Systems Architecture.",
      },
    ],
  },
  events: {
    statusOpen: "Open for Registration",
    statusLimited: "Spots Limited",
    statusCompleted: "Completed & Recapped",
    viewDetails: "Event Details",
    viewRecap: "View Recap & Photos",
    addToCalendar: "Add to Calendar",
    googleCalendar: "Google Calendar",
    appleOutlook: "Apple / Outlook (.ics)",
  },
  featuredEvents: {
    sectionTag: "Upcoming Sessions",
    sectionTitle: "Upcoming Workshops & Community Meetups",
    sectionSubtitle:
      "Hands-on coding bootcamps, speaker panels, and informal networking mixers designed for students of all skill levels.",
    viewAllCta: "View All Events & Calendar",
    noUpcoming: "No upcoming events scheduled at this moment. Check back soon or join our WhatsApp hub!",
  },
  communityMoments: {
    sectionTag: "Campus Life",
    sectionTitle: "Community Moments in Lower Bavaria",
    sectionSubtitle:
      "From late-night hackathons and cloud workshops to summer Inn river mixers — here's what building in Passau feels like.",
    viewGalleryCta: "Explore Full Community Gallery",
  },
  initiatives: {
    sectionTag: "What We Build",
    sectionTitle: "Active Chapter Initiatives",
    sectionSubtitle:
      "Real software projects built and maintained by Passau student teams for our university and regional tech ecosystem.",
    statusActive: "Active Build",
    statusBeta: "Beta Release",
    viewProject: "View Project Details",
    items: [
      {
        id: "internal-cms",
        title: "Chapter Management CMS & Portal",
        tagline: "Role-Based Operating System for GDG Passau",
        description:
          "A Next.js & TypeScript internal platform streamlining member check-ins, event RSVP queues, speaker logistics, and digital certificate generation.",
        status: "Active",
        linkText: "View Open Repository",
      },
      {
        id: "tech-newspaper",
        title: "Passau Student Tech Chronicle",
        tagline: "Bi-Monthly Student Engineering Blog",
        description:
          "Curated publication featuring deep dives from university students into AI papers, EU AI Act interpretations, web architecture breakdowns, and campus project post-mortems.",
        status: "Active",
        linkText: "Read Latest Edition",
      },
      {
        id: "legaltech-sandbox",
        title: "LegalTech & GDPR Sandbox",
        tagline: "Compliance-First Architecture Starter Kits",
        description:
          "Open-source starter templates for Bavarian student founders ensuring their databases, auth flows, and LLM telemetry strictly satisfy GDPR and the EU AI Act by default.",
        status: "Beta",
        linkText: "Explore Templates",
      },
      {
        id: "open-source-incubator",
        title: "Three-River Open Source Incubator",
        tagline: "Ship Deployable Code for the Passau Community",
        description:
          "Connecting local NGOs, student initiatives, and university faculty with student engineering squads to build and maintain open-source public goods.",
        status: "Planning",
        linkText: "Propose a Project",
      },
    ],
  },
  partners: {
    sectionTag: "Industry & Campus",
    sectionTitle: "Supported by Industry & University Networks",
    sectionSubtitle:
      "Collaborating with tech leaders and campus departments to bring world-class opportunities to Passau students.",
    marqueeTag: "Campus & Industry Network",
    marqueeTitle: "Collaborating with Leading Industry & University Partners",
    partnerWithUsCta: "Partner With Us",
  },
  faq: {
    sectionTag: "Common Inquiries",
    sectionTitle: "Frequently Asked Questions",
    sectionSubtitle:
      "Everything you need to know about joining GDG on Campus Passau, events, prerequisites, and getting involved.",
    ctaBoxTitle: "Ready to Build, Lead & Innovate?",
    ctaBoxSubtitle:
      "Join 250+ University of Passau students in our official community groups. Free membership, open to all study disciplines.",
    ctaBoxButton: "Join WhatsApp Community",
    ctaBoxContact: "Contact Chapter Organizers",
    items: [
      {
        id: "faq-1",
        question: "Do I need to be a Computer Science major to join GDG on Campus Passau?",
        answer:
          "Absolutely not! One of our 6 core pillars is Interdisciplinary Synergy. While we have many Computer Science and AI Engineering students, our members include students from Law (Rechtsinformatik/Legal Tech), Business Administration, Media & Communication, and Mathematics. Any student at the University of Passau with a curiosity for technology, digital products, or leadership is warmly welcome.",
      },
      {
        id: "faq-2",
        question: "Is membership free?",
        answer:
          "Yes, 100% free! GDG on Campus Passau is a voluntary, non-profit student initiative supported by Google for Developers. All our workshops, hackathons, open-air mixers, and mentoring sessions are completely free of charge for University of Passau students.",
      },
      {
        id: "faq-3",
        question: "How can I join one of the 4 Core Leadership Teams?",
        answer:
          "We recruit passionate builders at the beginning of each semester (and on a rolling basis for specialized roles). You can apply through our Join Us page by selecting 'Join a Core Team', or approach any of our Team Leads during an event. We look for motivation, consistency, and a desire to learn rather than an intimidating CV.",
      },
      {
        id: "faq-4",
        question: "How does the Tiered Peer-to-Peer Mentorship program work?",
        answer:
          "We match senior Master's students (e.g. M.Sc. Computer Science or M.Sc. AI Engineering) with Bachelor's students for guided project builds, technical interview preparation, and code reviews. Mentors provide 1-on-1 feedback, helping juniors avoid common pitfalls and gain production-level confidence early.",
      },
      {
        id: "faq-5",
        question: "What is the relationship between GDG on Campus and Google?",
        answer:
          "GDG on Campus (Google Developer Groups on Campus) is a global university program powered by Google for Developers. We operate independently as a student-led university chapter, while receiving direct curriculum access, technical resources, cloud credits, and event support from Google.",
      },
      {
        id: "faq-6",
        question: "How can I stay up-to-date on upcoming events and workshops?",
        answer:
          "The fastest way is our official WhatsApp Community Group, where we post instant reminders, room changes, and registration drops. You can also join our official Bevy chapter page and follow our Instagram (@passaugdgoc) and LinkedIn.",
      },
    ],
  },
  footer: {
    description:
      "The premier technical and interdisciplinary student network at the University of Passau. Bridging engineering, AI, and technical law to transform ideas into working prototypes.",
    campusSub: "University of Passau • Bavaria, Germany",
    builtWithPassion: "Built with passion by Passau students.",
    initiatives: [
      { title: "Peer Mentorship", subtitle: "Master's to Bachelor's pairs" },
      { title: "Civic Hackathons", subtitle: "Code for Passau 2026" },
      { title: "Tech-Law Synergy", subtitle: "GDPR & AI Ethics Audits" },
      { title: "Google Tech Trips", subtitle: "Google Munich GSEC Visits" },
    ],
    navigationHeader: "Explore",
    initiativesHeader: "Initiatives",
    hubHeader: "Campus Hub",
    legalHeader: "Legal & Privacy",
    rightsReserved: "All rights reserved. Proprietary chapter website.",
    studentNotice:
      "Google Developer Group on Campus Passau is an independent, voluntary student organization affiliated with the global Google for Developers community program at the University of Passau.",
    privacy: "Privacy Policy",
    impressum: "Impressum (Legal Notice)",
    contact: "Contact Organizers",
  },
};
