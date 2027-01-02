// Reusable Web Speech API (speechSynthesis) helper for AgroVision AI.
// Zero paid APIs, zero external network calls, zero backend changes.
// Strictly prevents overlapping speech via a single active controller.

import { GUIDE_UI, KVK_FALLBACK } from "../data/treatmentGuide.js";

export const SPEECH_LANG_MAP = {
  en: "en-IN",
  te: "te-IN",
};

let activeStopCallback = null;
let activeControllerId = null;
let globalGeneration = 0;

export function isSpeechSupported() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function getSpeechLang(lang) {
  return SPEECH_LANG_MAP[lang === "te" ? "te" : "en"];
}

export function getAvailableVoices() {
  if (!isSpeechSupported()) return [];
  try {
    return window.speechSynthesis.getVoices() || [];
  } catch {
    return [];
  }
}

export function pickBestVoice(voices, bcp47) {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  const target = String(bcp47 || "en-IN").toLowerCase();
  const prefix = target.split("-")[0];

  const exact = voices.find((v) => String(v.lang || "").toLowerCase() === target);
  if (exact) return exact;

  const sameRegionPrefix = voices.find((v) =>
    String(v.lang || "").toLowerCase().startsWith(`${prefix}-`)
  );
  if (sameRegionPrefix) return sameRegionPrefix;

  const sameLang = voices.find(
    (v) => String(v.lang || "").toLowerCase().split("-")[0] === prefix
  );
  if (sameLang) return sameLang;

  return null;
}

export function hasLanguageVoice(voices, bcp47) {
  if (!Array.isArray(voices) || voices.length === 0) return false;
  return Boolean(pickBestVoice(voices, bcp47));
}

export function chunkSpeechText(text, maxLen = 220) {
  const normalized = String(text || "").replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  // Split on sentence boundaries while retaining natural pauses.
  const sentences = normalized
    .split(/(?<=[.!?।;:])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks = [];
  let current = "";

  const pushLongSentence = (sentence) => {
    const parts = sentence.split(/,\s+/);
    let partBuf = "";
    for (const part of parts) {
      const candidate = partBuf ? `${partBuf}, ${part}` : part;
      if (candidate.length <= maxLen) {
        partBuf = candidate;
      } else {
        if (partBuf) chunks.push(partBuf);
        if (part.length <= maxLen) {
          partBuf = part;
        } else {
          // Hard split on whitespace for very long unbroken phrases.
          const words = part.split(" ");
          let wordBuf = "";
          for (const word of words) {
            const wc = wordBuf ? `${wordBuf} ${word}` : word;
            if (wc.length <= maxLen) {
              wordBuf = wc;
            } else {
              if (wordBuf) chunks.push(wordBuf);
              wordBuf = word;
            }
          }
          partBuf = wordBuf;
        }
      }
    }
    if (partBuf) chunks.push(partBuf);
  };

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current);
        current = "";
      }
      pushLongSentence(sentence);
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = sentence;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

export function stopAllSpeech() {
  globalGeneration += 1;
  const prevStop = activeStopCallback;
  activeStopCallback = null;
  activeControllerId = null;

  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser quirks when no speech is queued.
    }
  }

  if (typeof prevStop === "function") {
    prevStop();
  }
}

export function claimSpeechSession(controllerId, onForceStop) {
  stopAllSpeech();
  activeControllerId = controllerId;
  activeStopCallback = onForceStop;
  return globalGeneration;
}

export function releaseSpeechSession(controllerId, gen) {
  if (gen !== globalGeneration || activeControllerId !== controllerId) return;
  activeControllerId = null;
  activeStopCallback = null;
}

export function isCurrentSpeechGeneration(controllerId, gen) {
  return gen === globalGeneration && activeControllerId === controllerId;
}

function cleanList(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => String(item || "").trim())
    .filter(Boolean);
}

