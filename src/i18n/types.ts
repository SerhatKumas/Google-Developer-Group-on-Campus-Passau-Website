import type { TeamId } from "@/types";
import type { PageTranslations } from "./pages/types";

export type Locale = "en" | "de";

export interface Translations extends PageTranslations {
  team: {
    lead: string;
    breadcrumb: string;
    breadcrumbRoot: string;
    flipCard: string;
    showFront: string;
    viewProfile: string;
    fullProfile: string;
    techStack: string;
    hobbies: string;
    funFact: string;
    moreProfiles: string;
    previous: string;
    next: string;
    backToTeam: string;
    photoOf: string;
    previousPhoto: string;
    nextPhoto: string;
    showPhoto: string;
    playSlideshow: string;
    pauseSlideshow: string;
    socialOn: string;
    teams: Record<TeamId, string>;
  };
  nav: {
    home: string;
    team: string;
    events: string;
    partners: string;
    gallery: string;
    contact: string;
    joinUs: string;
    memberDashboard: string;
    joinCommunity: string;
    joinWhatsApp: string;
    officialBevy: string;
    campusTag: string;
  };
  hero: {
    chapterTagline: string;
    subtitle: string;
    innovate: string;
    bridge: string;
    build: string;
    campusBadge: string;
    andWord: string;
    leadDescription: {
      part1: string;
      cs: string;
      ai: string;
      law: string;
      part2: string;
    };
    joinCta: string;
    exploreEventsCta: string;
    memberCount: string;
    memberCountSub: string;
    scrollToExplore: string;
    bentoHackathonTag: string;
    bentoHackathonTitle: string;
    bentoHackathonSub: string;
    bentoMentorshipTag: string;
    bentoMentorshipTitle: string;
    bentoMentorshipSub: string;
  };
  stats: {
    activeMembers: string;
    events: string;
    coreTeams: string;
    partners: string;
  };
  pillars: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      id: string;
      title: string;
      tagline: string;
      description: string;
    }[];
  };
  events: {
    statusOpen: string;
    statusLimited: string;
    statusCompleted: string;
    viewDetails: string;
    viewRecap: string;
    addToCalendar: string;
    googleCalendar: string;
    appleOutlook: string;
  };
  featuredEvents: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    viewAllCta: string;
    noUpcoming: string;
  };
  communityMoments: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    viewGalleryCta: string;
  };
  initiatives: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    statusActive: string;
    statusBeta: string;
    viewProject: string;
    items: {
      id: string;
      title: string;
      tagline: string;
      description: string;
      status: string;
      linkText: string;
    }[];
  };
  partners: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    marqueeTag: string;
    marqueeTitle: string;
    partnerWithUsCta: string;
  };
  faq: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    ctaBoxTitle: string;
    ctaBoxSubtitle: string;
    ctaBoxButton: string;
    ctaBoxContact: string;
    items: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
  footer: {
    description: string;
    campusSub: string;
    builtWithPassion: string;
    initiatives: {
      title: string;
      subtitle: string;
    }[];
    navigationHeader: string;
    initiativesHeader: string;
    hubHeader: string;
    legalHeader: string;
    rightsReserved: string;
    studentNotice: string;
    privacy: string;
    impressum: string;
    contact: string;
  };
}
