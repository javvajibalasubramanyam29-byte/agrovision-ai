// Canonical URL slug mapping and SEO metadata for all 24 AgroVision AI disease guides.
// Strictly separate from AI prediction logic and model class ordering.

import { ALL_GUIDE_KEYS, DISEASE_GUIDE } from "./treatmentGuide.js";

export const SITE_ORIGIN = "https://agrovision-ai-balu.vercel.app";
export const GUIDES_PATH = "/guides";

export const GUIDE_SLUG_BY_KEY = {
  // Tomato (10)
  Tomato_Bacterial_spot: "tomato-bacterial-spot",
  Tomato_Early_blight: "tomato-early-blight",
  Tomato_Late_blight: "tomato-late-blight",
  Tomato_Leaf_Mold: "tomato-leaf-mold",
  Tomato_Septoria_leaf_spot: "tomato-septoria-leaf-spot",
  Tomato_Spider_mites_Two_spotted_spider_mite: "tomato-two-spotted-spider-mite",
  Tomato__Target_Spot: "tomato-target-spot",
  Tomato__Tomato_YellowLeaf__Curl_Virus: "tomato-yellow-leaf-curl-virus",
  Tomato__Tomato_mosaic_virus: "tomato-mosaic-virus",
  Tomato_healthy: "tomato-healthy",

  // Chilli (6)
  "Bacterial Spot": "chilli-bacterial-spot",
  "Cercospora Leaf Spot": "chilli-cercospora-leaf-spot",
  "Curl Virus": "chilli-leaf-curl-virus",
  "Healthy Leaf": "chilli-healthy",
  "Nutrition Deficiency": "chilli-nutrition-deficiency",
  "White spot": "chilli-white-spot",

  // Rice (8)
  "Bacterial Leaf Blight": "rice-bacterial-leaf-blight",
  "Brown Spot": "rice-brown-spot",
  "Healthy Rice Leaf": "rice-healthy",
  "Leaf Blast": "rice-leaf-blast",
  "Leaf scald": "rice-leaf-scald",
  "Narrow Brown Leaf Spot": "rice-narrow-brown-leaf-spot",
  "Rice Hispa": "rice-hispa",
  "Sheath Blight": "rice-sheath-blight",
};

export const GUIDE_ENTRIES = ALL_GUIDE_KEYS.filter(
  (key) => Boolean(GUIDE_SLUG_BY_KEY[key] && DISEASE_GUIDE[key])
).map((key) => {
  const guide = DISEASE_GUIDE[key];
  const slug = GUIDE_SLUG_BY_KEY[key];
  const path = `${GUIDES_PATH}/${slug}`;
  return {
    key,
    slug,
    path,
    canonicalUrl: `${SITE_ORIGIN}${path}`,
    crop: guide.crop,
    category: guide.category,
    guide,
  };
});

const ENTRY_BY_SLUG = new Map(GUIDE_ENTRIES.map((e) => [e.slug, e]));
const ENTRY_BY_KEY = new Map(GUIDE_ENTRIES.map((e) => [e.key, e]));

export function getGuideEntryBySlug(slug) {
  return ENTRY_BY_SLUG.get(String(slug || "").trim().toLowerCase()) || null;
}

export function getGuideEntryByKey(key) {
  return ENTRY_BY_KEY.get(String(key || "").trim()) || null;
}

export function getGuidePathByKey(key) {
  const entry = getGuideEntryByKey(key);
  return entry ? entry.path : null;
}

export function parseGuideSlugFromPath(pathname) {
  const clean = String(pathname || "").replace(/\/+$/, "");
  if (!clean.startsWith(`${GUIDES_PATH}/`)) return null;
  const slug = clean.slice(GUIDES_PATH.length + 1);
  if (!slug || slug.includes("/")) return null;
  return getGuideEntryBySlug(slug) ? slug.toLowerCase() : null;
}

function truncateText(text, maxLen = 158) {
  const normalized = String(text || "").replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLen) return normalized;
  return `${normalized.slice(0, maxLen - 1).trimEnd()}…`;
}

export function getGuideSeoMeta(entry) {
  const titleEn = entry.guide.title.en;
  const firstSymptom = entry.guide.symptoms?.en?.[0] || "";
  const isHealthy = entry.category === "healthy";
  const title = isHealthy
    ? `${titleEn} Care Guide (EN & TE) | AgroVision AI`
    : `${titleEn} Guide: Symptoms & Management | AgroVision AI`;
  const description = isHealthy
    ? truncateText(
        `English and Telugu guide to identifying a ${titleEn.toLowerCase()} and preventive crop-care practices. ${firstSymptom}`
      )
    : truncateText(
        `Bilingual English & Telugu guide for ${titleEn}: symptoms, causes, management, prevention, and expert precautions. ${firstSymptom}`
      );

  return {
    title,
    description,
    canonicalUrl: entry.canonicalUrl,
  };
}

export const PAGE_SEO_META = {
  home: {
    title: "AgroVision AI | Crop Intelligence",
    description:
      "AgroVision AI - bilingual English and Telugu crop health monitoring, leaf disease screening, and disease management guides for Tomato, Chilli, and Rice.",
    canonicalUrl: `${SITE_ORIGIN}/`,
  },
  detect: {
    title: "AI Leaf Disease Detection | AgroVision AI",
    description:
      "Upload a clear Tomato, Chilli, or Rice leaf photo for instant TensorFlow Lite disease screening with top-3 probabilities and bilingual guidance.",
    canonicalUrl: `${SITE_ORIGIN}/`,
  },
  crops: {
    title: "Supported Crops & Disease Classes | AgroVision AI",
    description:
      "Explore AgroVision AI's supported crops — Tomato (10 classes), Chilli (6 classes), and Rice (8 classes) — with linked disease guides.",
    canonicalUrl: `${SITE_ORIGIN}/`,
  },
  about: {
    title: "About AgroVision AI | Models, Datasets & Limitations",
    description:
      "Learn how AgroVision AI screens crop leaves, which datasets and models are deployed, and responsible AI limitations.",
    canonicalUrl: `${SITE_ORIGIN}/`,
  },
  privacy: {
    title: "Privacy Policy | AgroVision AI",
    description:
      "Read AgroVision AI's bilingual English and Telugu Privacy Policy covering in-memory image processing, server logs, and data practices.",
    canonicalUrl: `${SITE_ORIGIN}/privacy`,
  },
  guides: {
    title: "Crop Disease Guides: Tomato, Chilli & Rice | AgroVision AI",
    description:
      "Browse all 24 bilingual English & Telugu disease guides for Tomato (10), Chilli (6), and Rice (8) — symptoms, causes, management, prevention, and precautions.",
    canonicalUrl: `${SITE_ORIGIN}${GUIDES_PATH}`,
  },
};
