import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { GUIDE_UI } from "../data/treatmentGuide.js";
import { GUIDE_ENTRIES, GUIDES_PATH } from "../data/guideSlugs.js";

const CROP_FILTERS = [
  { id: "All", en: "All Crops", te: "అన్ని పంటలు" },
  { id: "Tomato", en: "Tomato", te: "టమాటా" },
  { id: "Chilli", en: "Chilli", te: "మిరప" },
  { id: "Rice", en: "Rice", te: "వరి" },
];

const CROP_HEADINGS = {
  Tomato: { en: "Tomato Disease Guides", te: "టమాటా వ్యాధి మార్గదర్శకాలు" },
  Chilli: { en: "Chilli Disease Guides", te: "మిరప వ్యాధి మార్గదర్శకాలు" },
  Rice: { en: "Rice Disease Guides", te: "వరి వ్యాధి మార్గదర్శకాలు" },
};

const CATEGORY_CLASS = {
  fungal: "cat-fungal",
  bacterial: "cat-bacterial",
  viral: "cat-viral",
  pest: "cat-pest",
  nutrient: "cat-nutrient",
  healthy: "cat-healthy",
};

export default function GuidesIndex({
  lang = "en",
  initialCropFilter = "All",
  onOpenGuide,
  onNavigate,
}) {
  const [selectedCrop, setSelectedCrop] = useState(
    CROP_FILTERS.some((c) => c.id === initialCropFilter) ? initialCropFilter : "All"
  );
  const [query, setQuery] = useState("");
  const ui = GUIDE_UI[lang] || GUIDE_UI.en;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDE_ENTRIES.filter((entry) => {
      if (selectedCrop !== "All" && entry.crop !== selectedCrop) return false;
      if (!q) return true;
      return (
        entry.guide.title.en.toLowerCase().includes(q) ||
        entry.guide.title.te.toLowerCase().includes(q) ||
        entry.crop.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.key.toLowerCase().includes(q)
      );
    });
  }, [selectedCrop, query]);

  const grouped = useMemo(() => {
    const order = ["Tomato", "Chilli", "Rice"];
    return order
      .map((cropName) => ({
        crop: cropName,
        items: filtered.filter((e) => e.crop === cropName),
      }))
      .filter((g) => g.items.length > 0);
  }, [filtered]);

  function handleGuideClick(e, slug) {
    if (
      onOpenGuide &&
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      onOpenGuide(slug);
    }
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav className="guide-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigate && e.button === 0 && !e.metaKey && !e.ctrlKey) {
                  e.preventDefault();
                  onNavigate("home");
                }
              }}
            >
              {lang === "te" ? "హోమ్" : "Home"}
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              {lang === "te" ? "వ్యాధి మార్గదర్శకాలు" : "Disease Guides"}
            </span>
          </nav>

          <span className="eyebrow">
            {lang === "te"
              ? "తెలుగు & ఇంగ్లీష్ సూచన లైబ్రరీ"
              : "English & Telugu Reference Library"}
          </span>
          <h1>
            {lang === "te"
              ? "పంట వ్యాధి మార్గదర్శకాలు (24)"
              : "Crop Disease Guides (24)"}
          </h1>
          <p>
            {lang === "te"
              ? "టమాటా (10), మిరప (6) మరియు వరి (8) పంటలకు చెందిన మొత్తం 24 వ్యాధి లక్షణాలు, కారణాలు, నివారణ పద్ధతులు మరియు ధృవీకరించిన జాగ్రత్తలను ఫోటో అప్‌లోడ్ లేకుండానే నేరుగా చదవండి."
              : "Read all 24 bilingual guides for Tomato (10), Chilli (6), and Rice (8) — symptoms, causes, management, prevention, and verified precautions — directly without uploading an image."}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container guides-wrap">
          <div className="guides-controls">
            <div className="guides-tabs" role="tablist" aria-label="Filter guides by crop">
              {CROP_FILTERS.map((cf) => {
                const count =
                  cf.id === "All"
                    ? GUIDE_ENTRIES.length
                    : GUIDE_ENTRIES.filter((e) => e.crop === cf.id).length;
                const active = selectedCrop === cf.id;
                return (
                  <button
                    key={cf.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`guides-tab ${active ? "active" : ""}`}
                    onClick={() => setSelectedCrop(cf.id)}
                  >
                    <span>{lang === "te" ? cf.te : cf.en}</span>
                    <span className="guides-tab-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <label className="guides-search">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "te"
                    ? "వ్యాధి పేరు వెతకండి..."
                    : "Search disease guides..."
                }
                aria-label={
                  lang === "te" ? "వ్యాధి మార్గదర్శకాలు వెతకండి" : "Search disease guides"
                }
              />
            </label>
          </div>

          {grouped.length === 0 ? (
            <div className="surface-card guides-empty">
              <BookOpen size={24} aria-hidden="true" />
              <p>
                {lang === "te"
                  ? "మీ శోధనకు సరిపోలే మార్గదర్శకాలు కనిపించలేదు."
                  : "No disease guides matched your search."}
              </p>
            </div>
          ) : (
            grouped.map((group) => (
              <section
                className="guides-group"
                key={group.crop}
                id={`guides-${group.crop.toLowerCase()}`}
              >
                <div className="guides-group-head">
                  <h2>
                    {lang === "te"
                      ? CROP_HEADINGS[group.crop].te
                      : CROP_HEADINGS[group.crop].en}
                  </h2>
                  <span className="guides-group-count">
                    {group.items.length}{" "}
                    {lang === "te" ? "మార్గదర్శకాలు" : group.items.length === 1 ? "guide" : "guides"}
                  </span>
                </div>

                <div className="guides-grid">
                  {group.items.map((entry) => {
                    const catClass = CATEGORY_CLASS[entry.category] || "cat-fungal";
                    const catLabel = ui.categories[entry.category] || entry.category;
                    const primaryTitle =
                      lang === "te" ? entry.guide.title.te : entry.guide.title.en;
                    const secondaryTitle =
                      lang === "te" ? entry.guide.title.en : entry.guide.title.te;
                    const preview =
                      entry.guide.symptoms[lang]?.[0] || entry.guide.symptoms.en[0] || "";

                    return (
                      <article className="guides-card" key={entry.slug}>
                        <div className="guides-card-top">
                          <span className="guides-crop-pill">
                            {lang === "te"
                              ? CROP_FILTERS.find((c) => c.id === entry.crop)?.te || entry.crop
                              : entry.crop}
                          </span>
                          <span className={`guide-cat-badge ${catClass}`}>
                            {catLabel}
                          </span>
                        </div>

                        <h3>
                          <a
                            href={entry.path}
                            onClick={(e) => handleGuideClick(e, entry.slug)}
                          >
                            {primaryTitle}
                          </a>
                        </h3>
                        <p className="guides-card-alt">{secondaryTitle}</p>
                        <p className="guides-card-desc">{preview}</p>

                        <a
                          className="guides-card-link"
                          href={entry.path}
                          onClick={(e) => handleGuideClick(e, entry.slug)}
                        >
                          <span>
                            {lang === "te" ? "పూర్తి మార్గదర్శకం చదవండి" : "Read Full Guide"}
                          </span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))
          )}

          <div className="guide-warning-banner guides-index-note" role="note">
            <BookOpen size={19} aria-hidden="true" />
            <div>
              <strong>{ui.disclaimerTitle}</strong>
              <p>
                {lang === "te"
                  ? "ఈ మార్గదర్శకాలు విద్యా మరియు ప్రాథమిక పరీక్ష కోసం మాత్రమే. మందులు వాడే ముందు ఎల్లప్పుడూ మీ స్థానిక వ్యవసాయ అధికారి లేదా KVK (1800-180-1551)ను సంప్రదించండి."
                  : "These guides are educational references based on existing verified AgroVision AI content. Always confirm suspected diseases and product labels with your local agricultural officer or KVK (1800-180-1551)."}
              </p>
            </div>
          </div>

          <p className="small-note" style={{ marginTop: 0 }}>
            <a href={`${GUIDES_PATH}`} style={{ display: "none" }}>
              Guides
            </a>
            {lang === "te"
              ? "గమనిక: వేరుశెనగ మరియు పత్తి AI మోడళ్లు ఇంకా అందుబాటులో లేవు ('త్వరలో వస్తుంది')."
              : "Note: Groundnut and Cotton models and guides remain Coming Soon until trained and verified."}
          </p>
        </div>
      </section>
    </>
  );
}
