import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  PhoneCall,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { GUIDE_UI, KVK_FALLBACK, getDiseaseGuide } from "../data/treatmentGuide";
import { getGuideEntryByKey } from "../data/guideSlugs.js";
import { buildGuideSpeechText } from "../utils/speech.js";
import VoiceControls from "./VoiceControls.jsx";
import { pretty } from "../data/agroData";

const CATEGORY_CLASS = {
  fungal: "cat-fungal",
  bacterial: "cat-bacterial",
  viral: "cat-viral",
  pest: "cat-pest",
  nutrient: "cat-nutrient",
  healthy: "cat-healthy",
};

export default function TreatmentGuide({
  result,
  lang,
  topConfidence,
  isLowConfidence,
  isCloseMatch,
  onOpenGuide,
}) {
  if (!result?.prediction) return null;

  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const fallback = KVK_FALLBACK[lang] || KVK_FALLBACK.en;
  const guide = getDiseaseGuide(result.prediction);
  const guideEntry = getGuideEntryByKey(result.prediction);
  const conf = Number(topConfidence || 0);

  if (!guide) {
    return (
      <section
        className="surface-card guide-section"
        aria-label={ui.eyebrow}
        id="treatment-guide"
      >
        <div className="guide-header">
          <div>
            <span className="eyebrow">{ui.eyebrow}</span>
            <h3>{pretty(result.prediction)}</h3>
          </div>
          <span className="guide-conf-pill">
            {ui.confidenceLabel}: <strong>{conf.toFixed(2)}%</strong>
          </span>
        </div>
        <div className="guide-fallback-box" role="note">
          <PhoneCall size={19} />
          <div>
            <strong>{ui.noGuideTitle}</strong>
            <p>{fallback}</p>
          </div>
        </div>
      </section>
    );
  }

  const titleText = guide.title[lang] || guide.title.en;
  const catLabel = ui.categories[guide.category] || guide.category;
  const catClass = CATEGORY_CLASS[guide.category] || "cat-fungal";

  return (
    <section
      className="surface-card guide-section"
      aria-label={ui.eyebrow}
      id="treatment-guide"
    >
      {/* 1. Header: Disease Name, Confidence & Category */}
      <div className="guide-header">
        <div className="guide-title-block">
          <span className="eyebrow">{ui.eyebrow}</span>
          <div className="guide-title-row">
            <h3>{titleText}</h3>
            <span className={`guide-cat-badge ${catClass}`}>{catLabel}</span>
          </div>
          <small className="guide-meta-sub">
            {result.crop} · {pretty(result.prediction)}
          </small>
          {guideEntry && (
            <div className="guide-permalink-row">
              <a
                className="guide-permalink-btn"
                href={guideEntry.path}
                onClick={(e) => {
                  if (
                    onOpenGuide &&
                    e.button === 0 &&
                    !e.metaKey &&
                    !e.ctrlKey &&
                    !e.shiftKey &&
                    !e.altKey
                  ) {
                    e.preventDefault();
                    onOpenGuide(guideEntry.slug);
                  }
                }}
              >
                <span>
                  {lang === "te"
                    ? "పూర్తి మార్గదర్శకం చదవండి"
                    : "Read Full Guide"}
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        <div className="guide-conf-box">
          <span>{ui.confidenceLabel}</span>
          <strong className={isLowConfidence ? "low" : ""}>
            {conf.toFixed(2)}%
          </strong>
          <div className="progress-track guide-conf-track">
            <div
              className={`progress-fill ${isLowConfidence ? "low" : ""}`}
              style={{ width: `${Math.min(100, Math.max(0, conf))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Prominent Honest AI Warning */}
      <div className="guide-warning-banner" role="alert">
        <AlertTriangle size={20} />
        <div>
          <strong>{ui.disclaimerTitle}</strong>
          <p>{ui.disclaimerText}</p>
          {isLowConfidence && <p className="guide-warn-sub">{ui.lowConfReminder}</p>}
          {isCloseMatch && <p className="guide-warn-sub">{ui.closeMatchReminder}</p>}
        </div>
      </div>

      {/* Browser Text-to-Speech Voice Assistance */}
      <VoiceControls
        text={buildGuideSpeechText({
          guide,
          lang,
          isLowConfidence,
          isCloseMatch,
        })}
        lang={lang}
        label={
          lang === "te"
            ? "వ్యాధి మార్గదర్శకాన్ని వినండి"
            : "Listen to This Guide"
        }
      />

      {/* 2 & 3. Symptoms + Possible Causes */}
      <div className="guide-grid-2">
        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-symptom">
              <Stethoscope size={18} />
            </span>
            <h4>{ui.sections.symptoms}</h4>
          </div>
          <ul className="guide-list">
            {(guide.symptoms[lang] || guide.symptoms.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-cause">
              <HelpCircle size={18} />
            </span>
            <h4>{ui.sections.causes}</h4>
          </div>
          <ul className="guide-list">
            {(guide.causes[lang] || guide.causes.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* 4 & 5. Immediate Management + Prevention */}
      <div className="guide-grid-2">
        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-immediate">
              <Wrench size={18} />
            </span>
            <h4>{ui.sections.immediate}</h4>
          </div>
          <ol className="guide-list ordered">
            {(guide.immediate[lang] || guide.immediate.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </article>

        <article className="guide-card">
          <div className="guide-card-head">
            <span className="guide-icon-wrap icon-prevent">
              <ShieldCheck size={18} />
            </span>
            <h4>{ui.sections.prevention}</h4>
          </div>
          <ul className="guide-list">
            {(guide.prevention[lang] || guide.prevention.en).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* 6. Expert-Verified Medicine & Pesticide Recommendations */}
      <div className="guide-med-block">
        <div className="guide-block-head">
          <span className="guide-icon-wrap icon-med">
            {guide.category === "healthy" ? (
              <Sprout size={19} />
            ) : (
              <FlaskConical size={19} />
            )}
          </span>
          <h4>{ui.sections.medicines}</h4>
        </div>

        {guide.regulatoryNote && (
          <div className="guide-reg-note" role="note">
            <AlertTriangle size={17} />
            <span>{guide.regulatoryNote[lang] || guide.regulatoryNote.en}</span>
          </div>
        )}

        {guide.healthyNote && (
          <div className="guide-healthy-box">
            <CheckCircle2 size={19} />
            <span>{guide.healthyNote[lang] || guide.healthyNote.en}</span>
          </div>
        )}

        {guide.medicines.length > 0 && (
          <div className="guide-med-grid">
            {guide.medicines.map((med, idx) => (
              <article className="guide-med-card" key={`${med.name}-${idx}`}>
                <div className="guide-med-title">
                  <Activity size={16} />
                  <strong>{med.name}</strong>
                </div>
                <dl className="guide-med-dl">
                  <div>
                    <dt>{ui.medLabels.purpose}</dt>
                    <dd>{med.purpose[lang] || med.purpose.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.approvedFor}</dt>
                    <dd>{med.approvedFor[lang] || med.approvedFor.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.guidance}</dt>
                    <dd>{med.guidance[lang] || med.guidance.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.phi}</dt>
                    <dd>{med.phi[lang] || med.phi.en}</dd>
                  </div>
                  <div>
                    <dt>{ui.medLabels.precautions}</dt>
                    <dd>{med.precautions[lang] || med.precautions.en}</dd>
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
            <PhoneCall size={18} />
            <p>{fallback}</p>
          </div>
        )}
      </div>

      {/* 7. When to Contact an Agricultural Expert */}
      <article className="guide-expert-card">
        <div className="guide-card-head">
          <span className="guide-icon-wrap icon-expert">
            <PhoneCall size={18} />
          </span>
          <h4>{ui.sections.whenExpert}</h4>
        </div>
        <ul className="guide-list">
          {(guide.whenExpert[lang] || guide.whenExpert.en).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <div className="guide-helpline">{ui.helplineNote}</div>
      </article>
    </section>
  );
}
