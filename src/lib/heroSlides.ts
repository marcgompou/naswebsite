import fs from "fs";
import path from "path";
import type { Locale } from "@/lib/i18n";

const IMAGE_EXT = /\.(jpe?g|png|webp|gif)$/i;

function sortImageNames(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function isBannerBasename(base: string): boolean {
  const noExt = base.replace(/\.[^.]+$/i, "").toLowerCase();
  return noExt.startsWith("banniere") || noExt.startsWith("bannière") || noExt.startsWith("banner");
}

function listImagesInDir(absDir: string): string[] {
  if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) return [];
  return fs
    .readdirSync(absDir)
    .filter((f) => IMAGE_EXT.test(f) && !fs.statSync(path.join(absDir, f)).isDirectory())
    .sort(sortImageNames);
}

/**
 * Chemins publics des visuels hero : bannière à la racine de `public/asset`
 * (nom commençant par banniere / banner), puis toutes les images de `public/asset/slide`.
 */
export function getHeroSlideImagePaths(): string[] {
  const cwd = process.cwd();
  const assetDir = path.join(cwd, "public", "asset");
  const slideDir = path.join(assetDir, "slide");

  const inAssetRoot = listImagesInDir(assetDir);
  const bannerFiles = inAssetRoot.filter(isBannerBasename).sort(sortImageNames);
  const bannerPaths = bannerFiles.map((f) => `/asset/${f}`);

  const slideFiles = listImagesInDir(slideDir);
  const slidePaths = slideFiles.map((f) => `/asset/slide/${f}`);

  const seen = new Set<string>();
  const out: string[] = [];
  for (const p of [...bannerPaths, ...slidePaths]) {
    if (seen.has(p)) continue;
    seen.add(p);
    out.push(p);
  }

  if (out.length === 0) {
    const fallback = path.join(assetDir, "imagemine.jpg");
    if (fs.existsSync(fallback)) {
      return ["/asset/imagemine.jpg"];
    }
  }

  return out;
}

type SlideCopy = { alt: string; badge: string; headline: string; lead: string };

