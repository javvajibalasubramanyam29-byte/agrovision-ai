import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  PhoneCall,
  ScanLine,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { GUIDE_UI, KVK_FALLBACK } from "../data/treatmentGuide.js";
import { GUIDE_ENTRIES, GUIDES_PATH } from "../data/guideSlugs.js";
import { buildGuideSpeechText } from "../utils/speech.js";
import VoiceControls from "./VoiceControls.jsx";

const CATEGORY_CLASS = {
  fungal: "cat-fungal",
  bacterial: "cat-bacterial",
  viral: "cat-viral",
  pest: "cat-pest",
  nutrient: "cat-nutrient",
  healthy: "cat-healthy",
};

const CROP_LABELS = {
  Tomato: { en: "Tomato", te: "టమాటా" },
  Chilli: { en: "Chilli", te: "మిరప" },
  Rice: { en: "Rice", te: "వరి" },
};

function GuideBodyBlocks({ guide, displayLang, headingLevel = "h2" }) {
  const ui = GUIDE_UI[displayLang] || GUIDE_UI.en;
  const fallback = KVK_FALLBACK[displayLang] || KVK_FALLBACK.en;
  const H = headingLevel;
  const HSub = headingLevel === "h2" ? "h3" : "h4";

  return (
    <div className="guide-article-blocks" lang={displayLang}>
      <div className="guide-grid-2">
        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-symptom">
              <Stethoscope size={18} aria-hidden="true" />
            </span>
            <H>{ui.sections.symptoms}</H>
          </div>
          <ul className="guide-list">
            {(guide.symptoms[displayLang] || guide.symptoms.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-cause">
              <HelpCircle size={18} aria-hidden="true" />
            </span>
            <H>{ui.sections.causes}</H>
          </div>
          <ul className="guide-list">
            {(guide.causes[displayLang] || guide.causes.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="guide-grid-2">
        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-immediate">
              <Wrench size={18} aria-hidden="true" />
            </span>
            <H>{ui.sections.immediate}</H>
          </div>
          <ol className="guide-list ordered">
            {(guide.immediate[displayLang] || guide.immediate.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </article>

        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-prevent">
              <ShieldCheck size={18} aria-hidden="true" />
            </span>
            <H>{ui.sections.prevention}</H>
          </div>
          <ul className="guide-list">
            {(guide.prevention[displayLang] || guide.prevention.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="guide-med-block">
        <div className="guide-block-head">
          <span className="guide-icon-wrap icon-med">
            {guide.category === "healthy" ? (
              <Sprout size={19} aria-hidden="true" />
            ) : (
              <FlaskConical size={19} aria-hidden="true" />
            )}
          </span>
          <H>{ui.sections.medicines}</H>
        </div>

        {guide.regulatoryNote && (
          <div className="guide-reg-note" role="note">
            <AlertTriangle size={17} aria-hidden="true" />
            <span>
              {guide.regulatoryNote[displayLang] || guide.regulatoryNote.en}
            </span>
          </div>
        )}

        {guide.healthyNote && (
          <div className="guide-healthy-box">
            <CheckCircle2 size={19} aria-hidden="true" />
            <span>{guide.healthyNote[displayLang] || guide.healthyNote.en}</span>
          </div>
        )}

        {guide.medicines.length > 0 && (
          <div className="guide-med-grid">
            {guide.medicines.map((med, idx) => (
              <article className="guide-med-card" key={`${med.name}-${idx}`}>
                <div className="guide-med-title">
                  <Activity size={16} aria-hidden="true" />
                  <HSub className="guide-med-heading">{med.name}</HSub>
                </div>
                <dl className="guide-med-dl">
                  <div>
                    <dt>{ui.medLabels.purpose}</dt>
                    <dd>{med.purpose[displayLang] || med.purpose.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.approvedFor}</dt>
                    <dd>{med.approvedFor[displayLang] || med.approvedFor.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.guidance}</dt>
                    <dd>{med.guidance[displayLang] || med.guidance.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.phi}</dt>
                    <dd>{med.phi[displayLang] || med.phi.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.precautions}</dt>
                    <dd>{med.precautions[displayLang] || med.precautions.en}</dd>
                  </div>
                </dl>
                <div className="guide-med-source">
                  <span>{ui.medLabels.source}:</span> {med.source}
                </div>
              </article>
            ))}
          </div>
        )}

        {guide.showFallbackNotice && (
          <div className="guide-fallback-box" role="note">
            <PhoneCall size={18} aria-hidden="true" />
            <p>{fallback}</p>
          </div>
        )}
      </div>

      <article className="guide-expert-card">
        <div className="guide-card-head">
          <span className="guide-icon-wrap icon-expert">
            <PhoneCall size={18} aria-hidden="true" />
          </span>
          <H>{ui.sections.whenExpert}</H>
        </div>
        <ul className="guide-list">
          {(guide.whenExpert[displayLang] || guide.whenExpert.en).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <div className="guide-helpline">{ui.helplineNote}</div>
      </article>
    </div>
  );
}

export default function GuideArticle({
  entry,
  lang = "en",
  onNavigate,
  onOpenGuide,
}) {
  if (!entry) return null;

  const { guide, crop, category, slug } = entry;
  const primaryLang = lang === "te" ? "te" : "en";
  const secondaryLang = primaryLang === "en" ? "te" : "en";
  const primaryUi = GUIDE_UI[primaryLang];
  const secondaryUi = GUIDE_UI[secondaryLang];
  const catClass = CATEGORY_CLASS[category] || "cat-fungal";
  const cropLabel = CROP_LABELS[crop]?.[primaryLang] || crop;

  const related = GUIDE_ENTRIES.filter(
    (item) => item.crop === crop && item.slug !== slug
  );

  function handleNavClick(e, targetPage, cropName) {
    if (
      onNavigate &&
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      onNavigate(targetPage, cropName);
    }
  }

  function handleRelatedClick(e, nextSlug) {
    if (
      onOpenGuide &&
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      onOpenGuide(nextSlug);
    }
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav className="guide-breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => handleNavClick(e, "home")}>
              {primaryLang === "te" ? "హోమ్" : "Home"}
            </a>
            <span aria-hidden="true">/</span>
            <a href={GUIDES_PATH} onClick={(e) => handleNavClick(e, "guides")}>
              {primaryLang === "te" ? "వ్యాధి మార్గదర్శకాలు" : "Disease Guides"}
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{guide.title[primaryLang]}</span>
          </nav>

          <div className="guide-article-badges">
            <span className="guides-crop-pill">{cropLabel}</span>
            <span className={`guide-cat-badge ${catClass}`}>
              {primaryUi.categories[category] || category}
            </span>
          </div>

          <h1>{guide.title[primaryLang]}</h1>
          <p className="guide-article-subtitle" lang={secondaryLang}>
            {guide.title[secondaryLang]}
          </p>

          <div className="guide-article-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate && onNavigate("detect", crop)}
            >
              <ScanLine size={15} aria-hidden="true" />
              {primaryLang === "te"
                ? `${cropLabel} ఆకును AIతో పరీక్షించు`
                : `Scan a ${crop} Leaf with AI`}
            </button>
            <a
              className="btn btn-secondary btn-sm"
              href={GUIDES_PATH}
              onClick={(e) => handleNavClick(e, "guides")}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {primaryLang === "te" ? "అన్ని 24 మార్గదర్శకాలు" : "All 24 Guides"}
            </a>
            <a className="btn btn-ghost btn-sm" href={`#guide-${secondaryLang}`}>
              {secondaryLang === "te"
                ? "తెలుగులో చదవండి ↓"
                : "Read in English ↓"}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container guide-article-wrap">
          <div className="guide-warning-banner" role="note">
            <AlertTriangle size={20} aria-hidden="true" />
            <div>
              <strong>{primaryUi.disclaimerTitle}</strong>
              <p>{primaryUi.disclaimerText}</p>
            </div>
          </div>

          <VoiceControls
            text={buildGuideSpeechText({ guide, lang: primaryLang })}
            lang={primaryLang}
            label={
              primaryLang === "te"
                ? "పూర్తి తెలుగు మార్గదర్శకాన్ని వినండి"
                : "Listen to English Guide"
            }
          />

          {/* Primary language guide content (full structured article) */}
          <GuideBodyBlocks
            guide={guide}
            displayLang={primaryLang}
            headingLevel="h2"
          />

          {/* Companion bilingual guide section (always visible for both languages & search engines) */}
          <section
            className="guide-bilingual-section"
            id={`guide-${secondaryLang}`}
            lang={secondaryLang}
          >
            <div className="guide-bilingual-head">
              <span className="eyebrow">
                {secondaryLang === "te"
                  ? "తెలుగు మార్గదర్శకం (Telugu Guide)"
                  : "English Guide (ఇంగ్లీష్ మార్గదర్శకం)"}
              </span>
              <h2>{guide.title[secondaryLang]}</h2>
            </div>

            <div className="guide-warning-banner" role="note">
              <AlertTriangle size={18} aria-hidden="true" />
              <div>
                <strong>{secondaryUi.disclaimerTitle}</strong>
                <p>{secondaryUi.disclaimerText}</p>
              </div>
            </div>

            <VoiceControls
              text={buildGuideSpeechText({ guide, lang: secondaryLang })}
              lang={secondaryLang}
              label={
                secondaryLang === "te"
                  ? "పూర్తి తెలుగు మార్గదర్శకాన్ని వినండి"
                  : "Listen to English Guide"
              }
            />

            <GuideBodyBlocks
              guide={guide}
              displayLang={secondaryLang}
              headingLevel="h3"
            />
          </section>

          {/* Related Guides (internal linking for same crop) */}
          {related.length > 0 && (
            <section className="guides-related">
              <div className="guides-group-head">
                <h2>
                  {primaryLang === "te"
                    ? `ఇతర ${cropLabel} మార్గదర్శకాలు`
                    : `More ${crop} Guides`}
                </h2>
                <a
                  href={GUIDES_PATH}
                  onClick={(e) => handleNavClick(e, "guides")}
                  className="guides-related-all"
                >
                  {primaryLang === "te" ? "అన్నీ చూడండి" : "View all"}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="guides-related-grid">
                {related.map((item) => (
                  <a
                    key={item.slug}
                    className="guides-related-link"
                    href={item.path}
                    onClick={(e) => handleRelatedClick(e, item.slug)}
                  >
                    <span>
                      <strong>{item.guide.title[primaryLang]}</strong>
                      <small>{item.guide.title[secondaryLang]}</small>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
