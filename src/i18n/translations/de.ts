import { Translations } from "../types";
import { dePages } from "../pages/de";

export const de: Translations = {
  ...dePages,
  team: {
    lead: "Leitung",
    breadcrumb: "Brotkrumennavigation",
    breadcrumbRoot: "Team",
    flipCard: "Karte umdrehen",
    showFront: "Vorderseite zeigen",
    viewProfile: "Profil ansehen",
    fullProfile: "Über mich",
    techStack: "Tech-Stack",
    hobbies: "Hobbys",
    funFact: "Fun Fact",
    moreProfiles: "Weitere Profile",
    previous: "Zurück",
    next: "Weiter",
    backToTeam: "Zurück zum Team",
    photoOf: "Foto von {name}",
    previousPhoto: "Vorheriges Foto",
    nextPhoto: "Nächstes Foto",
    showPhoto: "Foto {n} von {total} zeigen",
    playSlideshow: "Diashow abspielen",
    pauseSlideshow: "Diashow pausieren",
    socialOn: "{name} auf {network}",
    teams: {
      executive: "Vorstand",
      tech: "Team Technik & Software",
      events: "Team Events & Partnerschaften",
      marketing: "Team Social Media & Marketing",
      "community-law": "Team Community, Recht & Organisation",
    },
  },
  nav: {
    home: "Startseite",
    team: "Team",
    events: "Events",
    partners: "Partner",
    gallery: "Galerie",
    contact: "Mitmachen",
    joinUs: "Mitmachen",
    memberDashboard: "Mitglieder-Dashboard",
    joinCommunity: "Mitglieder-Dashboard",
    joinWhatsApp: "WhatsApp-Hub beitreten",
    officialBevy: "Offizielle GDG-Chapterseite",
    campusTag: "Passau",
  },
  hero: {
    chapterTagline: "on Campus",
    subtitle:
      "Das führende studentische Tech- & interdisziplinäre Netzwerk an der Universität Passau, das Informatik, KI und Rechtsinformatik verbindet.",
    innovate: "Innovate.",
    bridge: "Bridge.",
    build: "Build.",
    campusBadge: "Universität Passau • Niederbayern",
    andWord: "und ",
    leadDescription: {
      part1:
        "Das führende technische und interdisziplinäre Netzwerk an der Universität Passau. Wir verbinden Macher aus",
      cs: "Informatik",
      ai: "KI-Engineering",
      law: "Rechtsinformatik",
      part2: "um innovative Ideen in produktionsreife Anwendungen zu verwandeln.",
    },
    joinCta: "Community beitreten",
    exploreEventsCta: "Kommende Events entdecken",
    memberCount: "250+ Passauer Studierende",
    memberCountSub: "bauen gemeinsam die Zukunft",
    scrollToExplore: "Nach unten scrollen",
    bentoHackathonTag: "Campus-Hackathon",
    bentoHackathonTitle: "Code for Passau 2026",
    bentoHackathonSub: "48-Stunden studentische Build-Sprints",
    bentoMentorshipTag: "Peer-to-Peer Mentoring",
    bentoMentorshipTitle: "Master-Mentoren • Bachelor-Entwickler",
    bentoMentorshipSub: "Talente semesterübergreifend vernetzt",
  },
  stats: {
    activeMembers: "Aktive Mitglieder",
    events: "Events & Workshops",
    coreTeams: "Leitungsteams",
    partners: "Partnerorganisationen",
  },
  pillars: {
    sectionTag: "Unsere Säulen",
    sectionTitle: "Aufgebaut auf 6 interdisziplinären Säulen",
    sectionSubtitle:
      "Entwickelt, um die technischen Fähigkeiten, Führungskompetenzen und Karrierechancen jedes Mitglieds an der Universität Passau zu fördern.",
    items: [
      {
        id: "mentorship",
        title: "Stufenweises Peer-to-Peer Mentoring",
        tagline: "Verbindung von Bachelor & Master",
        description:
          "Master-Studierende begleiten Bachelor-Studierende durch direkte Projektbegleitung, Code-Reviews und Unterstützung im Studium – für einen kontinuierlichen Wissenstransfer.",
      },
      {
        id: "synergy",
        title: "Interdisziplinäre Synergien",
        tagline: "Technologie trifft Recht & Wirtschaft",
        description:
          "Passaus einzigartige Kombination aus Informatik, KI und Rechtsinformatik (DSGVO/Compliance), um abstrakte Ideen in rechtskonforme Software zu überführen.",
      },
      {
        id: "creation",
        title: "Praxisnahe Produktentwicklung",
        tagline: "Vom Konzept zur Bereitstellung",
        description:
          "Wir bauen echte Lösungen: Hackathons, 48-Stunden-Sprints, interne Plattformen und Startup-Prototypen, die in deploybaren Repositories statt Präsentationen münden.",
      },
      {
        id: "industry",
        title: "Praxis- & Karrierereife",
        tagline: "Ein bis zwei Schritte voraus",
        description:
          "Tech-Exkursionen zu Google München, Experten-Q&As, CV-Clinics und simulierte Coding-Interviews ebnen den Weg in Spitzenpositionen der Tech-Branche.",
      },
      {
        id: "community",
        title: "Gemeinschaft & Campus-Zusammenhalt",
        tagline: "Mehr als nur Code",
        description:
          "Open-Air-Mixer an der Inn-Promenade, bayerische Biergarten-Tech-Talks, Show & Tell-Abende und Coffee-Chats knüpfen lebenslange Freundschaften und Gründerteams.",
      },
      {
        id: "excellence",
        title: "Kollaborative technische Exzellenz",
        tagline: "Qualität und Software-Handwerk",
        description:
          "Zweiwöchentliche Code-Review-Kreise, Open-Source-Sprints und technische Vertiefungen rund um Cloud, Gemini KI, Web3 und moderne Systemarchitektur.",
      },
    ],
  },
  events: {
    statusOpen: "Anmeldung geöffnet",
    statusLimited: "Begrenzte Plätze",
    statusCompleted: "Abgeschlossen & Rückblick",
    viewDetails: "Event-Details",
    viewRecap: "Rückblick & Fotos",
    addToCalendar: "Zum Kalender",
    googleCalendar: "Google Kalender",
    appleOutlook: "Apple / Outlook (.ics)",
  },
  featuredEvents: {
    sectionTag: "Kommende Termine",
    sectionTitle: "Kommende Workshops & Community-Treffen",
    sectionSubtitle:
      "Praktische Coding-Bootcamps, Fachvorträge und lockere Networking-Mixer für Studierende aller Fachrichtungen und Semester.",
    viewAllCta: "Alle Events & Kalender ansehen",
    noUpcoming: "Aktuell sind keine neuen Termine angesetzt. Schau bald wieder vorbei oder trete unserer WhatsApp-Gruppe bei!",
  },
  communityMoments: {
    sectionTag: "Campusleben",
    sectionTitle: "Community-Momente in Niederbayern",
    sectionSubtitle:
      "Von nächtlichen Hackathons und Cloud-Workshops bis zu sommerlichen Treffen am Inn – so sieht Entwickeln in Passau aus.",
    viewGalleryCta: "Zur gesamten Community-Galerie",
  },
  initiatives: {
    sectionTag: "Was wir bauen",
    sectionTitle: "Laufende Chapter-Initiativen",
    sectionSubtitle:
      "Echte Softwareprojekte, die von Passauer Studierenden für die Universität und das regionale Tech-Ökosystem entwickelt werden.",
    statusActive: "In aktiver Entwicklung",
    statusBeta: "Beta-Version",
    viewProject: "Projektdetails ansehen",
    items: [
      {
        id: "internal-cms",
        title: "Chapter-Management & Mitglieder-Portal",
        tagline: "Rollenbasiertes Betriebssystem für GDG Passau",
        description:
          "Eine interne Next.js- & TypeScript-Plattform für digitalen Check-in, RSVP-Warteschlangen, Speaker-Koordination und automatisierte Zertifikatserstellung.",
        status: "Aktiv",
        linkText: "Zum Open-Source Repository",
      },
      {
        id: "tech-newspaper",
        title: "Passau Student Tech Chronicle",
        tagline: "Zweimonatlicher studentischer Tech-Blog",
        description:
          "Kuratierte Publikation mit tiefgehenden Artikeln von Studierenden zu aktuellen KI-Papers, EU AI Act Analysen, Web-Architektur und Projekt-Rückblicken.",
        status: "Aktiv",
        linkText: "Neueste Ausgabe lesen",
      },
      {
        id: "legaltech-sandbox",
        title: "LegalTech & DSGVO Sandbox",
        tagline: "Compliance-Starter-Kits für Entwickler",
        description:
          "Open-Source-Vorlagen für Passauer Gründer, damit Datenbanken, Auth-Flows und KI-Telemetrie von Tag eins an die Anforderungen der DSGVO und des EU AI Act erfüllen.",
        status: "Beta",
        linkText: "Templates erkunden",
      },
      {
        id: "open-source-incubator",
        title: "Drei-Flüsse Open-Source Inkubator",
        tagline: "Praxislösungen für die Passauer Region",
        description:
          "Verbindung lokaler Vereine, studentischer Initiativen und Fakultäten mit Entwicklerteams, um gemeinnützige digitale Infrastruktur aufzubauen.",
        status: "In Planung",
        linkText: "Projekt vorschlagen",
      },
    ],
  },
  partners: {
    sectionTag: "Industrie & Universität",
    sectionTitle: "Unterstützt von Industrie und Universität",
    sectionSubtitle:
      "Zusammenarbeit mit führenden Technologieunternehmen und Universitätslehrstühlen, um Passauer Studierenden erstklassige Chancen zu bieten.",
    marqueeTag: "Campus- & Unternehmensnetzwerk",
    marqueeTitle: "Zusammenarbeit mit führenden Partnern aus Industrie und Universität",
    partnerWithUsCta: "Partner werden",
  },
  faq: {
    sectionTag: "Häufige Fragen",
    sectionTitle: "Häufig gestellte Fragen (FAQ)",
    sectionSubtitle:
      "Alles, was du über die Mitgliedschaft bei GDG on Campus Passau, Teilnahme, Voraussetzungen und Mitwirkung wissen musst.",
    ctaBoxTitle: "Bereit zu lernen, zu bauen und zu leiten?",
    ctaBoxSubtitle:
      "Schließe dich 250+ Passauer Studierenden in unseren offiziellen Gruppen an. Die Mitgliedschaft ist kostenlos und für alle Fachbereiche offen.",
    ctaBoxButton: "WhatsApp-Community beitreten",
    ctaBoxContact: "Organisatoren kontaktieren",
    items: [
      {
        id: "faq-1",
        question: "Muss ich Informatik studieren, um bei GDG on Campus Passau mitzumachen?",
        answer:
          "Nein, absolut nicht! Eine unserer sechs tragenden Säulen ist die interdisziplinäre Synergie. Neben Studierenden aus Informatik und KI-Engineering engagieren sich bei uns Studierende aus Rechtswissenschaften (Rechtsinformatik/Legal Tech), Betriebswirtschaft, Medien & Kommunikation sowie Mathematik. Jeder an der Universität Passau mit Interesse an Technologie und digitalen Projekten ist herzlich willkommen.",
      },
      {
        id: "faq-2",
        question: "Ist die Mitgliedschaft kostenlos?",
        answer:
          "Ja, zu 100% kostenlos! GDG on Campus Passau ist eine ehrenamtliche, gemeinnützige Hochschulinitiative, die von Google for Developers unterstützt wird. Alle unsere Workshops, Hackathons, Netzwerkabende und Mentoring-Programme stehen Studierenden der Universität Passau gebührenfrei offen.",
      },
      {
        id: "faq-3",
        question: "Wie kann ich Teil eines der vier Leitungsteams werden?",
        answer:
          "Wir nehmen zu Beginn jedes Semesters (und bei Bedarf auch unter dem Semester) engagierte Studierende auf. Bewirb dich unkompliziert über unsere 'Mitmachen'-Seite oder sprich unsere Team-Leads direkt bei einem Event an. Uns zählen Neugier, Zuverlässigkeit und Motivation mehr als ein perfekter Lebenslauf.",
      },
      {
        id: "faq-4",
        question: "Wie funktioniert das Peer-to-Peer Mentoring-Programm?",
        answer:
          "Wir bringen erfahrene Master-Studierende (z.B. M.Sc. Informatik oder KI-Engineering) mit Bachelor-Studierenden zusammen. Gemeinsam arbeiten sie an Projekten, bereiten sich auf technische Interviews vor und tauschen praktisches Wissen aus – auf Augenhöhe und ohne Leistungsdruck.",
      },
      {
        id: "faq-5",
        question: "In welcher Beziehung steht GDG on Campus zu Google?",
        answer:
          "GDG on Campus ist ein weltweites Universitätsprogramm von Google for Developers. Wir agieren als eigenständige studentische Gruppe an der Universität Passau, erhalten jedoch direkten Zugang zu Lehrinhalten, Google Cloud Ressourcen, Speaker-Kontakten und Event-Support von Google.",
      },
      {
        id: "faq-6",
        question: "Wie bleibe ich über neue Events und Workshops informiert?",
        answer:
          "Am schnellsten über unsere offizielle WhatsApp-Community, in der wir Ankündigungen, Raumänderungen und Anmeldelinks teilen. Folge uns außerdem auf unserer offiziellen Bevy-Chapter-Seite sowie auf Instagram (@passaugdgoc) und LinkedIn.",
      },
    ],
  },
  footer: {
    description:
      "Das führende technische und interdisziplinäre studentische Netzwerk an der Universität Passau. Wir verbinden Engineering, KI und Rechtsinformatik, um Ideen in funktionierende Prototypen zu verwandeln.",
    campusSub: "Universität Passau • Bayern, Deutschland",
    builtWithPassion: "Mit Leidenschaft von Passauer Studierenden entwickelt.",
    initiatives: [
      { title: "Peer-Mentoring", subtitle: "Master- zu Bachelor-Tandems" },
      { title: "Campus-Hackathons", subtitle: "Code for Passau 2026" },
      { title: "Tech-Recht-Synergie", subtitle: "DSGVO- & KI-Ethik-Audits" },
      { title: "Google-Exkursionen", subtitle: "Besuche im Google GSEC München" },
    ],
    navigationHeader: "Navigation",
    initiativesHeader: "Initiativen",
    hubHeader: "Campus-Hub",
    legalHeader: "Rechtliches",
    rightsReserved: "Alle Rechte vorbehalten. Offizielle Chapter-Website.",
    studentNotice:
      "Google Developer Group on Campus Passau ist eine unabhängige, ehrenamtliche studentische Organisation im Rahmen des globalen Google for Developers Hochschulprogramms an der Universität Passau.",
    privacy: "Datenschutzerklärung",
    impressum: "Impressum",
    contact: "Kontakt",
  },
};
