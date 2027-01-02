import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, Square, Volume2, VolumeX } from "lucide-react";
import {
  chunkSpeechText,
  claimSpeechSession,
  getAvailableVoices,
  getSpeechLang,
  hasLanguageVoice,
  isCurrentSpeechGeneration,
  isSpeechSupported,
  pickBestVoice,
  releaseSpeechSession,
  stopAllSpeech,
} from "../utils/speech.js";

const LABELS = {
  en: {
    groupAria: "Voice assistance controls",
    heading: "Voice Read-Aloud",
    listen: "Listen",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    speaking: "Reading…",
    paused: "Paused",
    unsupported: "Voice reading is not supported in this browser.",
    missingTeluguVoice:
      "Note: A Telugu (te-IN) voice was not detected on this device. Install Telugu Text-to-Speech in device settings if speech does not play.",
    errorMsg: "Could not start voice playback. Please try again or check device audio settings.",
  },
  te: {
    groupAria: "వాయిస్ సహాయ నియంత్రణలు",
    heading: "వాయిస్ ద్వారా వినండి",
    listen: "వినండి",
    pause: "పాజ్",
    resume: "కొనసాగించు",
    stop: "ఆపివేయి",
    speaking: "చదువుతోంది…",
    paused: "పాజ్ చేయబడింది",
    unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ రీడింగ్ అందుబాటులో లేదు.",
    missingTeluguVoice:
      "గమనిక: ఈ పరికరంలో తెలుగు (te-IN) వాయిస్ కనిపించలేదు. శబ్దం రాకపోతే ఫోన్ సెట్టింగ్‌లలో తెలుగు Text-to-Speech ఇన్‌స్టాల్ చేయండి.",
    errorMsg: "వాయిస్ ప్లే చేయలేకపోయింది. మళ్లీ ప్రయత్నించండి లేదా పరికరం ఆడియో సెట్టింగ్‌లు తనిఖీ చేయండి.",
  },
};

