import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const messagesFr = {
  skipToContent: "Aller au contenu principal",
  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Services",
    projects: "Projets",
    news: "Actualités",
    cta: "Nous contacter",
  },
  home: {
    badge: "Exploration minière & développement d'actifs",
    heroLead:
      "NAS AFRIQUE LTD accompagne la découverte, l'évaluation et la valorisation de projets miniers avec une approche fondée sur la rigueur technique, la sécurité des opérations et la confiance des parties prenantes.",
    ctaContact: "Parler à notre équipe",
    ctaServices: "Découvrir nos expertises",
    objectivesTitle: "Un partenaire de terrain pour transformer le potentiel géologique en décisions fiables",
    objectives: [
      "Structurer des campagnes d'exploration adaptées aux objectifs géologiques, financiers et réglementaires",
      "Produire des données traçables et exploitables pour les investisseurs, partenaires techniques et autorités",
      "Renforcer la crédibilité des projets grâce à une exécution maîtrisée et une communication transparente",
    ],
    audienceTitle: "Pour les acteurs qui bâtissent des projets durables",
    audience:
      "Nous travaillons avec les sociétés minières, investisseurs, détenteurs de permis, bureaux d'études, institutions et communautés locales qui recherchent un partenaire sérieux, réactif et orienté résultat.",
    manageTitle: "Une communication claire à chaque étape",
    manage:
      "Du cadrage initial aux rapports de campagne, NAS AFRIQUE LTD met l'accent sur la lisibilité des livrables, la traçabilité des données et le suivi des engagements terrain.",
    soleilHeadline: "Révéler le potentiel minier avec méthode, intégrité et ambition",
    pillarsIntro:
      "NAS AFRIQUE LTD combine connaissance du terrain, discipline technique et culture HSE pour soutenir des projets miniers crédibles en Afrique de l'Ouest et à l'international.",
    pillars: [
      {
        title: "Rigueur technique",
        text: "Des méthodes de travail structurées pour qualifier les cibles, organiser les campagnes et documenter les résultats avec précision.",
      },
      {
        title: "Exécution terrain",
        text: "Des équipes mobilisées au plus près des opérations, avec une attention constante portée à la sécurité, à la logistique et au respect des délais.",
      },
      {
        title: "Données fiables",
        text: "Des protocoles d'échantillonnage, de QAQC et de reporting conçus pour faciliter l'analyse, l'audit et la prise de décision.",
      },
      {
        title: "Partenariats responsables",
        text: "Une approche qui tient compte des communautés, des exigences réglementaires et des standards attendus par les partenaires internationaux.",
      },
    ],
    spotlightExplorationTitle: "Explorer avec méthode",
    spotlightExplorationBody:
      "Chaque programme est conçu pour clarifier les priorités géologiques, réduire l'incertitude et orienter les investissements vers les zones les plus prometteuses.",
    spotlightDataTitle: "De la donnée terrain à la décision stratégique",
    spotlightDataBody:
      "NAS AFRIQUE LTD transforme les observations, échantillons et résultats de campagne en livrables clairs pour les directions techniques, partenaires financiers et autorités.",
    illuAltExploration: "Équipements et activités sur un site minier",
    illuAltGeology: "Présentation des infrastructures et des capacités minières",
    illuAltEngineering: "Professionnel minier équipé sur site",
    illuAltTechnology: "Équipements techniques et solutions sur le terrain minier",
    heroPrev: "Image précédente",
    heroNext: "Image suivante",
    heroGoTo: (n: number) => `Afficher la diapositive ${n}`,
    pillarsSectionTitle: "Pourquoi nous accorder votre confiance",
    ctaExploreServices: "Découvrir l’offre services",
    ctaMeetTeam: "Échanger avec l’équipe",
    visualProof: {
      kicker: "Terrain & exécution",
      title: "Quatre leviers pour une exécution de terrain maîtrisée",
      lead:
        "Pilotage et organisation des opérations, moyens adaptés à chaque phase, technologie et équipements au service de la performance, enfin culture HSE et discipline sur site. Quatre dimensions complémentaires pour des campagnes d’exploration cohérentes, traçables et crédibles.",
      cap1: "Pilotage des opérations",
      cap2: "Moyens terrain adaptés",
      cap3: "Technologie & équipements",
      cap4: "Sécurité et discipline HSE",
    },
    actualitesBlock: {
      kicker: "Actualités",
      title: "Événements & temps forts",
      lead:
        "Articles et notes techniques, plus des temps forts visuels : salons, comités, campagnes terrain et échanges avec les parties prenantes.",
      detailCta: "Voir le détail",
      viewAllCta: "Voir toute l’actualité",
    },
    events: [
      {
        title: "Salon des mines et de la géologie",
        excerpt: "Présence sur un temps d’échanges avec les acteurs de l’exploration et des services miniers en Afrique de l’Ouest.",
        body:
          "NAS AFRIQUE LTD participe à ces rencontres pour présenter ses capacités d’exécution terrain, rencontrer des partenaires techniques et suivre les évolutions réglementaires et géologiques. Les échanges nourrissent nos programmes et renforcent la visibilité de nos engagements.",
      },
      {
        title: "Comité technique avec partenaires",
        excerpt: "Session de cadrage des jalons, des risques résiduels et des livrables avant la prochaine phase de campagne.",
        body:
          "Le comité permet d’aligner géologues, opérateurs et financeurs sur les priorités de forage, d’échantillonnage et de reporting. NAS AFRIQUE LTD y apporte la lecture terrain, les indicateurs QAQC et une vision réaliste des délais et des moyens nécessaires.",
      },
      {
        title: "Lancement d’une campagne de forage",
        excerpt: "Mobilisation des équipes, vérification des accès et des protocoles HSE avant le premier métre.",
        body:
          "Le démarrage d’une campagne est un moment critique : sécurisation des accès, contrôle des équipements, briefings HSE et coordination avec les autorités locales. Nous documentons les conditions de départ pour garantir la traçabilité dès les premiers travaux.",
      },
      {
        title: "Atelier HSE sur site",
        excerpt: "Sensibilisation aux risques, simulations et retours d’expérience avec les équipes et les sous-traitants.",
        body:
          "L’atelier vise à ancrer les bons réflexes : zones interdites, équipements de protection, communication d’urgence et respect des procédures. C’est un levier direct pour réduire la gravité des incidents et protéger la réputation du projet.",
      },
      {
        title: "Rencontre investisseurs & reporting",
        excerpt: "Présentation synthétique des avancées techniques et des prochaines décisions attendues.",
        body:
          "Les investisseurs attendent des indicateurs clairs : avancement des travaux, qualité des données, budget et risques résiduels. NAS AFRIQUE LTD structure la présentation pour relier chaque jalon terrain à la valeur créée et aux besoins de gouvernance du projet.",
      },
      {
        title: "Dialogue avec les communautés locales",
        excerpt: "Échanges sur les impacts attendus, le calendrier des travaux et les canaux d’information.",
        body:
          "La confiance locale est une condition d’exécution durable. Ces rencontres permettent d’expliquer les phases de campagne, d’identifier les attentes et d’ajuster la logistique. Nous appuyons une communication transparente et proportionnée aux enjeux du permis.",
      },
    ],
  },
  about: {
    title: "À propos",
    intro:
      "NAS AFRIQUE LTD est une société spécialisée dans l'exploration minière et l'accompagnement de projets à fort potentiel. Basée au Burkina Faso et tournée vers l'international, l'entreprise intervient avec une exigence simple : produire des informations fiables pour permettre de meilleures décisions.",
    b2b:
      "Notre valeur repose sur l'alliance entre expérience terrain, compréhension des attentes des investisseurs et maîtrise des standards techniques. Nous aidons les porteurs de projets à avancer avec plus de clarté, de crédibilité et de contrôle opérationnel.",
    contentNote:
      "Notre démarche privilégie la transparence, la sécurité, la qualité des données et le respect des parties prenantes locales. Ces principes guident chaque mission, du premier diagnostic au rapport final.",
  },
  services: {
    title: "Nos expertises",
    intro:
      "NAS AFRIQUE LTD accompagne les acteurs miniers sur l'ensemble du cycle d'exploration : cadrage stratégique, opérations terrain, contrôle qualité, interprétation des données et préparation des livrables de décision.",
    items: [
      {
        title: "Cadrage des programmes d'exploration",
        text: "Définition des objectifs, priorisation des cibles, planification des campagnes et coordination des ressources nécessaires à une exécution efficace.",
      },
      {
        title: "Forage, échantillonnage & QAQC",
        text: "Suivi des opérations de forage, mise en place de protocoles d'échantillonnage et contrôle qualité pour garantir la fiabilité des données produites.",
      },
      {
        title: "Gestion des données & reporting technique",
        text: "Structuration des bases de données, synthèse des résultats et production de rapports clairs pour les comités techniques, investisseurs et autorités.",
      },
      {
        title: "HSE & relations parties prenantes",
        text: "Appui à la conduite responsable des opérations, avec attention portée à la sécurité, aux communautés, aux obligations réglementaires et à la réputation du projet.",
      },
    ],
  },
  projects: {
    title: "Projets & jalons",
    intro:
      "NAS AFRIQUE LTD met en avant une approche projet centrée sur la progression mesurable : de l'identification des cibles à la préparation des phases de travaux, chaque jalon doit créer de la valeur et réduire l'incertitude.",
    placeholder: "Jalon stratégique",
    samples: [
      {
        name: "Développement de permis d'exploration",
        text: "Cadrage des zones prioritaires, préparation des campagnes terrain et structuration des informations utiles à la décision d'investissement.",
      },
      {
        name: "Partenariats techniques et opérationnels",
        text: "Collaboration avec des opérateurs, bureaux d'études et partenaires financiers pour accélérer les projets tout en maintenant des standards d'exécution élevés.",
      },
    ],
  },
  news: {
    title: "Actualités",
    intro:
      "Articles, analyses et annonces ; temps forts visuels (rencontres, comités, terrain) — toute l’actualité NAS AFRIQUE LTD sur l’exploration, les partenariats et la conduite responsable des projets miniers.",
    eventKicker: "Temps fort",
    articlesSectionTitle: "Articles",
    eventsSectionTitle: "Événements & temps forts",
    eventsSectionLead:
      "Aperçu visuel de nos rencontres et opérations. Ajoutez vos images (jpg, png, webp) dans le dossier public/asset/event pour enrichir cette galerie.",
    readMore: "Lire l'article",
    back: "Toutes les actualités",
    articleDescription: "Contenu",
    articleHighlights: "Points forts",
    articleRelated: "Vous aimerez aussi",
    articleSidebarTitle: "Besoin d’éclaircissements ?",
    articleSidebarLead:
      "Pour aller plus loin sur ce sujet ou sur votre permis, notre équipe peut vous orienter rapidement.",
    articleContactCta: "Nous contacter",
    articleAllNewsCta: "Toutes les actualités",
  },
  events: {
    title: "Événements",
    intro:
      "Découvrez les temps forts de NAS AFRIQUE LTD : salons, comités techniques, campagnes terrain et rencontres avec les parties prenantes.",
    backToList: "Retour à la liste",
    notFound: "Cet événement est introuvable ou n’est plus disponible.",
    emptyList:
      "Aucune image pour le moment : ajoutez des fichiers (jpg, png, webp) dans le dossier public/asset/event pour afficher vos événements.",
    articleDescription: "Compte rendu",
    articleHighlights: "Points clés",
    articleRelated: "Autres temps forts",
    articleSidebarTitle: "Échanger sur un projet similaire ?",
    articleSidebarLead:
      "Salon, comité technique ou lancement de campagne : nous pouvons vous accompagner sur le plan opérationnel et la communication.",
    articleContactCta: "Nous contacter",
    viewEvent: "Voir la fiche",
  },
  contact: {
    title: "Contact",
    intro:
      "Parlez-nous de votre projet, de votre permis ou de votre besoin opérationnel. Notre équipe vous répondra avec une première orientation claire et adaptée à vos objectifs.",
    heroLine1: "Parlons de votre",
    heroLine2: "prochain projet minier",
    heroLead:
      "Une question, un permis à structurer ou un besoin terrain ? Notre équipe vous écoute et vous oriente avec rigueur technique et réactivité.",
    whatsappHint: "Échange instantané",
    whatsappCta: "Écrire sur WhatsApp",
    ctaCall: "Nous appeler",
    ctaEmail: "Nous écrire",
    addressLabel: "Adresse",
    phoneLabel: "Téléphone",
    emailLabel: "E-mail",
    hoursLabel: "Disponibilité",
    hoursBody:
      "Lundi au vendredi : sur rendez-vous. Nous adaptons nos créneaux aux fuseaux horaires de nos partenaires au Burkina Faso et à l’international.",
    formSectionKicker: "Nous écrire",
    formTitle: "Une question ? Écrivez-nous.",
    formLead:
      "Pour toute demande d’information, de partenariat ou d’appui à l’exploration, utilisez ce formulaire ou contactez-nous par téléphone ou e-mail. Nous revenons vers vous dans les meilleurs délais.",
    mapTitle: "Carte",
    mapOpen: "Ouvrir sur OpenStreetMap",
    form: {
      name: "Nom complet",
      subject: "Sujet",
      company: "Organisation",
      email: "Adresse e-mail",
      phone: "Téléphone",
      message: "Message",
      submit: "Envoyer le message",
      sending: "Envoi en cours...",
      success: "Votre message a bien été reçu. NAS AFRIQUE LTD vous recontactera prochainement.",
      error: "L'envoi n'a pas abouti. Vous pouvez réessayer ou nous écrire directement par e-mail.",
    },
    direct: "Coordonnées",
  },
  footer: {
    usefulLinksColumn: "Liens utiles",
    morePagesColumn: "Autres pages",
    hoursTitle: "Horaires",
    hoursBody:
      "Lundi au vendredi : sur rendez-vous. Nous adaptons nos créneaux aux fuseaux horaires de nos partenaires au Burkina Faso et à l’international.",
    newsletterTitle: "Newsletter",
    newsletterLead: "Restez informés de nos actualités et de nos prises de position.",
    newsletterCta: "S’abonner",
    tagline:
      "Exploration minière, exécution terrain et données traçables — pour des décisions prises avec lucidité.",
    ctaWriteUs: "Formulaire de contact",
    ctaWhatsApp: "WhatsApp",
    link: {
      presentation: "Présentation",
      expertise: "Expertises & services",
      trackRecord: "Projets & jalons",
      newsroom: "Actualités",
      commitments: "Engagements",
    },
    rights: "Tous droits réservés.",
    credit: "Conçu avec ❤️ par DATA Strategie Services",
  },
  whatsapp: {
    label: "Écrire à NAS AFRIQUE LTD sur WhatsApp",
  },
} as const;

