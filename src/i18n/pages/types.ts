import type { EventCategory, EventStatus } from "@/types";

export interface EventOverlay {
  title: string;
  summary: string;
  description: string;
  location?: string;
  room?: string;
  agenda?: { time?: string; title: string }[];
  prerequisites?: string[];
  speakers?: { role?: string; organization?: string }[];
}

export interface PageTranslations {
  common: {
    copyEmail: string;
    copyEmailTitle: string;
    copied: string;
    toggleMenu: string;
    switchToLight: string;
    switchToDark: string;
    addEventToCalendar: string;
    locationLabel: string;
    moreDetails: string;
    member: string;
    members: string;
  };
  eventsPage: {
    tag: string;
    title: string;
    subtitle: string;
    upcoming: string;
    past: string;
    searchPlaceholder: string;
    noEventsTitle: string;
    noEventsText: string;
    clearFilters: string;
    all: string;
    categories: Record<EventCategory, string>;
  };
  eventDetail: {
    backToAll: string;
    about: string;
    agenda: string;
    speakers: string;
    photoGallery: string;
    photoAlt: string;
    logistics: string;
    dateTime: string;
    location: string;
    host: string;
    register: string;
    addToGoogleCalendar: string;
    prerequisites: string;
    statuses: Record<EventStatus, string>;
  };
  galleryPage: {
    tag: string;
    title: string;
    subtitle: string;
    all: string;
    categories: Record<string, string>;
    clickToExpand: string;
    lightbox: {
      modalLabel: string;
      close: string;
      previous: string;
      next: string;
      viewEvent: string;
    };
  };
  teamPage: {
    tag: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    allTeams: string;
    filterByTeam: string;
    executiveBoard: string;
    executiveTitle: string;
    executiveSubtitle: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    teamDescriptions: Record<string, string>;
  };
  contactPage: {
    tag: string;
    title: string;
    subtitle: string;
    whatsapp: { badge: string; title: string; text: string; cta: string };
    bevy: { badge: string; title: string; text: string; cta: string };
    linkedin: { badge: string; title: string; text: string; cta: string };
    instagram: { badge: string; title: string; text: string; cta: string };
    github: { badge: string; title: string; text: string; cta: string };
    email: { title: string; text: string };
    campus: {
      title: string;
      venuesLabel: string;
      venues: string;
      socialLabel: string;
      social: string;
      mapsCta: string;
    };
  };
  contactForm: {
    title: string;
    subtitle: string;
    tabs: { general: string; team: string; talk: string };
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    studyProgram: string;
    studyProgramPlaceholder: string;
    message: string;
    placeholders: { general: string; team: string; talk: string };
    send: string;
    sending: string;
    success: string;
    submitFailed: string;
    networkError: string;
    validation: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
  };
  partnersPage: {
    tag: string;
    title: string;
    subtitle: string;
    collaborateTitle: string;
    collaborateSubtitle: string;
    industryTitle: string;
    universityTitle: string;
    tiers: { Platinum: string; Gold: string; Academic: string; Community: string };
    visitWebsite: string;
    logoAlt: string;
  };
  partnerForm: {
    title: string;
    subtitle: string;
    organizationName: string;
    organizationNamePlaceholder: string;
    organizationType: string;
    types: { company: string; student_group: string; university: string };
    contactPerson: string;
    contactPlaceholder: string;
    officialEmail: string;
    officialEmailPlaceholder: string;
    interest: string;
    interests: { value: string; label: string }[];
    details: string;
    detailsPlaceholder: string;
    send: string;
    sending: string;
    success: string;
    submitFailed: string;
    networkError: string;
    validation: {
      organization: string;
      contact: string;
      email: string;
      interest: string;
      message: string;
    };
  };
  dashboard: {
    tag: string;
    title: string;
    subtitle: string;
    member: {
      eyebrow: string;
      title: string;
      text: string;
      items: [string, string, string];
      whatsapp: string;
      github: string;
    };
    leads: {
      badge: string;
      eyebrow: string;
      title: string;
      text: string;
      items: [string, string, string];
      signIn: string;
      note: string;
    };
    partners: {
      eyebrow: string;
      title: string;
      text: string;
      items: [string, string, string];
      cta: string;
      inquiries: string;
    };
  };
  data: {
    events: Record<string, EventOverlay>;
    partners: Record<string, { description: string; collaborationType: string }>;
    collaboration: Record<string, { title: string; description: string }>;
    gallery: Record<string, { alt: string; caption: string; date: string }>;
  };
}
