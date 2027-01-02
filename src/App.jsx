import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe2,
  Info,
  Languages,
  Leaf,
  Menu,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sprout,
  UploadCloud,
  X,
} from "lucide-react";
import {
  API_URL,
  AVAILABLE_CROPS,
  CROPS,
  MAX_UPLOAD_BYTES,
  MEDIA,
  VERIFIED_LINKS,
  isSupportedImageFile,
  pretty,
  translations,
} from "./data/agroData.js";
import {
  GUIDES_PATH,
  PAGE_SEO_META,
  getGuideEntryBySlug,
  getGuidePathByKey,
  getGuideSeoMeta,
  parseGuideSlugFromPath,
} from "./data/guideSlugs.js";
import TreatmentGuide from "./components/TreatmentGuide.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy.jsx";
import GuidesIndex from "./components/GuidesIndex.jsx";
import GuideArticle from "./components/GuideArticle.jsx";
import VoiceControls from "./components/VoiceControls.jsx";
import { buildPredictionSpeechText, stopAllSpeech } from "./utils/speech.js";

const FEATURE_ICONS = [Sprout, BarChart3, ShieldCheck, Languages];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <Leaf size={21} />
    </span>
  );
}

function CropBadge({ available, t }) {
  return (
    <span
      className={`status-badge ${available ? "status-available" : "status-upcoming"}`}
    >
      {available ? <CheckCircle2 size={13} /> : <Clock size={13} />}
      {available ? t.status.available : t.status.comingSoon}
    </span>
  );
}

function readRouteFromLocation() {
  if (typeof window === "undefined") {
    return { page: "home", guideSlug: null };
  }
  const cleanPath = window.location.pathname.replace(/\/+$/, "") || "/";
  if (cleanPath === "/privacy" || window.location.hash === "#privacy") {
    return { page: "privacy", guideSlug: null };
  }
  if (cleanPath === GUIDES_PATH) {
    return { page: "guides", guideSlug: null };
  }
  const matchedSlug = parseGuideSlugFromPath(cleanPath);
  if (matchedSlug) {
    return { page: "guide", guideSlug: matchedSlug };
  }
  return { page: "home", guideSlug: null };
}

function updateHeadSeoMeta({ title, description, canonicalUrl }) {
  if (typeof document === "undefined") return;
  document.title = title;

  let descTag = document.querySelector('meta[name="description"]');
  if (!descTag) {
    descTag = document.createElement("meta");
    descTag.setAttribute("name", "description");
    document.head.appendChild(descTag);
  }
  descTag.setAttribute("content", description);

  let canonicalTag = document.querySelector('link[rel="canonical"]');
  if (!canonicalTag) {
    canonicalTag = document.createElement("link");
    canonicalTag.setAttribute("rel", "canonical");
    document.head.appendChild(canonicalTag);
  }
  canonicalTag.setAttribute("href", canonicalUrl);
}