export type Messages = typeof messagesFr;

const messagesEn = {
  skipToContent: "Skip to main content",
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    projects: "Projects",
    news: "News",
    cta: "Contact us",
  },
  home: {
    badge: "Mineral exploration & asset development",
    heroLead:
      "NAS AFRIQUE LTD supports the discovery, assessment, and advancement of mining projects through technical discipline, safe field execution, and trusted stakeholder engagement.",
    ctaContact: "Talk to our team",
    ctaServices: "Explore our expertise",
    objectivesTitle: "A field partner turning geological potential into reliable decisions",
    objectives: [
      "Structure exploration campaigns aligned with geological, financial, and regulatory objectives",
      "Produce traceable data for investors, technical partners, and public authorities",
      "Strengthen project credibility through controlled execution and transparent communication",
    ],
    audienceTitle: "For organisations building responsible mining projects",
    audience:
      "We work with mining companies, investors, permit holders, consultancies, institutions, and local stakeholders seeking a serious, responsive, results-oriented partner.",
    manageTitle: "Clear communication at every stage",
    manage:
      "From initial scoping to campaign reporting, NAS AFRIQUE LTD focuses on readable deliverables, data traceability, and disciplined follow-up of field commitments.",
    soleilHeadline: "Unlocking mineral potential with method, integrity, and ambition",
    pillarsIntro:
      "NAS AFRIQUE LTD combines field knowledge, technical discipline, and an HSE culture to support credible mining projects in West Africa and internationally.",
    pillars: [
      {
        title: "Technical discipline",
        text: "Structured methods to qualify targets, organise campaigns, and document results with precision.",
      },
      {
        title: "Field execution",
        text: "Operational teams close to the work, with continuous attention to safety, logistics, and timelines.",
      },
      {
        title: "Reliable data",
        text: "Sampling, QAQC, and reporting protocols designed to support analysis, auditability, and decision-making.",
      },
      {
        title: "Responsible partnerships",
        text: "An approach that considers communities, regulatory expectations, and the standards required by international partners.",
      },
    ],
    spotlightExplorationTitle: "Exploration with method",
    spotlightExplorationBody:
      "Every programme is designed to clarify geological priorities, reduce uncertainty, and guide investment toward the most promising areas.",
    spotlightDataTitle: "From field data to strategic decisions",
    spotlightDataBody:
      "NAS AFRIQUE LTD converts observations, samples, and campaign results into clear deliverables for technical teams, financiers, and authorities.",
    illuAltExploration: "Mining equipment and activity on site",
    illuAltGeology: "Mining infrastructure and operational capacity",
    illuAltEngineering: "Mining professional equipped on site",
    illuAltTechnology: "Technical equipment and solutions in the mining field",
    heroPrev: "Previous image",
    heroNext: "Next image",
    heroGoTo: (n: number) => `Show slide ${n}`,
    pillarsSectionTitle: "Why place your trust in us",
    ctaExploreServices: "View our service offering",
    ctaMeetTeam: "Speak with our team",
    visualProof: {
      kicker: "Field & execution",
      title: "Four pillars for controlled field execution",
      lead:
        "Operations leadership and organisation, phase-appropriate resources, technology and equipment for performance, plus on-site HSE culture and discipline. Four complementary dimensions for coherent, traceable, and credible exploration programmes.",
      cap1: "Operations management",
      cap2: "Fit-for-purpose field resources",
      cap3: "Technology & equipment",
      cap4: "Safety and HSE discipline",
    },
    actualitesBlock: {
      kicker: "News",
      title: "Events & highlights",
      lead:
        "Articles and technical notes, plus visual highlights: conferences, committees, field campaigns, and stakeholder engagement.",
      detailCta: "View details",
      viewAllCta: "View all updates",
    },
    events: [
      {
        title: "Mining and geology conference",
        excerpt: "Engaging with exploration and mining services stakeholders across West Africa.",
        body:
          "NAS AFRIQUE LTD joins these forums to present field execution capabilities, meet technical partners, and track regulatory and geological trends. The discussions inform our programmes and strengthen the visibility of our commitments.",
      },
      {
        title: "Technical committee with partners",
        excerpt: "Aligning on milestones, residual risks, and deliverables ahead of the next campaign phase.",
        body:
          "The committee brings geologists, operators, and financiers together on drilling priorities, sampling, and reporting. NAS AFRIQUE LTD contributes the field perspective, QAQC indicators, and a realistic view of timelines and resources.",
      },
      {
        title: "Drilling campaign kick-off",
        excerpt: "Mobilising teams, checking access routes, and validating HSE protocols before the first metre.",
        body:
          "Campaign start-up is a critical moment: securing access, equipment checks, HSE briefings, and coordination with local authorities. We document baseline conditions so traceability begins from day one.",
      },
      {
        title: "On-site HSE workshop",
        excerpt: "Risk awareness, walkthroughs, and lessons learned with crews and contractors.",
        body:
          "The workshop reinforces the right behaviours: restricted areas, protective equipment, emergency communication, and procedure compliance. It is a direct lever to reduce incident severity and protect project reputation.",
      },
      {
        title: "Investor briefing & reporting",
        excerpt: "A concise view of technical progress and the decisions ahead.",
        body:
          "Investors expect clear indicators: work progress, data quality, budget, and residual risks. NAS AFRIQUE LTD structures the narrative so each field milestone connects to value created and project governance needs.",
      },
      {
        title: "Community engagement session",
        excerpt: "Discussing expected impacts, work schedules, and information channels.",
        body:
          "Local trust is a prerequisite for sustainable execution. These sessions explain campaign phases, capture expectations, and adjust logistics. We support transparent communication proportionate to permit-level stakes.",
      },
    ],
  },
  about: {
    title: "About",
    intro:
      "NAS AFRIQUE LTD is a mineral exploration company supporting high-potential mining projects. Based in Burkina Faso with an international outlook, the company operates with a clear purpose: produce reliable information for better decisions.",
    b2b:
      "Our value lies in the combination of field experience, investor awareness, and technical standards. We help project owners move forward with greater clarity, credibility, and operational control.",
    contentNote:
      "Our approach prioritises transparency, safety, data quality, and respect for local stakeholders. These principles guide every assignment, from first assessment to final reporting.",
  },
  services: {
    title: "Our expertise",
    intro:
      "NAS AFRIQUE LTD supports mining stakeholders across the exploration cycle: strategic scoping, field operations, quality control, data interpretation, and decision-ready reporting.",
    items: [
      {
        title: "Exploration programme scoping",
        text: "Objective setting, target prioritisation, campaign planning, and resource coordination for efficient execution.",
      },
      {
        title: "Drilling, sampling & QAQC",
        text: "Drilling supervision, sampling protocols, and quality control processes to protect the reliability of generated data.",
      },
      {
        title: "Data management & technical reporting",
        text: "Database structuring, result synthesis, and clear reporting for technical committees, investors, and authorities.",
      },
      {
        title: "HSE & stakeholder relations",
        text: "Support for responsible operations with attention to safety, communities, regulatory obligations, and project reputation.",
      },
    ],
  },
  projects: {
    title: "Projects & milestones",
    intro:
      "NAS AFRIQUE LTD promotes a project approach focused on measurable progress: from target identification to work programme preparation, each milestone should create value and reduce uncertainty.",
    placeholder: "Strategic milestone",
    samples: [
      {
        name: "Exploration permit development",
        text: "Priority area scoping, field campaign preparation, and organisation of the information required for investment decisions.",
      },
      {
        name: "Technical and operating partnerships",
        text: "Collaboration with operators, consultancies, and financial partners to accelerate projects while maintaining high execution standards.",
      },
    ],
  },
  news: {
    title: "News",
    intro:
      "Articles, technical notes, and announcements; visual highlights from conferences, committees, and field work — all NAS AFRIQUE LTD updates on exploration, partnerships, and responsible project delivery in one place.",
    eventKicker: "Highlight",
    articlesSectionTitle: "Articles",
    eventsSectionTitle: "Events & highlights",
    eventsSectionLead:
      "A visual overview of our meetings and operations. Add images (jpg, png, webp) to the public/asset/event folder to grow this gallery.",
    readMore: "Read article",
    back: "All news",
    articleDescription: "Article",
    articleHighlights: "Key takeaways",
    articleRelated: "You may also like",
    articleSidebarTitle: "Want to go deeper?",
    articleSidebarLead:
      "Our team can help clarify this topic or discuss your permit and exploration needs.",
    articleContactCta: "Contact us",
    articleAllNewsCta: "All news",
  },
  events: {
    title: "Events",
    intro:
      "Explore NAS AFRIQUE LTD highlights: conferences, technical committees, field campaigns, and stakeholder meetings.",
    backToList: "Back to list",
    notFound: "This event could not be found or is no longer available.",
    emptyList:
      "No images yet: add files (jpg, png, webp) to the public/asset/event folder to display your events.",
    articleDescription: "Overview",
    articleHighlights: "Key points",
    articleRelated: "More highlights",
    articleSidebarTitle: "Planning something similar?",
    articleSidebarLead:
      "From trade shows to technical committees or campaign kick-offs, we can support operations and stakeholder communication.",
    articleContactCta: "Contact us",
    viewEvent: "View event",
  },
  contact: {
    title: "Contact",
    intro:
      "Tell us about your project, permit, or operational need. Our team will respond with an initial orientation aligned with your objectives.",
    heroLine1: "Let’s talk about",
    heroLine2: "your next mining project",
    heroLead:
      "A question, a permit to structure, or a field requirement? Our team listens and guides you with technical discipline and responsiveness.",
    whatsappHint: "Quick chat",
    whatsappCta: "Message us on WhatsApp",
    ctaCall: "Call us",
    ctaEmail: "Email us",
    addressLabel: "Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Availability",
    hoursBody:
      "Monday to Friday: by appointment. We schedule calls across time zones for partners in Burkina Faso and internationally.",
    formSectionKicker: "Write to us",
    formTitle: "Have a question? Get in touch.",
    formLead:
      "For information requests, partnerships, or exploration support, use this form or reach us by phone or email. We respond as promptly as possible.",
    mapTitle: "Map",
    mapOpen: "Open in OpenStreetMap",
    form: {
      name: "Full name",
      subject: "Subject",
      company: "Organisation",
      email: "Email address",
      phone: "Phone",
      message: "Message",
      submit: "Send message",
      sending: "Sending...",
      success: "Your message has been received. NAS AFRIQUE LTD will contact you shortly.",
      error: "The message could not be sent. Please retry or contact us directly by email.",
    },
    direct: "Contact details",
  },
  footer: {
    usefulLinksColumn: "Useful links",
    morePagesColumn: "Other pages",
    hoursTitle: "Hours",
    hoursBody:
      "Monday to Friday: by appointment. We schedule calls across time zones for partners in Burkina Faso and internationally.",
    newsletterTitle: "Newsletter",
    newsletterLead: "Stay informed about our updates and technical notes.",
    newsletterCta: "Subscribe",
    tagline:
      "Mineral exploration, field execution, and traceable data—so decisions are made with clarity.",
    ctaWriteUs: "Contact form",
    ctaWhatsApp: "WhatsApp",
    link: {
      presentation: "Overview",
      expertise: "Expertise & services",
      trackRecord: "Projects & milestones",
      newsroom: "News",
      commitments: "Commitments",
    },
    rights: "All rights reserved.",
    credit: "Designed with ❤️ by DATA Strategie Services",
  },
  whatsapp: {
    label: "Message NAS AFRIQUE LTD on WhatsApp",
  },
} as const;

export function getMessages(locale: Locale): Messages {
  return (locale === "fr" ? messagesFr : messagesEn) as Messages;
}

export function tagline(locale: Locale): string {
  return locale === "fr"
    ? `Exploration minière - ${site.zones.join(" & ")}`
    : `Mineral exploration - ${site.zones.join(" & ")}`;
}

export function description(locale: Locale): string {
  return locale === "fr"
    ? `${site.name} accompagne l'exploration minière, l'exécution terrain et la valorisation de projets au Burkina Faso et à l'international.`
    : `${site.name} supports mineral exploration, field execution, and project advancement in Burkina Faso and internationally.`;
}