export function buildPredictionSpeechText({
  result,
  lang = "en",
  diseaseLabel = "",
  topConfidence = 0,
  isLowConfidence = false,
  isCloseMatch = false,
}) {
  if (!result?.prediction) return "";
  const isTe = lang === "te";
  const label = diseaseLabel || result.prediction;
  const confText = Number(topConfidence || 0).toFixed(1);
  const cropName = result.crop || "";

  const parts = [];
  if (isTe) {
    parts.push(
      `పరీక్ష ఫలితం. పంట: ${cropName}. అంచనా వేసిన తరగతి: ${label}. నమ్మక స్థాయి: ${confText} శాతం.`
    );
    if (Array.isArray(result.top3) && result.top3.length > 1) {
      const topSummary = result.top3
        .map((item) => `${item.label || item.disease} ${Number(item.confidence || 0).toFixed(1)} శాతం`)
        .join(", ");
      parts.push(`మొదటి మూడు అంచనాలు: ${topSummary}.`);
    }
    if (isLowConfidence) {
      parts.push(
        "హెచ్చరిక: నమ్మక స్థాయి యాభై శాతం కంటే తక్కువ. సహజ కాంతిలో ఒక ఆకు స్పష్టమైన ఫోటో తీసి వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి."
      );
    } else if (isCloseMatch) {
      parts.push(
        "హెచ్చరిక: మొదటి అంచనాలు దగ్గరగా ఉన్నాయి. మరో స్పష్టమైన ఫోటో తీసి వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి."
      );
    } else {
      parts.push("ఇది AI ప్రాథమిక అంచనా మాత్రమే. వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.");
    }
  } else {
    parts.push(
      `Screening result. Crop: ${cropName}. Predicted class: ${label}. Confidence: ${confText} percent.`
    );
    if (Array.isArray(result.top3) && result.top3.length > 1) {
      const topSummary = result.top3
        .map((item) => `${item.label || item.disease} ${Number(item.confidence || 0).toFixed(1)} percent`)
        .join(", ");
      parts.push(`Top three predictions: ${topSummary}.`);
    }
    if (isLowConfidence) {
      parts.push(
        "Warning: Confidence is below 50 percent. Retake a clear photo of one leaf in natural light and confirm with an agricultural expert."
      );
    } else if (isCloseMatch) {
      parts.push(
        "Warning: Top predictions are close. Retake a clear photo in natural light and confirm with an agricultural expert."
      );
    } else {
      parts.push("This is an AI screening prediction only. Confirm with an agricultural expert.");
    }
  }

  return parts.join(" ");
}

export function buildGuideSpeechText({
  guide,
  lang = "en",
  isLowConfidence = false,
  isCloseMatch = false,
}) {
  if (!guide) return "";
  const l = lang === "te" ? "te" : "en";
  const ui = GUIDE_UI[l] || GUIDE_UI.en;
  const fallback = KVK_FALLBACK[l] || KVK_FALLBACK.en;
  const parts = [];

  parts.push(guide.title?.[l] || guide.title?.en || "");
  parts.push(`${ui.disclaimerTitle}. ${ui.disclaimerText}`);

  if (isLowConfidence) parts.push(ui.lowConfReminder);
  else if (isCloseMatch) parts.push(ui.closeMatchReminder);

  const symptoms = cleanList(guide.symptoms?.[l] || guide.symptoms?.en);
  if (symptoms.length) {
    parts.push(`${ui.sections.symptoms}. ${symptoms.join(" ")}`);
  }

  const causes = cleanList(guide.causes?.[l] || guide.causes?.en);
  if (causes.length) {
    parts.push(`${ui.sections.causes}. ${causes.join(" ")}`);
  }

  const immediate = cleanList(guide.immediate?.[l] || guide.immediate?.en);
  if (immediate.length) {
    parts.push(`${ui.sections.immediate}. ${immediate.join(" ")}`);
  }

  const prevention = cleanList(guide.prevention?.[l] || guide.prevention?.en);
  if (prevention.length) {
    parts.push(`${ui.sections.prevention}. ${prevention.join(" ")}`);
  }

  parts.push(`${ui.sections.medicines}.`);
  if (guide.regulatoryNote?.[l] || guide.regulatoryNote?.en) {
    parts.push(guide.regulatoryNote[l] || guide.regulatoryNote.en);
  }
  if (guide.healthyNote?.[l] || guide.healthyNote?.en) {
    parts.push(guide.healthyNote[l] || guide.healthyNote.en);
  }

  const meds = Array.isArray(guide.medicines) ? guide.medicines : [];
  for (const med of meds) {
    const medParts = [med.name];
    if (med.purpose?.[l] || med.purpose?.en) {
      medParts.push(`${ui.medLabels.purpose}: ${med.purpose[l] || med.purpose.en}`);
    }
    if (med.guidance?.[l] || med.guidance?.en) {
      medParts.push(`${ui.medLabels.guidance}: ${med.guidance[l] || med.guidance.en}`);
    }
    if (med.phi?.[l] || med.phi?.en) {
      medParts.push(`${ui.medLabels.phi}: ${med.phi[l] || med.phi.en}`);
    }
    if (med.precautions?.[l] || med.precautions?.en) {
      medParts.push(`${ui.medLabels.precautions}: ${med.precautions[l] || med.precautions.en}`);
    }
    parts.push(medParts.join(". "));
  }

  if (guide.showFallbackNotice) {
    parts.push(fallback);
  }

  const expert = cleanList(guide.whenExpert?.[l] || guide.whenExpert?.en);
  if (expert.length) {
    parts.push(`${ui.sections.whenExpert}. ${expert.join(" ")}`);
  }
  parts.push(ui.helplineNote);

  return parts.filter(Boolean).join(" ");
}
