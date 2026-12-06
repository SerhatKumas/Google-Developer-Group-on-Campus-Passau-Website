import type { PageTranslations } from "./types";

export const dePages: PageTranslations = {
  common: {
    copyEmail: "E-Mail kopieren",
    copyEmailTitle: "E-Mail-Adresse in die Zwischenablage kopieren",
    copied: "Kopiert!",
    toggleMenu: "Navigationsmenü umschalten",
    switchToLight: "Zum hellen Modus wechseln",
    switchToDark: "Zum dunklen Modus wechseln",
    addEventToCalendar: "Event zum Kalender hinzufügen",
    locationLabel: "Ort",
    moreDetails: "Weitere Details",
    member: "Mitglied",
    members: "Mitglieder",
  },
  eventsPage: {
    tag: "Campus-Aktivitäten",
    title: "Events, Hackathons & Tech-Exkursionen",
    subtitle:
      "Praxisnahes Lernen, Civic-Coding-Marathons und Networking-Sessions für Macherinnen, Macher und Ideengebende an der Universität Passau.",
    upcoming: "Kommende Events",
    past: "Vergangene Events & Rückblicke",
    searchPlaceholder: "Events, Stichwörter suchen ...",
    noEventsTitle: "Keine Events gefunden",
    noEventsText: "Passe deine Suchbegriffe oder den Kategorie-Filter an.",
    clearFilters: "Alle Filter zurücksetzen",
    all: "Alle",
    categories: {
      "Workshops & Peer Training": "Workshops & Peer-Training",
      "Hackathons & Startups": "Hackathons & Startups",
      "Social & Mixers": "Social & Mixer",
      "Career & Industry": "Karriere & Industrie",
      "AI & Tech-Law": "KI & Tech-Recht",
    },
  },
  eventDetail: {
    backToAll: "Zurück zu allen Events",
    about: "Über dieses Event",
    agenda: "Agenda & Zeitplan",
    speakers: "Speaker & Session-Hosts",
    photoGallery: "Event-Fotogalerie & Erinnerungen",
    photoAlt: "{title} – Foto {n}",
    logistics: "Event-Infos",
    dateTime: "Datum & Uhrzeit (Europe/Berlin)",
    location: "Ort",
    host: "Veranstalter",
    register: "Jetzt anmelden / RSVP",
    addToGoogleCalendar: "Zum Google Kalender hinzufügen",
    prerequisites: "Mitbringen & Voraussetzungen",
    statuses: {
      "Open for Registration": "Anmeldung offen",
      "Spots Limited": "Begrenzte Plätze",
      Completed: "Abgeschlossen",
    },
  },
  galleryPage: {
    tag: "Community-Galerie",
    title: "Das Leben bei GDG on Campus Passau",
    subtitle:
      "Eindrücke von Innovationsgeist, Peer-Mentoring und Zusammenhalt an der Universität Passau.",
    all: "Alle",
    categories: {
      Hackathons: "Hackathons",
      Workshops: "Workshops",
      "Social Mixers": "Social Mixer",
      "Tech Trips": "Tech-Exkursionen",
      "Team Moments": "Team-Momente",
    },
    clickToExpand: "Zum Vergrößern klicken",
    lightbox: {
      modalLabel: "Bild-Lightbox",
      close: "Lightbox schließen",
      previous: "Vorheriges Bild",
      next: "Nächstes Bild",
      viewEvent: "Event ansehen",
    },
  },
  teamPage: {
    tag: "Unsere Leute",
    titleBefore: "Lerne das",
    titleHighlight: "Team",
    titleAfter: "hinter GDG Passau kennen",
    subtitle:
      "Engagierte Studierende aus Informatik, KI-Engineering, Technikrecht und Wirtschaft gestalten Bayerns führende interdisziplinäre Entwickler-Community für Studierende.",
    allTeams: "Alle Teams",
    filterByTeam: "Nach Team filtern",
    executiveBoard: "Vorstand",
    executiveTitle: "Vorstand & Leitung",
    executiveSubtitle:
      "Verantwortlich für die Gesamtstrategie, die Abstimmung mit der Universitätsverwaltung und die interdisziplinäre Zusammenarbeit über Fakultäten hinweg.",
    ctaTitle: "Du willst Teil eines unserer Kernteams werden?",
    ctaText:
      "Ob Web-Tools entwickeln, Unternehmenspartnerschaften betreuen, Reels produzieren oder zur DSGVO-Compliance beraten – wir suchen jedes Semester motivierte Passauer Studierende.",
    ctaButton: "Für eine Rolle im Kernteam bewerben",
    teamDescriptions: {
      executive:
        "Gesamtvision, Kontakt zur Universität, strategische Steuerung und Chapter-Governance.",
      tech: "Architekten der digitalen Werkzeuge des Chapters, der Open-Source-Repositories, der Workshop-Curricula und der Code-Review-Zirkel.",
      events:
        "Verantwortlich für Flagship-Hackathons, Tech-Exkursionen zu Google München, Gastvorträge und Sponsorenbeziehungen.",
      marketing:
        "Storyteller, Visual Designer und Content-Strategen, die Sichtbarkeit auf dem Campus und die Marke aufbauen.",
      "community-law":
        "Verbindet technische Umsetzung mit DSGVO-Compliance, Chapter-Satzung, Diversity-Initiativen und Mitgliederbetreuung.",
    },
  },
  contactPage: {
    tag: "Werde Teil unserer Community",
    title: "Mitmachen & Community-Hub",
    subtitle:
      "Bereit zum Bauen, Lernen und Wachsen? Tritt über 250 Studierenden in unserem WhatsApp-Hub bei, folge unseren Updates auf Instagram & LinkedIn oder schreibe dem Leitungsteam direkt.",
    whatsapp: {
      badge: "Aktivster Hub",
      title: "WhatsApp-Community",
      text: "Direkte Ankündigungen, Teambildung für Hackathons, Workshop-Erinnerungen und lockere Kaffeerunden.",
      cta: "WhatsApp-Gruppe beitreten",
    },
    bevy: {
      badge: "Google-Chapter",
      title: "Offizielles Bevy-Chapter",
      text: "Offizielles Google-for-Developers-Portal für die Mitgliedsregistrierung und globale Badges.",
      cta: "Chapter-Seite öffnen",
    },
    linkedin: {
      badge: "Beruflich",
      title: "LinkedIn-Organisation",
      text: "Vernetze dich mit Alumni, erfahre von Sponsoren-Ankündigungen, Event-Rückblicken und Porträts unseres Leitungsteams.",
      cta: "Auf LinkedIn folgen",
    },
    instagram: {
      badge: "Social",
      title: "Instagram (@passaugdgoc)",
      text: "Event-Stories, Studierenden-Takeovers, Behind-the-Scenes-Videos und aktuelle Erinnerungen.",
      cta: "@passaugdgoc folgen",
    },
    github: {
      badge: "Open Source",
      title: "GitHub-Organisation",
      text: "Entdecke Chapter-Repos, Code-Review-Vorlagen, Workshop-Übungen und interne Tooling-Projekte.",
      cta: "GitHub-Repos ansehen",
    },
    email: {
      title: "Direkt per E-Mail",
      text: "Für formelle Universitätsangelegenheiten, Speaker-Einladungen oder Anfragen zur Chapter-Governance.",
    },
    campus: {
      title: "Campus der Universität Passau",
      venuesLabel: "Typische Workshop-Orte:",
      venues:
        "IM-Gebäude (Informatik & Mathematik), CIP-Pools 025 & 026 und IT-Zentrum (ITZ).",
      socialLabel: "Social & Kaffeerunden:",
      social:
        "Café Museum (Altstadt) und der Hof des Nikolaklosters am Inn.",
      mapsCta: "Campus in Google Maps öffnen",
    },
  },
  contactForm: {
    title: "Schreib uns eine Nachricht",
    subtitle:
      "Wähle dein Anliegen aus – unser studentisches Leitungsteam meldet sich schnell bei dir.",
    tabs: {
      general: "Allgemeine Anfrage",
      team: "Kernteam beitreten",
      talk: "Vortrag vorschlagen",
    },
    name: "Dein Name *",
    namePlaceholder: "Vollständiger Name",
    email: "Deine E-Mail *",
    emailPlaceholder: "z. B. name@uni-passau.de",
    subject: "Betreff *",
    subjectPlaceholder: "Thema oder Frage",
    studyProgram: "Studiengang / Fakultät (optional)",
    studyProgramPlaceholder: "z. B. B.Sc. Informatik / LL.B. Jura",
    message: "Deine Nachricht *",
    placeholders: {
      general: "Wie können wir dir helfen?",
      team: "Welches Kernteam interessiert dich (Tech, Events, Marketing, Community/Recht) und welche Fähigkeiten möchtest du entwickeln?",
      talk: "Welches technische Thema oder Workshop-Format möchtest du vorstellen?",
    },
    send: "Nachricht senden",
    sending: "Nachricht wird gesendet ...",
    success: "Danke! Wir haben deine Nachricht erhalten und melden uns bald.",
    submitFailed: "Senden fehlgeschlagen. Bitte versuche es erneut.",
    networkError: "Netzwerkfehler. Bitte versuche es später erneut.",
    validation: {
      name: "Der Name muss mindestens 2 Zeichen lang sein",
      email: "Ungültige E-Mail-Adresse",
      subject: "Der Betreff muss mindestens 3 Zeichen lang sein",
      message: "Die Nachricht muss mindestens 10 Zeichen lang sein",
    },
  },
  partnersPage: {
    tag: "Campus-Partnerschaften",
    title: "Brücke zu den Talenten der Universität Passau",
    subtitle:
      "Die Universität Passau ist europaweit für ihre erstklassigen Fakultäten in Informatik und Rechtswissenschaft bekannt. Über GDG Passau erreicht deine Organisation motivierte Bachelor- und Master-Studierende in KI, Cloud und Technikrecht direkt.",
    collaborateTitle: "Möglichkeiten der Zusammenarbeit",
    collaborateSubtitle:
      "Konkrete Partnerschaftsformate, die sowohl deinem Team als auch unseren Studierenden echten Mehrwert bieten.",
    industryTitle: "Industrie-Sponsoren & Tech-Partner",
    universityTitle: "Universitäre Fakultäten & Campus-Initiativen",
    tiers: {
      Platinum: "Platin-Partner",
      Gold: "Gold-Sponsor",
      Academic: "Akademische Fakultät",
      Community: "Campus-Initiative",
    },
    visitWebsite: "Website besuchen",
    logoAlt: "Logo von {name}",
  },
  partnerForm: {
    title: "Partner von GDG on Campus Passau werden",
    subtitle:
      "Bring dein Unternehmen, Startup oder deine studentische Initiative direkt mit unserer Community zusammen.",
    organizationName: "Name der Organisation *",
    organizationNamePlaceholder: "z. B. Google München / Tech-Club",
    organizationType: "Art der Organisation *",
    types: {
      company: "Unternehmen / Industrie-Sponsor",
      student_group: "Studentische Initiative",
      university: "Universitäre Fakultät / Fachbereich",
    },
    contactPerson: "Ansprechperson *",
    contactPlaceholder: "Vollständiger Name",
    officialEmail: "Offizielle E-Mail *",
    officialEmailPlaceholder: "kontakt@unternehmen.de",
    interest: "Interesse an Zusammenarbeit *",
    interests: [
      { value: "Co-Host a Workshop or Tech Talk", label: "Workshop / Tech Talk gemeinsam ausrichten" },
      { value: "Sponsor Hackathon Challenge", label: "Civic Hackathon sponsern (Code for Passau)" },
      { value: "Host Company Tech Trip", label: "Firmenbesuch in München/Passau ermöglichen" },
      { value: "Recruiting & CV Clinics", label: "Recruiting & Karriere-/Portfolio-Clinics" },
      { value: "Joint Student Event", label: "Gemeinsames Studierenden-Event / Fakultätskooperation" },
      { value: "Other", label: "Sonstige Zusammenarbeit" },
    ],
    details: "Details & Nachricht *",
    detailsPlaceholder:
      "Erzähl uns von deinem Team, dem geplanten Thema, dem Zeitrahmen oder wie du dir die Zusammenarbeit vorstellst ...",
    send: "Partnerschaftsanfrage senden",
    sending: "Anfrage wird gesendet ...",
    success: "Danke! Wir haben deine Anfrage erhalten und antworten bald.",
    submitFailed: "Anfrage konnte nicht gesendet werden. Bitte versuche es erneut.",
    networkError:
      "Netzwerkfehler. Bitte versuche es erneut oder schreibe uns direkt per E-Mail.",
    validation: {
      organization: "Name der Organisation ist erforderlich",
      contact: "Name der Ansprechperson ist erforderlich",
      email: "Eine gültige E-Mail-Adresse ist erforderlich",
      interest: "Bitte wähle ein Interesse aus",
      message: "Bitte gib mehr Details an (mindestens 10 Zeichen)",
    },
  },
  dashboard: {
    tag: "Zentrales Community-Portal",
    title: "Mitglieder- & Leitungs-Dashboard",
    subtitle:
      "Ein zentraler Hub für aktive studentische Mitglieder, Leitungsteams und Community-Partner an der Universität Passau.",
    member: {
      eyebrow: "Aktive Studierende",
      title: "Mitgliederbereich",
      text: "Zugriff auf Workshop-Startercode, Study-Jam-Folien, Google-Cloud-Lernpfade und direkte Projektteams.",
      items: [
        "Google-Cloud-Guthaben & kostenlose Sandbox",
        "Workshop-Starter-Repos & Lösungen",
        "KI- & Cloud-Study-Jam-Lernpfade",
      ],
      whatsapp: "Dem Mitglieder-WhatsApp-Hub beitreten",
      github: "GitHub-Chapter-Repos",
    },
    leads: {
      badge: "Kernteam",
      eyebrow: "Leitung & Organisation",
      title: "Leitungs-Arbeitsbereich",
      text: "Operativer Arbeitsbereich für Tech-Leads, Event-Koordination, Marketing-Leitung und Rechtsverantwortliche.",
      items: [
        "Raum- & Event-Planung an der Universität",
        "Website- & Infrastruktur-Deployments",
        "Chapter-Governance & Budget-Protokolle",
      ],
      signIn: "Leitungs-Login / Zugangsschlüssel",
      note: "OAuth-Authentifizierung startet im Herbst 2026",
    },
    partners: {
      eyebrow: "Ökosystem & Industrie",
      title: "Partner & Speaker",
      text: "Arbeite mit GDG Passau bei gesponserten Hackathons, Gastvorträgen und der Gewinnung von Tech-Talenten zusammen.",
      items: [
        "Gastvortrag einreichen",
        "Synergien mit dem Google Developer Chapter",
        "Passauer Talent-Netzwerk aus Informatik & Technikrecht",
      ],
      cta: "Partner werden",
      inquiries: "Allgemeine Anfragen",
    },
  },
  data: {
    events: {
      "prompt-engineering-gemini-championship": {
        title: "Prompt Engineering & Gemini API Championship",
        summary:
          "Praxis-Workshop und kompetitiver 3-stündiger Hack-Sprint zum Bau multimodaler Agenten mit Googles Gemini 1.5 Pro und Flash.",
        description: `Tauche tief in modernes multimodales Prompting, Function Calling und strukturierte Ausgaben mit der Gemini API ein. In der ersten Hälfte führen dich unsere technischen Mentorinnen und Mentoren durch System-Prompting, Temperatursteuerung und Few-Shot-Kalibrierung.

In der zweiten Hälfte bilden die Teilnehmenden fachübergreifende Paare (Informatik + Jura/Wirtschaft) und bauen innerhalb von 3 Stunden einen Prototyp für ein echtes Campus-Problem. Kostenlose API-Credits, Pizza und Google-Swag inklusive!`,
        location: "Universität Passau, IM-Gebäude (Informatik & Mathematik)",
        room: "Raum IM 025 (CIP-Pool 1)",
        agenda: [
          { title: "Begrüßung & Grundlagen multimodaler LLMs" },
          { title: "Gemini API im Detail: Function Calling & JSON-Ausgaben" },
          { title: "Teambildung & Vorstellung der Challenge" },
          { title: "3-Stunden-Sprint: Hackathon-Session & Pizza" },
          { title: "3-Minuten-Demos, Jury-Feedback & Siegerehrung" },
        ],
        prerequisites: [
          "Eigenen Laptop mit installiertem Python 3.10+ oder Node.js 18+ mitbringen",
          "Grundlegende Programmierkenntnisse in einer beliebigen Sprache (Informatik und andere Fächer willkommen)",
          "Neugier auf generative KI-Anwendungen",
        ],
        speakers: [
          { role: "Tech-Lead & Cloud-Spezialist" },
          { role: "KI- & ML-Spezialist", organization: "KI-Labor der Universität Passau" },
        ],
      },
      "gdpr-speed-audit-tech-meets-law": {
        title: "DSGVO & KI Speed Audit: Tech trifft Recht",
        summary:
          "Eine interdisziplinäre Clinic, in der Studierende des Technikrechts gemeinsam mit Informatik-Studierenden reale Web-Architekturen auf den Prüfstand stellen.",
        description: `Passau ist international für seine führende juristische Fakultät und sein zukunftsweisendes Informatik-Curriculum bekannt. In diesem interdisziplinären Signature-Event bringen studentische Entwicklerinnen und Entwickler ihre aktiven GitHub-Web-Apps oder Startup-Ideen mit, und Peers aus dem Technikrecht führen ein angeleitetes „DSGVO & EU-AI-Act Speed Audit“ durch.

Lerne Privacy by Design, Consent-Logging, grenzüberschreitende Telemetrie und automatisierte Compliance-Frameworks kennen, bevor du dein Produkt veröffentlichst.`,
        location: "Universität Passau, Juridicum (JUR)",
        room: "Raum JUR 014",
        agenda: [
          { title: "Keynote: Was Entwickler im EU AI Act & in der DSGVO übersehen" },
          { title: "Interaktive Paar-Audits: Code-Review für den Datenschutz" },
          { title: "Fallstudien: Von Cookie-Bannern bis zu Vektor-Embeddings" },
          { title: "Offene Diskussion & interdisziplinäre Fragerunde" },
        ],
        prerequisites: [
          "Offen für alle Fakultäten: Jura, Informatik, Wirtschaft und Geisteswissenschaften",
          "Keine juristischen Vorkenntnisse für Ingenieurinnen und Ingenieure erforderlich",
        ],
        speakers: [
          {
            role: "Community- & Legal-Lead",
            organization: "Lehrstuhl für Technikrecht und Datenschutz",
          },
          { role: "Beraterin für DSGVO & KI-Ethik" },
        ],
      },
      "code-for-passau-civic-hackathon": {
        title: "Code for Passau: Civic Hackathon 2026",
        summary:
          "48-stündiger Campus-Hackathon zu lokaler Nachhaltigkeit, öffentlicher Mobilität und Studierendenleben in der Dreiflüssestadt.",
        description: `Mach mit über 100 Studierenden beim Flagship-Hackathon des Semesters mit! Die Teams erhalten offene Datenfeeds des regionalen Nahverkehrs, der Mensen und ökologischer Sensoren an Donau, Inn und Ilz.

Mentorinnen und Mentoren lokaler Tech-Unternehmen, der Stadt Passau und Google-Alumni unterstützen vor Ort. Preise im Wert von über 3.000 €, Sponsoren-Stände, Verpflegung rund um die Uhr und schnelles Glasfaser-Internet inklusive.`,
        location: "Universität Passau, IT-Zentrum (ITZ)",
        room: "Auditorium & offenes Atrium",
        agenda: [
          { time: "Freitag 18:00", title: "Eröffnung, Challenge-Briefings & Team-Pitching" },
          { time: "Freitag 20:00", title: "Hacking beginnt & Mitternachtspizza" },
          { time: "Samstag 11:00", title: "Mentoren-Checkpoint: Architektur- & Pitch-Review" },
          { time: "Samstag 23:59", title: "Mitternachts-Coding-Marathon & Energieriegel-Drop" },
          { time: "Sonntag 14:00", title: "Code Freeze & Abgabefrist" },
          { time: "Sonntag 15:00", title: "Öffentliche Demo-Messe & Preisverleihung" },
        ],
        prerequisites: [
          "Eingeschriebene Studierende der Universität Passau oder bayerischer Partnerhochschulen",
          "Alle Erfahrungsstufen: Entwickler, UI-Designerinnen, Product Owner und Fachexperten",
        ],
        speakers: [
          { role: "Chapter-Lead" },
          { role: "Leiter Digitale Innovation", organization: "Passau Tech Initiative" },
        ],
      },
      "google-munich-technical-trip": {
        title: "Google München Tech-Exkursion & Engineering-Q&A",
        summary:
          "Exklusiver Besuch von Googles Engineering-Standort in München für GDG-Passau-Mitglieder inklusive Privacy-Tech-Touren und Karriere-Panels.",
        description: `Wir fahren mit einem eigenen Bus vom Passauer Hauptbahnhof direkt zum Google Development Center München in der Arnulfstraße.

Höhepunkte sind eine Insider-Tour durch das Google Safety Engineering Center (GSEC), ein technischer Deep-Dive von Staff Software Engineers, ein offenes Panel zu technischen Interviews (Algorithmen, Systemdesign, Googliness) und informelles Networking beim Mittagessen in der Google-Kantine.`,
        location: "Google Engineering Hub München, Arnulfstraße 126, 80636 München",
        agenda: [
          { title: "Busabfahrt am Passauer Hauptbahnhof" },
          { title: "Ankunft, Badge-Ausgabe & Sicherheitskontrolle bei Google München" },
          { title: "GSEC-Tech-Tour: Privacy Engineering im globalen Maßstab" },
          { title: "Networking-Mittagessen mit Google-Softwareingenieuren" },
          { title: "Paneldiskussion: Das technische Interview meistern" },
          { title: "Mentoring-Breakouts & Fragerunde für Studierende" },
          { title: "Rückfahrt nach Passau" },
        ],
        prerequisites: [
          "Aktives Mitglied von GDG on Campus Passau",
          "Gültiger Studierendenausweis und Lichtbildausweis für den Zutritt",
        ],
      },
      "open-air-social-mixer-inn-river": {
        title: "Open-Air-Social-Mixer: Tech-Sonnenuntergang am Inn",
        summary:
          "Über 80 Studierende trafen sich am malerischen Inn bei kühlen Getränken, Tech-Gesprächen und Projekt-Pitches.",
        description: `Unser Semesterauftakt brachte Studierende aus Informatik, KI, Wirtschaft und Jura zu einem lockeren Mixer an der Innwiese zusammen.

Die Mitglieder pitchten ihre Nebenprojekte, trafen potenzielle Mitgründer und lernten bei bayerischen Brezn und Erfrischungen erfahrene Master-Mentorinnen und -Mentoren kennen.`,
        location: "Innwiese & Nikolakloster, Universität Passau",
        agenda: [
          { title: "Ankunft, Namensschilder & Willkommensgetränke" },
          { title: "Semester-Roadmap, präsentiert von den Kernteam-Leads" },
          { title: "Speed-Networking: Finde deine Coding-Partnerin / deinen Coding-Partner" },
          { title: "Entspanntes Beisammensein im Sonnenuntergang & bayerische Brezn" },
        ],
        speakers: [{ role: "Chapter-Lead" }, { role: "Stellvertretende Leitung" }],
      },
      "coffee-and-tech-cloud-architecture-101": {
        title: "Coffee & Tech: Moderne Cloud-Architektur 101",
        summary:
          "Interaktive Diskussion zu Serverless Computing, Docker-Containerisierung und kostengünstigen Cloud-Deployments auf Google Cloud.",
        description:
          "Eine entspannte technische Diskussion am Sonntagnachmittag zu Microservices vs. Serverless-Mustern, Cold-Start-Optimierung und dem Einrichten kostenloser Google-Cloud-Umgebungen für studentische Abschlussprojekte.",
        location: "Café Museum, Passauer Altstadt",
        speakers: [{ role: "Tech-Lead" }],
      },
    },
    partners: {
      "partner-google-dev": {
        description:
          "Stellt offizielles Curriculum, Cloud-Entwickler-Guthaben, globale Hackathon-Tracks und Mentoren-Unterstützung bereit.",
        collaborationType: "Globaler Community-Sponsor",
      },
      "partner-one-logic": {
        description:
          "Führendes deutsches Data-Science- und Enterprise-KI-Unternehmen mit Sitz in Passau. Richtet gemeinsam Data Challenges und Tech Talks aus.",
        collaborationType: "Hackathon-Sponsor & Tech Talks",
      },
      "partner-msg": {
        description:
          "Internationales Softwareunternehmen mit tiefen Passauer Wurzeln, das Lebenslauf-Clinics und Architektur-Workshops anbietet.",
        collaborationType: "Karriere-Clinics & Cloud-Workshops",
      },
      "partner-iteratec": {
        description:
          "Individuelle Softwareentwicklungs-Beratung, die mit unseren Studierendenteams für agiles Handwerk und Mentoring zusammenarbeitet.",
        collaborationType: "Partner der Code-Review-Zirkel",
      },
      "partner-uni-passau-fmi": {
        description:
          "Stellt Laborräume, die CIP-Pools im IM-Gebäude und Fakultätskontakte für akademische Studierenden-Workshops bereit.",
        collaborationType: "Akademischer Fakultätspartner",
      },
      "partner-fachschaft-fmi": {
        description:
          "Studierendenvertretung, die bei Semester-Kickoff-Orientierungen, Spieleabenden und Studierendeninteressen mit uns zusammenarbeitet.",
        collaborationType: "Studierendenvertretung & gemeinsame Mixer",
      },
      "partner-legaltech-lab": {
        description:
          "Wegweisende interdisziplinäre Forschungsgruppe, die Jura-Studierende in gemeinsame technische Compliance-Hackathons einbindet.",
        collaborationType: "Interdisziplinäre Forschungssynergie",
      },
      "partner-enactus-passau": {
        description:
          "Initiative für Social Entrepreneurship, die mit uns an grüner Civic Tech und lokalen Nachhaltigkeits-Anwendungen arbeitet.",
        collaborationType: "Prototyping für soziale Innovation",
      },
    },
    collaboration: {
      workshop: {
        title: "Workshop oder Tech Talk gemeinsam ausrichten",
        description:
          "Präsentiere den Stack deines Engineering-Teams (Cloud, KI, Rust, Security) vor 40–80 Top-Studierenden der Informatik und Rechtswissenschaft im IM-Gebäude.",
      },
      hackathon: {
        title: "Hackathon-Challenge sponsern",
        description:
          "Stelle einen echten Datensatz, ein API-Problem oder ein Preisgeld für unseren 48-stündigen Civic-Hackathon „Code for Passau“ bereit.",
      },
      "tech-trip": {
        title: "Firmen-Tech-Exkursion ermöglichen",
        description:
          "Öffne die Türen deines Büros in München, Regensburg oder Passau für einen persönlichen Tech-Besuch mit Bürotour und Entwickler-Q&A.",
      },
      recruiting: {
        title: "Recruiting & Lebenslauf-/Portfolio-Clinics",
        description:
          "Direkter Talentzugang zu Bachelor- und Master-Studierenden in Informatik, KI-Engineering und Technikrecht, die dieses Jahr ihren Abschluss machen.",
      },
      "joint-events": {
        title: "Gemeinsame Studierenden-Initiativen",
        description:
          "Du bist ein studentischer Club an der Uni Passau? Lass uns gemeinsam Open-Air-Mixer, fachübergreifende Hackathons und Lernsessions veranstalten.",
      },
    },
    gallery: {
      "photo-1": {
        alt: "Studierende programmieren während eines Hackathon-Sprints im IM-Gebäude",
        caption: "Nächtliche Build-Session beim 48-Stunden-Civic-Hackathon im ITZ-Atrium.",
        date: "Januar 2026",
      },
      "photo-2": {
        alt: "Workshop-Leiter zeigt Code auf einer großen Projektionsfläche",
        caption: "Deep-Dive zu Gemini API und multimodalem Prompting im CIP-Pool 1.",
        date: "Dezember 2026",
      },
      "photo-3": {
        alt: "Gruppe lächelnder Studierender an der Flusswiese in Passau",
        caption: "Open-Air-Social-Mixer am malerischen Inn bei Sonnenuntergang.",
        date: "Oktober 2026",
      },
      "photo-4": {
        alt: "GDG-Studierende vor dem Google-Engineering-Standort in München",
        caption: "Technischer Besuch und Tour durch das Google Safety Engineering Center in München.",
        date: "Januar 2026",
      },
      "photo-5": {
        alt: "Vorstand und Kernteam planen die Aktivitäten des kommenden Semesters",
        caption: "Planungs-Sprint der Kernleitung im Nikolakloster.",
        date: "November 2026",
      },
      "photo-6": {
        alt: "Auditorium voller begeisterter Tech-Teilnehmender bei der Eröffnung",
        caption: "Eröffnungs-Keynote unseres interdisziplinären Tech-Symposiums.",
        date: "November 2026",
      },
      "photo-7": {
        alt: "Zwei Studierende debuggen Code an einem Dual-Monitor-Setup",
        caption: "Peer-to-Peer-Code-Review-Zirkel: Master-Mentorinnen und -Mentoren unterstützen Bachelor-Entwickler.",
        date: "November 2026",
      },
      "photo-8": {
        alt: "Outdoor-Networking mit Studierenden bei Kaffee und Gesprächen",
        caption: "Coffee-&-Tech-Runde in der Passauer Altstadt mit Austausch über Projektideen.",
        date: "Oktober 2026",
      },
      "photo-9": {
        alt: "Team-Demo auf der Bühne mit Prototyp-Folien",
        caption: "Das Siegerteam präsentiert beim Hackathon-Finale seinen multimodalen Civic-Assistenten.",
        date: "Dezember 2026",
      },
    },
  },
};
