import type { Locale } from "@/lib/i18n";

export type BlogPost = {
  slug: string;
  date: string;
  /** Visuel listes & accueil (public/). */
  imageSrc: string;
  imageAlt: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  /** Puces « points forts » (fiche article). */
  highlights: Record<Locale, readonly [string, string, string]>;
  paragraphs: Record<Locale, string[]>;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "exploration-responsable-2026",
    date: "2026-04-10",
    imageSrc: "/asset/imagemine.jpg",
    imageAlt: {
      fr: "Exploration minière et équipements terrain",
      en: "Mineral exploration and field equipment",
    },
    title: {
      fr: "Exploration responsable : la méthode NAS AFRIQUE LTD",
      en: "Responsible exploration: the NAS AFRIQUE LTD method",
    },
    excerpt: {
      fr: "Sécurité, données fiables, maîtrise des opérations et dialogue local : les fondations d'une campagne d'exploration crédible.",
      en: "Safety, reliable data, operational control, and local dialogue: the foundations of a credible exploration campaign.",
    },
    highlights: {
      fr: [
        "Protocoles terrain et reporting lisibles",
        "QAQC et traçabilité des données",
        "Dialogue structuré avec parties prenantes",
      ] as const,
      en: [
        "Clear field protocols and readable reporting",
        "QAQC and data traceability",
        "Structured stakeholder dialogue",
      ] as const,
    },
    paragraphs: {
      fr: [
        "L'exploration minière exige davantage qu'une présence sur le terrain. Elle demande une préparation rigoureuse, des protocoles clairs, une lecture précise des données et une capacité à rendre compte des résultats de manière transparente.",
        "NAS AFRIQUE LTD structure ses missions autour de quatre priorités : la sécurité des équipes, la qualité des informations collectées, le respect des parties prenantes et la production de livrables utiles à la décision.",
        "Cette approche permet aux partenaires techniques, financiers et institutionnels d'évaluer les projets sur des bases solides, avec une meilleure compréhension des risques, des opportunités et des prochaines étapes.",
      ],
      en: [
        "Mineral exploration requires more than field presence. It calls for rigorous preparation, clear protocols, precise data interpretation, and transparent reporting.",
        "NAS AFRIQUE LTD structures its assignments around four priorities: team safety, quality of collected information, respect for stakeholders, and decision-ready deliverables.",
        "This approach enables technical, financial, and institutional partners to assess projects on solid ground, with a clearer view of risks, opportunities, and next steps.",
      ],
    },
  },
  {
    slug: "partenariats-prospection",
    date: "2026-03-02",
    imageSrc: "/asset/Quisommenous.jpg",
    imageAlt: {
      fr: "Équipe et contexte de projet minier",
      en: "Team and mining project context",
    },
    title: {
      fr: "Construire des partenariats miniers plus efficaces",
      en: "Building more effective mining partnerships",
    },
    excerpt: {
      fr: "NAS AFRIQUE LTD accompagne les détenteurs de permis, investisseurs et opérateurs dans la structuration de programmes d'exploration mieux cadrés.",
      en: "NAS AFRIQUE LTD supports permit holders, investors, and operators in structuring better-scoped exploration programmes.",
    },
    highlights: {
      fr: [
        "Cadrage des priorités géologiques et financières",
        "Organisation des opérations et des livrables",
        "Discipline opérationnelle et crédibilité projet",
      ] as const,
      en: [
        "Alignment of geological and financial priorities",
        "Operations organisation and deliverables",
        "Operational discipline and project credibility",
      ] as const,
    },
    paragraphs: {
      fr: [
        "Chaque actif minier possède ses réalités : géologie, accessibilité, calendrier, contexte social, exigences réglementaires et objectifs financiers. Un partenariat efficace commence par une compréhension claire de ces paramètres.",
        "NAS AFRIQUE LTD intervient pour aider les porteurs de projets à définir les priorités, organiser les opérations terrain, sécuriser la qualité des données et préparer des livrables lisibles pour les décideurs.",
        "Notre objectif est simple : permettre aux projets de progresser avec méthode, crédibilité et discipline opérationnelle.",
      ],
      en: [
        "Every mining asset has its own realities: geology, access, timing, social context, regulatory expectations, and financial objectives. An effective partnership starts with a clear understanding of these parameters.",
        "NAS AFRIQUE LTD helps project owners define priorities, organise field operations, secure data quality, and prepare clear deliverables for decision-makers.",
        "Our objective is straightforward: help projects progress with method, credibility, and operational discipline.",
      ],
    },
  },
  {
    slug: "donnees-terrain-decision",
    date: "2026-02-12",
    imageSrc: "/asset/employemine.jpg",
    imageAlt: {
      fr: "Professionnels miniers en réunion sur le terrain",
      en: "Mining professionals in a field meeting",
    },
    title: {
      fr: "De la donnée terrain à la décision : lisibilité et traçabilité",
      en: "From field data to decisions: clarity and traceability",
    },
    excerpt: {
      fr: "Structurer la collecte, le QAQC et le reporting pour que géologues, opérateurs et financeurs partagent la même lecture des résultats.",
      en: "Structuring collection, QAQC, and reporting so geologists, operators, and financiers share one clear view of the results.",
    },
    highlights: {
      fr: [
        "Chaîne de données documentée de bout en bout",
        "Indicateurs QAQC visibles dans les livrables",
        "Arbitrages plus rapides entre phases de campagne",
      ] as const,
      en: [
        "End-to-end documented data chain",
        "QAQC indicators visible in deliverables",
        "Faster decisions between campaign phases",
      ] as const,
    },
    paragraphs: {
      fr: [
        "Les campagnes d’exploration produisent des volumes importants d’informations : géologie, géotechnique, géochimie, géophysique, forages, échantillons et contrôles qualité. Sans cadre commun, la décision se fragmente et les délais s’allongent.",
        "NAS AFRIQUE LTD privilégie des standards de collecte explicites, des contrôles QAQC systématiques et des restitutions lisibles pour chaque audience : technique, opérationnelle ou financière.",
        "L’objectif est une trajectoire de projet plus fluide : moins de zones d’ombre, plus de confiance partagée, et des transitions de phase mieux préparées.",
      ],
      en: [
        "Exploration campaigns generate large volumes of information: geology, geotechnics, geochemistry, geophysics, drilling, samples, and quality controls. Without a shared framework, decisions fragment and timelines slip.",
        "NAS AFRIQUE LTD favours explicit collection standards, systematic QAQC, and readable outputs for each audience: technical, operational, or financial.",
        "The aim is a smoother project path: fewer blind spots, more shared confidence, and better-prepared phase transitions.",
      ],
    },
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getSortedPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getSortedPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, limit);
}