const slideTemplates: Record<Locale, readonly SlideCopy[]> = {
  fr: [
    {
      alt: "Engins et terrassement sur un site d'exploration minière",
      badge: "Exploration minière & développement d'actifs",
      headline: "Révéler le potentiel minier avec méthode, intégrité et ambition",
      lead:
        "NAS AFRIQUE LTD accompagne la découverte, l'évaluation et la valorisation de projets miniers avec une approche fondée sur la rigueur technique, la sécurité des opérations et la confiance des parties prenantes.",
    },
    {
      alt: "Vue aérienne d'une installation minière et de ses infrastructures",
      badge: "Infrastructures & lisibilité projet",
      headline: "Des projets lisibles pour les partenaires techniques et financiers.",
      lead:
        "Des livrables clairs, une documentation structurée et une communication maîtrisée pour sécuriser la compréhension des enjeux à chaque étape d'avancement.",
    },
    {
      alt: "Engins de chantier sur piste minière sous ciel ouvert",
      badge: "Exécution terrain",
      headline: "Une présence terrain pensée pour les standards internationaux.",
      lead:
        "Logistique, sécurité et coordination des équipes : nous alignons l'exécution sur vos objectifs géologiques et sur les attentes de vos financeurs.",
    },
    {
      alt: "Campagne d'exploration et suivi des travaux sur permis",
      badge: "Programmes d'exploration",
      headline: "Des campagnes cadrées pour avancer avec clarté et traçabilité.",
      lead:
        "Du cadrage des priorités à la préparation des phases de travaux, chaque jalon vise à réduire l'incertitude et à créer de la valeur pour le projet.",
    },
    {
      alt: "Équipements de forage et installation de chantier",
      badge: "Forage & échantillonnage",
      headline: "Une supervision attentive pour protéger la qualité des données.",
      lead:
        "Protocoles, QAQC et suivi des opérations : nous travaillons à des résultats exploitables pour l'analyse, l'audit et la décision.",
    },
    {
      alt: "Logistique et sécurité sur site minier",
      badge: "HSE & conduite responsable",
      headline: "La sécurité et la rigueur comme conditions d'une exécution durable.",
      lead:
        "Une culture HSE intégrée aux opérations, avec attention portée aux équipes, aux communautés et aux obligations réglementaires.",
    },
    {
      alt: "Analyse et préparation des livrables techniques",
      badge: "Reporting & décision",
      headline: "Des livrables lisibles pour décider et engager les parties prenantes.",
      lead:
        "Synthèses techniques, bases structurées et restitution claire des résultats pour les comités, investisseurs et autorités.",
    },
    {
      alt: "Coordination avec partenaires et autorités",
      badge: "Parties prenantes",
      headline: "Un dialogue structuré au service de la crédibilité du projet.",
      lead:
        "Institutions, partenaires techniques et communautés : une coordination régulière pour renforcer la transparence et la confiance.",
    },
    {
      alt: "Prospection et acquisition de données terrain",
      badge: "Données & traçabilité",
      headline: "Des protocoles pour des données exploitables et auditables.",
      lead:
        "Chaîne de custody, contrôles et documentation : des données prêtes à soutenir vos analyses et vos engagements de reporting.",
    },
    {
      alt: "Préparation de phases de travaux et jalons",
      badge: "Jalons & valeur",
      headline: "Chaque étape doit réduire l'incertitude et créer de la valeur.",
      lead:
        "Nous aidons à prioriser les investissements terrain et à structurer les informations utiles à la suite du programme.",
    },
    {
      alt: "Mobilisation d'équipes sur plusieurs zones",
      badge: "Burkina Faso & international",
      headline: "Une organisation terrain adaptée à vos zones d'intervention.",
      lead:
        "Mobilisation, standards d'exécution et coordination : une approche cohérente que vous opériez en Afrique de l'Ouest ou sur d'autres périmètres.",
    },
    {
      alt: "Vision d'ensemble du projet minier",
      badge: "Stratégie minière",
      headline: "Aligner géologie, finance et exigences réglementaires.",
      lead:
        "Un appui à la structuration du projet pour concilier objectifs techniques, calendrier et attentes des parties prenantes.",
    },
  ],
  en: [
    {
      alt: "Earthmoving equipment on a mineral exploration site",
      badge: "Mineral exploration & asset development",
      headline: "Unlocking mineral potential with method, integrity, and ambition",
      lead:
        "NAS AFRIQUE LTD supports the discovery, assessment, and advancement of mining projects through technical discipline, safe field execution, and trusted stakeholder engagement.",
    },
    {
      alt: "Aerial view of a mining plant and infrastructure",
      badge: "Infrastructure & project clarity",
      headline: "Clear projects for technical and financial partners.",
      lead:
        "Structured documentation and controlled communication so risks, milestones, and geological narratives remain easy to follow at every stage.",
    },
    {
      alt: "Construction machinery on an open-pit mining road",
      badge: "Field execution",
      headline: "Field presence shaped for international standards.",
      lead:
        "Logistics, safety, and team coordination aligned with your geological objectives and the expectations of investors and partners.",
    },
    {
      alt: "Exploration campaign and permit site operations",
      badge: "Exploration programmes",
      headline: "Well-scoped campaigns to move forward with clarity and traceability.",
      lead:
        "From priority setting to work programme preparation, each milestone aims to reduce uncertainty and strengthen project value.",
    },
    {
      alt: "Drilling equipment and site setup",
      badge: "Drilling & sampling",
      headline: "Close supervision to protect data quality.",
      lead:
        "Protocols, QAQC, and operational oversight focused on results you can analyse, audit, and defend in front of committees.",
    },
    {
      alt: "Logistics and safety on a mining site",
      badge: "HSE & responsible operations",
      headline: "Safety and discipline as foundations of sustainable execution.",
      lead:
        "An HSE culture embedded in day-to-day operations, with attention to people, communities, and regulatory obligations.",
    },
    {
      alt: "Technical deliverables and analysis",
      badge: "Reporting & decisions",
      headline: "Readable outputs to support decisions and stakeholders.",
      lead:
        "Technical synthesis, structured datasets, and clear restitution of results for boards, financiers, and authorities.",
    },
    {
      alt: "Coordination with partners and authorities",
      badge: "Stakeholders",
      headline: "Structured dialogue to strengthen project credibility.",
      lead:
        "Institutions, technical partners, and communities—regular coordination to reinforce transparency and trust.",
    },
    {
      alt: "Field prospecting and data acquisition",
      badge: "Data & traceability",
      headline: "Protocols designed for usable, auditable datasets.",
      lead:
        "Chain of custody, controls, and documentation so your data supports analysis and reporting commitments.",
    },
    {
      alt: "Work programme preparation and milestones",
      badge: "Milestones & value",
      headline: "Each step should reduce uncertainty and create value.",
      lead:
        "We help prioritise field investments and organise information for the next phase of the programme.",
    },
    {
      alt: "Team mobilisation across multiple areas",
      badge: "Burkina Faso & international",
      headline: "Field organisation suited to your areas of operation.",
      lead:
        "Mobilisation, execution standards, and coordination—a consistent approach in West Africa and beyond.",
    },
    {
      alt: "Overall view of the mining project",
      badge: "Mining strategy",
      headline: "Aligning geology, finance, and regulatory expectations.",
      lead:
        "Support to structure the project so technical goals, timelines, and stakeholder requirements stay aligned.",
    },
  ],
};

export type HeroSlide = { src: string; alt: string; badge: string; headline: string; lead: string };

export function getHeroSlides(locale: Locale): HeroSlide[] {
  const paths = getHeroSlideImagePaths();
  const templates = slideTemplates[locale];
  if (paths.length === 0) {
    return [];
  }
  return paths.map((src, i) => {
    const t = templates[i % templates.length]!;
    return {
      src,
      alt: `${t.alt} (${i + 1})`,
      badge: t.badge,
      headline: t.headline,
      lead: t.lead,
    };
  });
}