function App() {
  const [lang, setLang] = useState("en");
  const initialRoute = readRouteFromLocation();
  const [page, setPage] = useState(initialRoute.page);
  const [activeGuideSlug, setActiveGuideSlug] = useState(initialRoute.guideSlug);
  const [guidesCropFilter, setGuidesCropFilter] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [crop, setCrop] = useState("Tomato");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null); // { type: "warn" | "err", key?: string, text?: string }
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const fileInputRef = useRef(null);
  const t = translations[lang];

  const activeGuideEntry =
    page === "guide" && activeGuideSlug
      ? getGuideEntryBySlug(activeGuideSlug)
      : null;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (page === "guide" && activeGuideEntry) {
      updateHeadSeoMeta(getGuideSeoMeta(activeGuideEntry));
    } else if (page === "guides") {
      updateHeadSeoMeta(PAGE_SEO_META.guides);
    } else {
      updateHeadSeoMeta(PAGE_SEO_META[page] || PAGE_SEO_META.home);
    }
  }, [page, activeGuideEntry]);

  useEffect(() => {
    function handlePopState() {
      const next = readRouteFromLocation();
      setPage(next.page);
      setActiveGuideSlug(next.guideSlug);
      setMobileMenuOpen(false);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    stopAllSpeech();
  }, [page, activeGuideSlug, lang, result, crop]);

  useEffect(() => {
    window.addEventListener("pagehide", stopAllSpeech);
    window.addEventListener("beforeunload", stopAllSpeech);
    return () => {
      window.removeEventListener("pagehide", stopAllSpeech);
      window.removeEventListener("beforeunload", stopAllSpeech);
      stopAllSpeech();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function navigate(nextPage, selectedCropName) {
    if (nextPage === "guides") {
      setGuidesCropFilter(selectedCropName || "All");
    } else if (selectedCropName) {
      setCrop(selectedCropName);
      setResult(null);
      setNotice(null);
    }
    setActiveGuideSlug(null);
    setPage(nextPage);
    setMobileMenuOpen(false);
    if (typeof window !== "undefined" && window.history?.pushState) {
      const nextUrl =
        nextPage === "privacy"
          ? "/privacy"
          : nextPage === "guides"
          ? GUIDES_PATH
          : "/";
      if (window.location.pathname !== nextUrl || window.location.hash) {
        window.history.pushState(null, "", nextUrl);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openGuide(slug) {
    const entry = getGuideEntryBySlug(slug);
    if (!entry) {
      navigate("guides");
      return;
    }
    setActiveGuideSlug(entry.slug);
    setPage("guide");
    setMobileMenuOpen(false);
    if (typeof window !== "undefined" && window.history?.pushState) {
      if (window.location.pathname !== entry.path || window.location.hash) {
        window.history.pushState(null, "", entry.path);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleLang() {
    setLang((prev) => (prev === "en" ? "te" : "en"));
  }

  function cropDisplayName(cropObj) {
    return lang === "te" ? cropObj.te : cropObj.name;
  }

  function selectCrop(cropName) {
    setCrop(cropName);
    setResult(null);
    const cropObj = CROPS.find((c) => c.name === cropName);
    if (cropObj && !cropObj.available) {
      setNotice({
        type: "warn",
        cropName,
        kind: "comingSoon",
      });
    } else {
      setNotice(null);
    }
  }

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
    setResult(null);
    setNotice(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function chooseFile(next) {
    if (!next) return;
    if (preview) URL.revokeObjectURL(preview);
    setResult(null);
    setNotice(null);

    if (!isSupportedImageFile(next)) {
      setFile(null);
      setPreview("");
      setNotice({ type: "err", kind: "badFormat" });
      return;
    }

    if (next.size > MAX_UPLOAD_BYTES) {
      setFile(null);
      setPreview("");
      setNotice({ type: "err", kind: "tooLarge" });
      return;
    }

    setFile(next);
    setPreview(URL.createObjectURL(next));
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    chooseFile(e.dataTransfer?.files?.[0]);
  }

  function resolveNoticeText(n) {
    if (!n) return "";
    if (n.kind === "comingSoon") {
      const obj = CROPS.find((c) => c.name === n.cropName);
      return t.detect.errors.comingSoon(obj ? cropDisplayName(obj) : n.cropName);
    }
    if (n.kind && t.detect.errors[n.kind]) {
      return t.detect.errors[n.kind];
    }
    return n.text || t.detect.errors.failed;
  }

  async function analyze() {
    if (!AVAILABLE_CROPS.has(crop)) {
      setNotice({ type: "warn", kind: "comingSoon", cropName: crop });
      return;
    }
    if (!file) {
      setNotice({ type: "err", kind: "noFile" });
      return;
    }

    setLoading(true);
    setNotice(null);
    setResult(null);

    try {
      const body = new FormData();
      body.append("file", file);
      body.append("crop", crop.toLowerCase());

      const response = await fetch(API_URL, {
        method: "POST",
        body,
      });

      if (!response.ok) {
        let message = t.detect.errors.failed;
        try {
          const errorBody = await response.json();
          if (errorBody?.detail) message = String(errorBody.detail);
        } catch {
          // Keep localized fallback error message
        }
        throw new Error(message);
      }

      const data = await response.json();
      setResult(data);
      setHistory((old) => [
        {
          crop: data.crop || crop,
          fileName: file.name,
          prediction: data.prediction,
          confidence: Number(data.confidence || 0),
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
        ...old,
      ]);
    } catch (error) {
      setNotice({
        type: "err",
        text: error?.message || t.detect.errors.failed,
      });
    } finally {
      setLoading(false);
    }
  }

  const navItems = [
    ["home", t.nav.home],
    ["detect", t.nav.detect],
    ["crops", t.nav.crops],
    ["guides", t.nav.guides],
    ["about", t.nav.about],
  ];

  const topConfidence = Number(result?.confidence || 0);
  const secondConfidence = Number(result?.top3?.[1]?.confidence || 0);
  const isLowConfidence = Boolean(result) && topConfidence < 50;
  const isCloseMatch =
    Boolean(result) &&
    !isLowConfidence &&
    Array.isArray(result?.top3) &&
    result.top3.length > 1 &&
    topConfidence - secondConfidence < 15;

  const selectedCropObj = CROPS.find((c) => c.name === crop) || CROPS[0];

  return (
    <div className="app-root" data-lang={lang}>
      {/* ==================== NAVBAR ==================== */}
      <header className="navbar">
        <div className="container nav-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => navigate("home")}
            aria-label="AgroVision AI home"
          >
            <BrandMark />
            <span className="brand-text">
              <strong>
                AgroVision<span> AI</span>
              </strong>
              <small>{t.brandSub}</small>
            </span>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map(([id, label]) => {
              const isActive =
                page === id || (id === "guides" && page === "guide");
              return id === "guides" ? (
                <a
                  key={id}
                  id={`nav-${id}`}
                  href={GUIDES_PATH}
                  className={`nav-item ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => {
                    if (
                      e.button === 0 &&
                      !e.metaKey &&
                      !e.ctrlKey &&
                      !e.shiftKey &&
                      !e.altKey
                    ) {
                      e.preventDefault();
                      navigate(id);
                    }
                  }}
                >
                  {label}
                </a>
              ) : (
                <button
                  key={id}
                  type="button"
                  id={`nav-${id}`}
                  className={`nav-item ${isActive ? "active" : ""}`}
                  onClick={() => navigate(id)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              id="lang-toggle"
              className="lang-btn"
              onClick={toggleLang}
              aria-label="Switch language"
            >
              <Globe2 size={16} />
              <span>{t.langToggle}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm nav-cta-desktop"
              onClick={() => navigate("detect")}
            >
              {t.ctaStart}
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
          {navItems.map(([id, label]) => {
            const isActive =
              page === id || (id === "guides" && page === "guide");
            return id === "guides" ? (
              <a
                key={id}
                href={GUIDES_PATH}
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={(e) => {
                  if (
                    e.button === 0 &&
                    !e.metaKey &&
                    !e.ctrlKey &&
                    !e.shiftKey &&
                    !e.altKey
                  ) {
                    e.preventDefault();
                    navigate(id);
                  }
                }}
              >
                {label}
              </a>
            ) : (
              <button
                key={id}
                type="button"
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => navigate(id)}
              >
                {label}
              </button>
            );
          })}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("detect")}
          >
            {t.ctaStart}
            <ArrowRight size={16} />
          </button>
        </div>
      </header>

      <main>
        {/* ==================== HOME PAGE ==================== */}
        {page === "home" && (
          <>
            <section className="hero">
              <div className="container hero-grid">
                <div>
                  <span className="eyebrow">{t.hero.eyebrow}</span>
                  <h1 className="hero-title">{t.hero.title}</h1>
                  <p className="hero-sub">{t.hero.subtitle}</p>
                  <div className="hero-ctas">
                    <button
                      type="button"
                      id="hero-start-detection"
                      className="btn btn-primary btn-lg"
                      onClick={() => navigate("detect")}
                    >
                      <ScanLine size={18} />
                      {t.ctaStart}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-lg"
                      onClick={() => navigate("crops")}
                    >
                      {t.ctaExplore}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="hero-status-line">
                    <CheckCircle2 size={16} />
                    <span>{t.hero.liveNote}</span>
                  </div>
                </div>

                <div className="hero-media">
                  <div className="hero-frame">
                    <img src={MEDIA.heroImg} alt={t.hero.heroAlt} />
                  </div>
                  <div className="hero-caption-card">
                    <div className="hero-caption-left">
                      <span className="hero-caption-icon">
                        <ShieldCheck size={18} />
                      </span>
                      <div>
                        <strong>{t.hero.panelTag}</strong>
                        <span>{t.hero.panelText}</span>
                      </div>
                    </div>
                    <span className="gold-dot" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </section>

            {/* Supported Crops Showcase */}
            <section className="section">
              <div className="container">
                <div className="section-head">
                  <div>
                    <span className="eyebrow">{t.cropsSection.eyebrow}</span>
                    <h2 className="section-title">{t.cropsSection.title}</h2>
                    <p className="section-sub">{t.cropsSection.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => navigate("crops")}
                  >
                    {t.cropsSection.viewAll}
                    <ArrowRight size={16} />
                  </button>
                </div>

                <div className="crops-grid">
                  {CROPS.map((c) => (
                    <article
                      key={c.id}
                      className={`crop-card ${c.available ? "" : "upcoming"}`}
                    >
                      <div className="crop-card-media">
                        <img
                          src={c.image}
                          alt={`${cropDisplayName(c)} leaf`}
                          loading="lazy"
                        />
                      </div>
                      <div className="crop-card-body">
                        <div className="crop-card-top">
                          <span className="crop-category">{c.category[lang]}</span>
                          <CropBadge available={c.available} t={t} />
                        </div>
                        <h3>{cropDisplayName(c)}</h3>
                        <p className="crop-meta">
                          {c.available
                            ? t.status.classesCount(c.classes.length)
                            : t.status.upcomingHint}
                        </p>
                        <div className="crop-card-foot">
                          {c.available ? (
                            <>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm full-width"
                                onClick={() => navigate("detect", c.name)}
                              >
                                {t.status.scanPrefix} {cropDisplayName(c)}
                                <ArrowRight size={15} />
                              </button>
                              <a
                                className="crop-guides-inline-link"
                                href={`${GUIDES_PATH}#guides-${c.id}`}
                                onClick={(e) => {
                                  if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                    e.preventDefault();
                                    navigate("guides", c.name);
                                  }
                                }}
                              >
                                <BookOpen size={14} aria-hidden="true" />
                                <span>{t.status.guidesLink}</span>
                              </a>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm full-width"
                              disabled
                            >
                              <Clock size={14} />
                              {t.status.comingSoon}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="section section-alt">
              <div className="container">
                <div className="section-head-stack">
                  <span className="eyebrow eyebrow-gold">{t.howSection.eyebrow}</span>
                  <h2 className="section-title">{t.howSection.title}</h2>
                  <p className="section-sub">{t.howSection.subtitle}</p>
                </div>

                <div className="steps-grid">
                  {t.howSection.steps.map((s) => (
                    <div className="step-card" key={s.num}>
                      <span className="step-num">{s.num}</span>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Key Platform Features */}
            <section className="section">
              <div className="container">
                <div className="section-head-stack">
                  <span className="eyebrow">{t.featuresSection.eyebrow}</span>
                  <h2 className="section-title">{t.featuresSection.title}</h2>
                  <p className="section-sub">{t.featuresSection.subtitle}</p>
                </div>

                <div className="features-grid">
                  {t.featuresSection.items.map((item, idx) => {
                    const Icon = FEATURE_ICONS[idx] || ShieldCheck;
                    return (
                      <div className="feature-card" key={item.title}>
                        <span className="feature-icon">
                          <Icon size={21} />
                        </span>
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Responsible AI Strip */}
            <section className="section" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="responsible-band">
                  <div>
                    <span className="eyebrow">{t.responsibleBand.eyebrow}</span>
                    <h2>{t.responsibleBand.title}</h2>
                    <p>{t.responsibleBand.text}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => navigate("about")}
                  >
                    {t.responsibleBand.cta}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================== DETECT PAGE ==================== */}
        {page === "detect" && (
          <>
            <section className="page-header">
              <div className="container">
                <span className="eyebrow">{t.detect.eyebrow}</span>
                <h1>{t.detect.title}</h1>
                <p>{t.detect.subtitle}</p>
              </div>
            </section>

            <section className="detect-section">
              <div className="container">
                <div className="api-banner">
                  <CheckCircle2 size={17} />
                  <span>{t.detect.modelBanner}</span>
                </div>

                <div className="detect-grid">
                  {/* Left: Crop selection + Upload */}
                  <div className="surface-card">
                    <h2 className="step-heading">
                      <span>{t.detect.step1}</span>
                      <CropBadge
                        available={selectedCropObj.available}
                        t={t}
                      />
                    </h2>

                    <div className="crop-picker" role="radiogroup" aria-label={t.detect.step1}>
                      {CROPS.map((c) => {
                        const isSelected = crop === c.name;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            id={`crop-pick-${c.id}`}
                            role="radio"
                            aria-checked={isSelected}
                            className={`crop-tile ${isSelected ? "selected" : ""} ${
                              c.available ? "" : "upcoming"
                            }`}
                            onClick={() => selectCrop(c.name)}
                          >
                            <span className="crop-tile-img">
                              <img src={c.image} alt="" />
                            </span>
                            <span className="crop-tile-name">{cropDisplayName(c)}</span>
                            <span
                              className={`crop-tile-tag ${c.available ? "ok" : "soon"}`}
                            >
                              {c.available ? t.status.available : t.status.comingSoon}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <h2 className="step-heading">
                      <span>{t.detect.step2}</span>
                    </h2>

                    <div
                      className={`dropzone ${dragging ? "dragging" : ""} ${
                        preview ? "has-file" : ""
                      }`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                      }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={handleDrop}
                    >
                      <input
                        ref={fileInputRef}
                        id="leaf-file-input"
                        type="file"
                        className="file-input-hidden"
                        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                        onChange={(e) => {
                          chooseFile(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />

                      {preview && file ? (
                        <div className="preview-card">
                          <div className="preview-frame">
                            <img src={preview} alt="Selected crop leaf preview" />
                          </div>
                          <div className="preview-meta">
                            <div className="preview-file-info">
                              <strong>{file.name}</strong>
                              <small>
                                {(file.size / 1024).toFixed(0)} KB ·{" "}
                                {cropDisplayName(selectedCropObj)}
                              </small>
                            </div>
                            <div className="preview-actions">
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => fileInputRef.current?.click()}
                              >
                                <Camera size={15} />
                                {t.detect.replaceBtn}
                              </button>
                              <button
                                type="button"
                                className="icon-square"
                                onClick={clearFile}
                                aria-label={t.detect.removeAria}
                              >
                                <X size={17} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className="drop-icon">
                            <UploadCloud size={26} />
                          </span>
                          <strong>{t.detect.dropTitle}</strong>
                          <p>{t.detect.dropHint}</p>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <Camera size={16} />
                            {t.detect.chooseBtn}
                          </button>
                        </>
                      )}
                    </div>

                    {notice && (
                      <div
                        className={`alert ${
                          notice.type === "warn" ? "alert-warn" : "alert-err"
                        }`}
                        role="alert"
                      >
                        {notice.type === "warn" ? (
                          <AlertTriangle size={18} />
                        ) : (
                          <AlertCircle size={18} />
                        )}
                        <span>{resolveNoticeText(notice)}</span>
                      </div>
                    )}

                    <div className="analyze-wrap">
                      <button
                        type="button"
                        id="analyze-leaf-btn"
                        className="btn btn-primary btn-lg full-width"
                        onClick={analyze}
                        disabled={loading}
                      >
                        <ScanLine size={18} />
                        {loading ? t.detect.analyzingBtn : t.detect.analyzeBtn}
                      </button>
                    </div>
                  </div>

                  {/* Right: Results Panel */}
                  <div className="surface-card result-card" aria-live="polite">
                    <div className="result-head">
                      <h2>{t.detect.resultEyebrow}</h2>
                      {result?.crop && (
                        <span className="status-badge status-available">
                          {result.crop}
                        </span>
                      )}
                    </div>

                    {loading ? (
                      <div className="scan-loader">
                        <div className="spinner" aria-hidden="true" />
                        <strong>{t.detect.analyzingBtn}</strong>
                        <p>{t.detect.analyzingText}</p>
                      </div>
                    ) : result ? (
                      <>
                        <div className="result-main">
                          <div className="result-crop-row">
                            <span className="eyebrow" style={{ marginBottom: 0 }}>
                              {t.detect.predictedLabel}
                            </span>
                          </div>
                          <h3>{pretty(result.prediction)}</h3>
                          <div className="conf-row">
                            <span>{t.detect.confidenceLabel}</span>
                            <strong>{topConfidence.toFixed(2)}%</strong>
                          </div>
                          <div className="progress-track">
                            <div
                              className={`progress-fill ${isLowConfidence ? "low" : ""}`}
                              style={{
                                width: `${Math.min(100, Math.max(0, topConfidence))}%`,
                              }}
                            />
                          </div>
                          <VoiceControls
                            compact
                            lang={lang}
                            label={
                              lang === "te"
                                ? "ఫలితాన్ని వినండి"
                                : "Listen to Result"
                            }
                            text={buildPredictionSpeechText({
                              result: {
                                ...result,
                                top3: Array.isArray(result.top3)
                                  ? result.top3.map((item) => ({
                                      ...item,
                                      label: pretty(item.disease),
                                    }))
                                  : [],
                              },
                              lang,
                              diseaseLabel: pretty(result.prediction),
                              topConfidence,
                              isLowConfidence,
                              isCloseMatch,
                            })}
                          />
                        </div>

                        {isLowConfidence && (
                          <div className="alert alert-warn">
                            <AlertTriangle size={17} />
                            <span>{t.detect.lowWarn}</span>
                          </div>
                        )}

                        {isCloseMatch && (
                          <div className="alert alert-warn">
                            <AlertTriangle size={17} />
                            <span>{t.detect.closeWarn}</span>
                          </div>
                        )}

                        <div className="top3-block">
                          <h4>{t.detect.top3Title}</h4>
                          <div className="top3-list">
                            {(result.top3 || []).map((item, idx) => {
                              const pct = Number(item.confidence || 0);
                              return (
                                <div
                                  className={`top3-item ${idx === 0 ? "primary" : ""}`}
                                  key={`${item.disease}-${idx}`}
                                >
                                  <div className="top3-label-row">
                                    <span>
                                      {idx + 1}. {pretty(item.disease)}
                                    </span>
                                    <strong>{pct.toFixed(2)}%</strong>
                                  </div>
                                  <div className="top3-bar">
                                    <div
                                      className="top3-bar-fill"
                                      style={{
                                        width: `${Math.min(100, Math.max(0, pct))}%`,
                                      }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="backend-note">
                          <Info size={17} />
                          <div>
                            <strong>{t.detect.backendNoteLabel}</strong>
                            <span>{result.note || t.detect.disclaimer}</span>
                          </div>
                        </div>

                        <div className="result-actions">
                          <button
                            type="button"
                            className="btn btn-secondary full-width"
                            onClick={clearFile}
                          >
                            <RefreshCw size={15} />
                            {t.detect.scanAnother}
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="result-empty">
                        <span className="result-empty-icon">
                          <Leaf size={26} />
                        </span>
                        <h3>{t.detect.resultEmptyTitle}</h3>
                        <p>{t.detect.resultEmptyText}</p>
                        <div className="tips-box">
                          <strong>{t.detect.tipsTitle}</strong>
                          <ul>
                            {t.detect.tips.map((tip) => (
                              <li key={tip}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Disease Problems, Solutions & Treatment Guide (separate from prediction logic) */}
                {result && !loading && (
                  <TreatmentGuide
                    result={result}
                    lang={lang}
                    topConfidence={topConfidence}
                    isLowConfidence={isLowConfidence}
                    isCloseMatch={isCloseMatch}
                    onOpenGuide={openGuide}
                  />
                )}

                {/* Session-only real scan history */}
                {history.length > 0 && (
                  <div className="surface-card history-card">
                    <h3>{t.detect.historyTitle}</h3>
                    <p>{t.detect.historySubtitle}</p>
                    <div className="table-scroll">
                      <table>
                        <thead>
                          <tr>
                            <th>{t.detect.historyCols.crop}</th>
                            <th>{t.detect.historyCols.image}</th>
                            <th>{t.detect.historyCols.prediction}</th>
                            <th>{t.detect.historyCols.confidence}</th>
                            <th>{t.detect.historyCols.time}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {history.map((item, i) => (
                            <tr key={`${item.fileName}-${i}`}>
                              <td>{item.crop}</td>
                              <td>{item.fileName}</td>
                              <td>{pretty(item.prediction)}</td>
                              <td>{item.confidence.toFixed(2)}%</td>
                              <td>{item.time}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* ==================== CROPS DIRECTORY PAGE ==================== */}
        {page === "crops" && (
          <>
            <section className="page-header">
              <div className="container">
                <span className="eyebrow">{t.cropsPage.eyebrow}</span>
                <h1>{t.cropsPage.title}</h1>
                <p>{t.cropsPage.subtitle}</p>
              </div>
            </section>

            <section className="section">
              <div className="container crop-dir-list">
                {CROPS.map((c) => (
                  <article className="crop-dir-card" key={c.id}>
                    <div className="crop-dir-media">
                      <img src={c.image} alt={`${cropDisplayName(c)} leaf`} />
                    </div>
                    <div className="crop-dir-body">
                      <div className="crop-dir-head">
                        <div>
                          <h2>{cropDisplayName(c)}</h2>
                          <div className="crop-dir-meta">
                            <span>{c.category[lang]}</span>
                            {c.available && (
                              <>
                                <span>
                                  <strong>{t.cropsPage.modelLabel}:</strong>{" "}
                                  {c.modelSummary[lang]}
                                </span>
                                <span>
                                  <strong>{t.cropsPage.datasetLabel}:</strong>{" "}
                                  {c.dataset[lang]}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <CropBadge available={c.available} t={t} />
                      </div>

                      {c.available ? (
                        <>
                          <div>
                            <div className="class-chips-label">
                              {t.cropsPage.supportedClasses} ({c.classes.length})
                            </div>
                            <div className="class-chips">
                              {c.classes.map((cls) => {
                                const guideHref = getGuidePathByKey(cls);
                                return guideHref ? (
                                  <a
                                    className="class-chip class-chip-link"
                                    key={cls}
                                    href={guideHref}
                                    onClick={(e) => {
                                      if (
                                        e.button === 0 &&
                                        !e.metaKey &&
                                        !e.ctrlKey &&
                                        !e.shiftKey &&
                                        !e.altKey
                                      ) {
                                        e.preventDefault();
                                        openGuide(
                                          guideHref.replace(/^\/guides\//, "")
                                        );
                                      }
                                    }}
                                  >
                                    {pretty(cls)}
                                  </a>
                                ) : (
                                  <span className="class-chip" key={cls}>
                                    {pretty(cls)}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                          <div className="crop-dir-actions">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => navigate("detect", c.name)}
                            >
                              <ScanLine size={15} />
                              {t.status.scanPrefix} {cropDisplayName(c)}
                            </button>
                            <a
                              className="btn btn-secondary btn-sm"
                              href={`${GUIDES_PATH}#guides-${c.id}`}
                              onClick={(e) => {
                                if (
                                  e.button === 0 &&
                                  !e.metaKey &&
                                  !e.ctrlKey &&
                                  !e.shiftKey &&
                                  !e.altKey
                                ) {
                                  e.preventDefault();
                                  navigate("guides", c.name);
                                }
                              }}
                            >
                              <BookOpen size={15} aria-hidden="true" />
                              {t.status.guidesLink}
                            </a>
                          </div>
                        </>
                      ) : (
                        <p className="section-sub">{t.cropsPage.upcomingDesc}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ==================== ABOUT PAGE ==================== */}
        {page === "about" && (
          <>
            <section className="page-header">
              <div className="container">
                <span className="eyebrow">{t.about.eyebrow}</span>
                <h1>{t.about.title}</h1>
              </div>
            </section>

            <section className="section">
              <div className="container about-grid">
                <div className="about-card">
                  <h2>{t.about.purposeTitle}</h2>
                  <p>{t.about.purposeText}</p>
                </div>

                <div className="about-card">
                  <h2>{t.about.howTitle}</h2>
                  <div className="pipeline-grid">
                    {t.about.pipeline.map((step) => (
                      <div className="pipeline-item" key={step.title}>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="about-card">
                  <h2>{t.about.modelsTitle}</h2>
                  <p>{t.about.modelsNote}</p>
                  <div className="table-scroll" style={{ marginTop: 18 }}>
                    <table>
                      <thead>
                        <tr>
                          <th>{t.detect.historyCols.crop}</th>
                          <th>{t.cropsPage.modelLabel}</th>
                          <th>{t.cropsPage.datasetLabel}</th>
                          <th>{lang === "te" ? "స్థితి" : "Status"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {CROPS.map((c) => (
                          <tr key={c.id}>
                            <td>
                              <strong>{cropDisplayName(c)}</strong>
                            </td>
                            <td>
                              {c.available ? c.modelSummary[lang] : "—"}
                            </td>
                            <td>{c.available ? c.dataset[lang] : "—"}</td>
                            <td>
                              <CropBadge available={c.available} t={t} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="about-card">
                  <h2>{t.about.limitsTitle}</h2>
                  <ul className="limits-list">
                    {t.about.limits.map((lim) => (
                      <li key={lim}>
                        <AlertTriangle size={18} />
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="about-card">
                  <h2>{t.about.contactTitle}</h2>
                  <p>{t.about.contactText}</p>
                  <div className="links-row">
                    <a
                      className="link-card"
                      href={VERIFIED_LINKS.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      {t.about.links.website}
                    </a>
                    <a
                      className="link-card"
                      href={VERIFIED_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowUpRight size={16} />
                      {t.about.links.github}
                    </a>
                    <a
                      className="link-card"
                      href={VERIFIED_LINKS.apiDocs}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowUpRight size={16} />
                      {t.about.links.apiDocs}
                    </a>
                  </div>
                  <p className="small-note">{t.about.noFakeContact}</p>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================== DISEASE GUIDES INDEX PAGE ==================== */}
        {page === "guides" && (
          <GuidesIndex
            lang={lang}
            initialCropFilter={guidesCropFilter}
            onOpenGuide={openGuide}
            onNavigate={navigate}
          />
        )}

        {/* ==================== STANDALONE DISEASE GUIDE ARTICLE ==================== */}
        {page === "guide" && activeGuideEntry && (
          <GuideArticle
            entry={activeGuideEntry}
            lang={lang}
            onNavigate={navigate}
            onOpenGuide={openGuide}
          />
        )}

        {/* ==================== PRIVACY POLICY PAGE ==================== */}
        {page === "privacy" && <PrivacyPolicy lang={lang} />}
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <BrandMark />
                <strong>
                  AgroVision<span> AI</span>
                </strong>
              </div>
              <p className="footer-desc">{t.footer.desc}</p>
            </div>

            <div>
              <h4>{t.footer.navTitle}</h4>
              <div className="footer-links">
                {navItems.map(([id, label]) =>
                  id === "guides" ? (
                    <a
                      key={id}
                      href={GUIDES_PATH}
                      onClick={(e) => {
                        if (
                          e.button === 0 &&
                          !e.metaKey &&
                          !e.ctrlKey &&
                          !e.shiftKey &&
                          !e.altKey
                        ) {
                          e.preventDefault();
                          navigate(id);
                        }
                      }}
                    >
                      {label}
                    </a>
                  ) : (
                    <button key={id} type="button" onClick={() => navigate(id)}>
                      {label}
                    </button>
                  )
                )}
                <button
                  key="privacy"
                  type="button"
                  id="footer-privacy"
                  onClick={() => navigate("privacy")}
                >
                  {t.nav.privacy}
                </button>
                <button type="button" onClick={toggleLang}>
                  <Globe2 size={14} />
                  {t.langToggle}
                </button>
              </div>
            </div>

            <div>
              <h4>{t.footer.linksTitle}</h4>
              <div className="footer-links">
                <a
                  href={VERIFIED_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.about.links.github}
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={VERIFIED_LINKS.apiDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.about.links.apiDocs}
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={VERIFIED_LINKS.apiHealth}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  API /health
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.footer.rights}</span>
            <span>{t.footer.disclaimer}</span>
          </div>

          <div className="footer-credit">
            Founded &amp; Developed by <span>J.Bala Subramanyam (balu)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