export default function VoiceControls({
  text = "",
  lang = "en",
  label,
  compact = false,
  className = "",
}) {
  const controllerId = useId();
  const [status, setStatus] = useState("idle"); // "idle" | "speaking" | "paused" | "error"
  const [voices, setVoices] = useState(() => getAvailableVoices());
  const [supported] = useState(() => isSpeechSupported());

  const genRef = useRef(null);
  const chunksRef = useRef([]);
  const chunkIndexRef = useRef(0);
  const activeUtteranceRef = useRef(null);
  const mountedRef = useRef(true);

  const l = lang === "te" ? "te" : "en";
  const ui = LABELS[l];
  const bcp47 = getSpeechLang(l);
  const missingTeVoice =
    supported && l === "te" && voices.length > 0 && !hasLanguageVoice(voices, bcp47);

  function clearActiveUtterance() {
    const utt = activeUtteranceRef.current;
    if (utt) {
      utt.onend = null;
      utt.onerror = null;
      activeUtteranceRef.current = null;
    }
  }

  function safeSetStatus(nextStatus) {
    if (mountedRef.current) {
      setStatus(nextStatus);
    }
  }

  // Track mount lifetime and sync voices asynchronously (Android Chrome / Safari).
  useEffect(() => {
    mountedRef.current = true;
    if (!supported) {
      return () => {
        mountedRef.current = false;
      };
    }

    const syncVoices = () => {
      if (mountedRef.current) {
        setVoices(getAvailableVoices());
      }
    };
    syncVoices();
    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", syncVoices);
      return () => {
        mountedRef.current = false;
        synth.removeEventListener("voiceschanged", syncVoices);
      };
    }
    synth.onvoiceschanged = syncVoices;
    return () => {
      mountedRef.current = false;
      if (synth.onvoiceschanged === syncVoices) {
        synth.onvoiceschanged = null;
      }
    };
  }, [supported]);

  // Stop speech and release active utterance handlers when unmounting.
  useEffect(() => {
    return () => {
      clearActiveUtterance();
      if (genRef.current !== null && isCurrentSpeechGeneration(controllerId, genRef.current)) {
        stopAllSpeech();
      }
      genRef.current = null;
      chunksRef.current = [];
      chunkIndexRef.current = 0;
    };
  }, [controllerId]);

  useEffect(() => {
    if (genRef.current !== null && isCurrentSpeechGeneration(controllerId, genRef.current)) {
      clearActiveUtterance();
      stopAllSpeech();
      genRef.current = null;
      chunksRef.current = [];
      chunkIndexRef.current = 0;
      safeSetStatus("idle");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, text]);

  function speakChunkAt(index, gen) {
    if (!isCurrentSpeechGeneration(controllerId, gen)) return;

    const chunks = chunksRef.current;
    if (index >= chunks.length) {
      clearActiveUtterance();
      releaseSpeechSession(controllerId, gen);
      genRef.current = null;
      safeSetStatus("idle");
      return;
    }

    clearActiveUtterance();
    chunkIndexRef.current = index;
    const utterance = new window.SpeechSynthesisUtterance(chunks[index]);
    utterance.lang = bcp47;
    utterance.rate = l === "te" ? 0.92 : 0.98;
    utterance.pitch = 1;

    const latestVoices = voices.length ? voices : getAvailableVoices();
    const matched = pickBestVoice(latestVoices, bcp47);
    if (matched) utterance.voice = matched;

    utterance.onend = () => {
      if (!isCurrentSpeechGeneration(controllerId, gen)) return;
      activeUtteranceRef.current = null;
      speakChunkAt(index + 1, gen);
    };

    utterance.onerror = (event) => {
      if (!isCurrentSpeechGeneration(controllerId, gen)) return;
      if (event?.error === "canceled" || event?.error === "interrupted") return;
      clearActiveUtterance();
      releaseSpeechSession(controllerId, gen);
      genRef.current = null;
      safeSetStatus("error");
    };

    // Retain a ref to prevent premature garbage collection on Android Chrome.
    activeUtteranceRef.current = utterance;

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      clearActiveUtterance();
      releaseSpeechSession(controllerId, gen);
      genRef.current = null;
      safeSetStatus("error");
    }
  }

  function handleListen() {
    if (!supported) return;
    const chunks = chunkSpeechText(text);
    if (!chunks.length) return;

    clearActiveUtterance();
    const gen = claimSpeechSession(controllerId, () => {
      clearActiveUtterance();
      genRef.current = null;
      chunksRef.current = [];
      chunkIndexRef.current = 0;
      safeSetStatus("idle");
    });

    genRef.current = gen;
    chunksRef.current = chunks;
    chunkIndexRef.current = 0;
    safeSetStatus("speaking");
    speakChunkAt(0, gen);
  }

  function handlePause() {
    if (!supported || status !== "speaking") return;
    try {
      window.speechSynthesis.pause();
      safeSetStatus("paused");
    } catch {
      // Fall back to stopping if pause is unsupported on the device.
      handleStop();
    }
  }

  function handleResume() {
    if (!supported || status !== "paused") return;
    try {
      window.speechSynthesis.resume();
      safeSetStatus("speaking");
    } catch {
      if (genRef.current !== null) {
        speakChunkAt(chunkIndexRef.current, genRef.current);
        safeSetStatus("speaking");
      }
    }
  }

  function handleStop() {
    clearActiveUtterance();
    stopAllSpeech();
    genRef.current = null;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
    safeSetStatus("idle");
  }

  if (!supported) {
    return (
      <div
        className={`voice-controls voice-unsupported ${compact ? "compact" : ""} ${className}`}
        role="note"
      >
        <VolumeX size={16} aria-hidden="true" />
        <span>{ui.unsupported}</span>
      </div>
    );
  }

  return (
    <div
      className={`voice-controls ${compact ? "compact" : ""} ${className}`}
      role="group"
      aria-label={label || ui.groupAria}
      lang={l}
    >
      <div className="voice-controls-top">
        <span className="voice-label">
          <Volume2 size={15} aria-hidden="true" />
          <span>{label || ui.heading}</span>
        </span>
        <span className={`voice-status status-${status}`} aria-live="polite">
          {status === "speaking" && ui.speaking}
          {status === "paused" && ui.paused}
          {status === "idle" && bcp47}
          {status === "error" && "—"}
        </span>
      </div>

      <div className="voice-btn-row">
        <button
          type="button"
          className="voice-btn voice-btn-primary"
          onClick={handleListen}
          disabled={!text?.trim()}
          aria-label={`${ui.listen} (${bcp47})`}
        >
          <Volume2 size={15} aria-hidden="true" />
          <span>{ui.listen}</span>
        </button>

        <button
          type="button"
          className="voice-btn"
          onClick={handlePause}
          disabled={status !== "speaking"}
          aria-label={ui.pause}
        >
          <Pause size={15} aria-hidden="true" />
          <span>{ui.pause}</span>
        </button>

        <button
          type="button"
          className="voice-btn"
          onClick={handleResume}
          disabled={status !== "paused"}
          aria-label={ui.resume}
        >
          <Play size={15} aria-hidden="true" />
          <span>{ui.resume}</span>
        </button>

        <button
          type="button"
          className="voice-btn voice-btn-stop"
          onClick={handleStop}
          disabled={status === "idle" || status === "error"}
          aria-label={ui.stop}
        >
          <Square size={14} aria-hidden="true" />
          <span>{ui.stop}</span>
        </button>
      </div>

      {status === "error" && (
        <p className="voice-hint voice-hint-err" role="alert">
          {ui.errorMsg}
        </p>
      )}

      {missingTeVoice && status !== "error" && (
        <p className="voice-hint" role="note">
          {ui.missingTeluguVoice}
        </p>
      )}
    </div>
  );
}
