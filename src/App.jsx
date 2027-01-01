import { useState } from "react";
import {
  Activity, AlertCircle, ArrowUpRight, Bell, BookOpen, Camera,
  CheckCircle2, Globe2, History, Home, Leaf, Menu, ScanLine,
  Settings, ShieldCheck, Sprout, UploadCloud, X, Search
} from "lucide-react";

const API_URL = "https://agrovision-ai-m19w.onrender.com/predict";
const AVAILABLE_CROPS = new Set(["Tomato", "Chilli"]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

const translations = {
  en: {
    dashboard: "Dashboard", detection: "Disease detection", crops: "Crop library",
    history: "Scan history", settings: "Settings", overview: "Overview",
    welcome: "Good morning, farmer", subtitle: "Your crop health overview at a glance.",
    healthy: "Crop health status", monitored: "Crops monitored", scans: "Scans this month",
    alerts: "Attention needed", quick: "Quick disease check", uploadTitle: "Upload a leaf image",
    uploadText: "Choose a clear photo of one leaf. JPG, PNG or WEBP, up to 5 MB.",
    browse: "Choose image", analyze: "Analyze image", analyzing: "Analyzing...",
    cropStatus: "Crop monitoring", cropName: "Crop", condition: "Status",
    lastCheck: "Last check", good: "Looking good", monitor: "Monitor", viewAll: "View all",
    noData: "No AI diagnosis yet", noDataText: "Upload a tomato or chilli leaf image to get an AI prediction.",
    tips: "Field note", tipsText: "Photograph one leaf in natural light. Keep it in focus and avoid shadows.",
    search: "Search crops, scans...", language: "Language", uploadError: "Please select an image first.",
    fileError: "Image is too large. Choose a JPG, PNG, or WEBP photo under 5 MB.",
    formatError: "Unsupported or unsuitable image. Please upload a clear JPG, PNG, or WEBP photo of a single leaf.",
    comingSoon: cropName => `${cropName} AI model is coming soon. Currently available: Tomato and Chilli.`,
    modelNote: "Tomato and Chilli AI models connected. Rice, Groundnut, and Cotton models are coming soon.",
    availableStatus: "AI model available", comingSoonStatus: "Coming soon",
    prediction: "AI prediction", confidence: "Confidence", top: "Top 3 predictions",
    disclaimer: "AI prediction only. Confirm with an agricultural expert.",
    low: "Low confidence (below 50%). Retake a clear, well-lit photo of one leaf and verify with an agricultural expert.",
    closeMatch: "Top predictions are close. Retake a clear photo in natural light and verify with an agricultural expert.",
    failed: "Analysis failed. Check your connection and try again with a clear JPG, PNG, or WEBP photo.",
    noHistory: "No scan history yet",
    scanFirst: "Your completed scans will appear here.", supported: "Supported crops",
    supportedSub: "Initial crop coverage for the first release", category: "Category",
    settingsText: "AgroVision AI preferences", remove: "Remove image", pending: "Pending",
    complete: "Analysis completed"
  },
  te: {
    dashboard: "డాష్‌బోర్డ్", detection: "వ్యాధి గుర్తింపు", crops: "పంటల వివరాలు",
    history: "స్కాన్ చరిత్ర", settings: "సెట్టింగ్స్", overview: "సారాంశం",
    welcome: "శుభోదయం రైతు", subtitle: "మీ పంట ఆరోగ్య వివరాలు ఒకే చోట.",
    healthy: "పంట ఆరోగ్య స్థితి", monitored: "పర్యవేక్షణలో ఉన్న పంటలు", scans: "ఈ నెల స్కాన్లు",
    alerts: "శ్రద్ధ అవసరం", quick: "త్వరిత వ్యాధి పరీక్ష", uploadTitle: "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadText: "ఒక ఆకును స్పష్టంగా ఫోటో తీయండి. JPG, PNG లేదా WEBP, గరిష్ఠం 5 MB.",
    browse: "చిత్రాన్ని ఎంచుకోండి", analyze: "విశ్లేషించు", analyzing: "విశ్లేషిస్తోంది...",
    cropStatus: "పంట పర్యవేక్షణ", cropName: "పంట", condition: "స్థితి",
    lastCheck: "చివరి పరిశీలన", good: "బాగుంది", monitor: "గమనించండి", viewAll: "అన్నీ చూడండి",
    noData: "ఇంకా AI నిర్ధారణ లేదు", noDataText: "AI అంచనా కోసం టమాటా లేదా మిరప ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    tips: "పొలం సూచన", tipsText: "సహజ కాంతిలో ఒక ఆకును స్పష్టంగా ఫోటో తీయండి.",
    search: "పంటలు వెతకండి...", language: "భాష", uploadError: "ముందుగా చిత్రాన్ని ఎంచుకోండి.",
    fileError: "చిత్రం చాలా పెద్దది. 5 MB కంటే తక్కువ JPG, PNG లేదా WEBP ఫోటోను ఎంచుకోండి.",
    formatError: "మద్దతు లేని చిత్రం. దయచేసి ఒక ఆకు యొక్క స్పష్టమైన JPG, PNG లేదా WEBP ఫోటోను అప్‌లోడ్ చేయండి.",
    comingSoon: cropName => `${cropName} AI మోడల్ త్వరలో వస్తుంది. ప్రస్తుతం అందుబాటులో ఉన్నవి: టమాటా మరియు మిరప.`,
    modelNote: "టమాటా మరియు మిరప AI మోడళ్లు అనుసంధానించబడ్డాయి. వరి, వేరుశెనగ మరియు పత్తి మోడళ్లు త్వరలో వస్తాయి.",
    availableStatus: "AI మోడల్ అందుబాటులో ఉంది", comingSoonStatus: "త్వరలో వస్తుంది",
    prediction: "AI అంచనా", confidence: "నమ్మక స్థాయి", top: "మొదటి 3 అంచనాలు",
    disclaimer: "AI అంచనా మాత్రమే. వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.",
    low: "నమ్మక స్థాయి 50% కంటే తక్కువ. సహజ కాంతిలో స్పష్టమైన ఫోటో తీసి నిపుణుడితో నిర్ధారించుకోండి.",
    closeMatch: "మొదటి అంచనాలు దగ్గరగా ఉన్నాయి. మరో స్పష్టమైన ఫోటో తీసి నిపుణుడితో నిర్ధారించుకోండి.",
    failed: "విశ్లేషణ విఫలమైంది. దయచేసి స్పష్టమైన JPG, PNG లేదా WEBP ఫోటోతో మళ్లీ ప్రయత్నించండి.",
    noHistory: "ఇంకా స్కాన్ చరిత్ర లేదు",
    scanFirst: "మీ స్కాన్ వివరాలు ఇక్కడ కనిపిస్తాయి.", supported: "మద్దతు ఉన్న పంటలు",
    supportedSub: "మొదటి విడుదలలో చేర్చిన పంటలు", category: "వర్గం",
    settingsText: "AgroVision AI ప్రాధాన్యతలు", remove: "తొలగించు", pending: "పెండింగ్",
    complete: "విశ్లేషణ పూర్తయింది"
  }
};

const cropData = [
  { name: "Tomato", te: "టమాటా", type: "Vegetable", icon: "🍅", status: "good", scans: 18 },
  { name: "Chilli", te: "మిరప", type: "Vegetable", icon: "🌶️", status: "monitor", scans: 12 },
  { name: "Rice", te: "వరి", type: "Cereal", icon: "🌾", status: "good", scans: 24 },
  { name: "Groundnut", te: "వేరుశెనగ", type: "Oilseed", icon: "🥜", status: "good", scans: 9 },
  { name: "Cotton", te: "పత్తి", type: "Cash crop", icon: "☁️", status: "monitor", scans: 7 }
];

const DISEASE_LABELS = {
  Tomato_Bacterial_spot: "Bacterial Spot",
  Tomato_Early_blight: "Early Blight",
  Tomato_Late_blight: "Late Blight",
  Tomato_Leaf_Mold: "Leaf Mold",
  Tomato_Septoria_leaf_spot: "Septoria Leaf Spot",
  Tomato_Spider_mites_Two_spotted_spider_mite: "Two-Spotted Spider Mite",
  Tomato__Target_Spot: "Target Spot",
  Tomato__Tomato_YellowLeaf__Curl_Virus: "Tomato Yellow Leaf Curl Virus",
  Tomato__Tomato_mosaic_virus: "Tomato Mosaic Virus",
  Tomato_healthy: "Healthy",
  "Bacterial Spot": "Bacterial Spot",
  "Cercospora Leaf Spot": "Cercospora Leaf Spot",
  "Curl Virus": "Curl Virus",
  "Healthy Leaf": "Healthy Leaf",
  "Nutrition Deficiency": "Nutrition Deficiency",
  "White spot": "White Spot"
};

const pretty = value => {
  const key = String(value || "").trim();
  if (!key) return "Unknown";
  if (DISEASE_LABELS[key]) return DISEASE_LABELS[key];
  return key
    .replace(/^Tomato_+/, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_+/g, " ")
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());
};

const isSupportedImageFile = next => {
  const mime = String(next?.type || "").toLowerCase();
  if (ALLOWED_MIME_TYPES.has(mime)) return true;
  if (!mime || mime === "application/octet-stream") {
    return ALLOWED_EXTENSIONS.test(String(next?.name || ""));
  }
  return false;
};

function App() {
  const [lang, setLang] = useState("en");
  const [active, setActive] = useState("dashboard");
  const [crop, setCrop] = useState("Tomato");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang];

  const nav = [
    ["dashboard", t.dashboard, Home],
    ["detection", t.detection, ScanLine],
    ["crops", t.crops, Sprout],
    ["history", t.history, History],
    ["settings", t.settings, Settings]
  ];

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
    setResult(null);
    setNotice("");
  }

  function chooseFile(next) {
    if (!next) return;
    if (preview) URL.revokeObjectURL(preview);
    setResult(null);
    setNotice("");

    if (!isSupportedImageFile(next)) {
      setFile(null);
      setPreview("");
      setNotice(t.formatError);
      return;
    }

    if (next.size > MAX_UPLOAD_BYTES) {
      setFile(null);
      setPreview("");
      setNotice(t.fileError);
      return;
    }

    setFile(next);
    setPreview(URL.createObjectURL(next));
  }

  async function analyze() {
    if (!file) return setNotice(t.uploadError);
    if (!AVAILABLE_CROPS.has(crop)) {
      const selectedCrop = cropData.find(c => c.name === crop);
      const displayCrop = lang === "te" ? (selectedCrop?.te || crop) : crop;
      return setNotice(t.comingSoon(displayCrop));
    }
    setLoading(true);
    setNotice("");
    setResult(null);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("crop", crop.toLowerCase());
      const response = await fetch(API_URL, { method: "POST", body });
      if (!response.ok) {
        let message = t.failed;
        try {
          const error = await response.json();
          if (error.detail) message = error.detail;
        } catch {}
        throw new Error(message);
      }
      const data = await response.json();
      setResult(data);
      setHistory(old => [{ ...data, fileName: file.name, date: new Date().toLocaleString() }, ...old]);
    } catch (error) {
      setNotice(error.message || t.failed);
    } finally {
      setLoading(false);
    }
  }

  const pageTitle = nav.find(item => item[0] === active)?.[1] || t.dashboard;
  const topConfidence = Number(result?.confidence || 0);
  const secondConfidence = Number(result?.top3?.[1]?.confidence || 0);
  const isLowConfidence = Boolean(result) && topConfidence < 50;
  const isCloseMatch = Boolean(result) && !isLowConfidence && result?.top3?.length > 1 && topConfidence - secondConfidence < 15;
  const renderPredictionDetails = () => (
    <>
      <div className="diagnosis-result">
        <div className="leaf-illustration"><CheckCircle2 size={30} /></div>
        <div>
          <div className="section-kicker">{t.prediction}{result.crop ? ` · ${result.crop}` : ""}</div>
          <h2>{pretty(result.prediction)}</h2>
          <p>{t.confidence}: <strong>{topConfidence.toFixed(2)}%</strong></p>
        </div>
      </div>
      <div className="confidence-track"><div className="confidence-fill" style={{ width: `${Math.min(100, Math.max(0, topConfidence))}%` }} /></div>
      {isLowConfidence && <div className="notice"><AlertCircle size={16} />{t.low}</div>}
      {isCloseMatch && <div className="notice"><AlertCircle size={16} />{t.closeMatch}</div>}
      <h3>{t.top}</h3>
      {(result.top3 || []).map((item, i) => <div className="prediction-row" key={i}><span>{pretty(item.disease)}</span><strong>{Number(item.confidence || 0).toFixed(2)}%</strong></div>)}
    </>
  );

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Leaf size={23} /></div>
          <div><strong>AgroVision<span> AI</span></strong><small>SMART FARMING PLATFORM</small></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={19} /></button>
        </div>
        <div className="nav-caption">NAVIGATION</div>
        <nav>
          {nav.map(([id, label, Icon]) => (
            <button key={id} className={`nav-link ${active === id ? "active" : ""}`} onClick={() => { setActive(id); setMobileOpen(false); }}>
              <Icon size={18} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><BookOpen size={17} /></div><strong>Agri knowledge</strong><p>Practical crop care starts with early observation.</p><button onClick={() => setActive("crops")}>Explore crops <ArrowUpRight size={14} /></button></div>
          <div className="profile"><div className="avatar">AV</div><div className="profile-info"><strong>Farm workspace</strong><small>Personal account</small></div></div>
        </div>
      </aside>
      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} />}
      <main className="main">
        <header className="topbar">
          <div className="top-left"><button className="menu-btn" onClick={() => setMobileOpen(true)}><Menu size={20} /></button><div className="breadcrumb">AgroVision AI <span>/</span> <b>{pageTitle}</b></div></div>
          <div className="top-actions">
            <label className="searchbox"><Search size={16} /><input placeholder={t.search} /></label>
            <button className="language-btn" onClick={() => setLang(lang === "en" ? "te" : "en")}><Globe2 size={17} />{lang === "en" ? "EN" : "తెలుగు"}</button>
            <button className="icon-btn"><Bell size={18} /></button><div className="top-avatar">AV</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> {t.overview}</div><h1>{t.welcome} 🌱</h1><p>{t.subtitle}</p></div><div className="date-chip"><Activity size={18} /> Farm workspace</div></div>

          {active === "dashboard" && (
            <>
              <section className="stats-grid">
                <div className="stat-card"><div className="stat-icon green"><Leaf size={20} /></div><div><span>{t.healthy}</span><h2>Good</h2><small>3 of 5 crops</small></div></div>
                <div className="stat-card"><div className="stat-icon lime"><Sprout size={20} /></div><div><span>{t.monitored}</span><h2>05</h2><small>Across your farm</small></div></div>
                <div className="stat-card"><div className="stat-icon blue"><ScanLine size={20} /></div><div><span>{t.scans}</span><h2>{70 + history.length}</h2><small>Across all crops</small></div></div>
                <div className="stat-card"><div className="stat-icon amber"><AlertCircle size={20} /></div><div><span>{t.alerts}</span><h2>02</h2><small>Review crop status</small></div></div>
              </section>
              <section className="main-grid">
                <div className="panel scan-panel">
                  <div className="panel-heading"><div><div className="section-kicker">AI TOOLKIT</div><h2>{t.quick}</h2><p>Check a crop leaf for visible disease symptoms.</p></div><div className="heading-icon"><ScanLine size={20} /></div></div>
                  <div className="crop-select-row"><label htmlFor="crop-select">Select crop</label><div className="select-wrap"><Sprout size={16} /><select id="crop-select" value={crop} onChange={e => { setCrop(e.target.value); setResult(null); setNotice(""); }}>{cropData.map(c => <option key={c.name} value={c.name}>{lang === "te" ? c.te : c.name}</option>)}</select></div></div>
                  <div className={`upload-zone ${preview ? "has-preview" : ""}`} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); chooseFile(e.dataTransfer.files?.[0]); }}>
                    {preview ? <div className="preview-wrap"><img src={preview} alt="Selected crop leaf" /><div className="preview-meta"><span className="file-icon"><Camera size={17} /></span><div><strong>{file?.name}</strong><small>{(file.size / 1024).toFixed(0)} KB</small></div><button onClick={clearFile} aria-label={t.remove}><X size={17} /></button></div></div> :
                      <><div className="upload-icon"><UploadCloud size={25} /></div><strong>{t.uploadTitle}</strong><p>{t.uploadText}</p><label className="browse-btn"><Camera size={16} />{t.browse}<input type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" onChange={e => { chooseFile(e.target.files?.[0]); e.target.value = ""; }} /></label></>}
                  </div>
                  {notice && <div className="notice"><AlertCircle size={16} />{notice}</div>}
                  <button className="primary-btn analyze-btn" onClick={analyze} disabled={loading}><ScanLine size={17} />{loading ? t.analyzing : t.analyze}<ArrowUpRight size={16} /></button>
                  <div className="model-warning"><ShieldCheck size={16} /><span>{t.modelNote}</span></div>
                </div>
                <div className="right-stack">
                  <div className="panel result-panel">
                    <div className="panel-heading compact"><div><div className="section-kicker">LATEST SCAN</div><h2>{result ? t.complete : t.noData}</h2></div><span className="pending-tag">{result ? "Done" : t.pending}</span></div>
                    {result ? renderPredictionDetails() : <div className="empty-result"><div className="leaf-illustration"><Leaf size={32} /></div><strong>{t.noData}</strong><p>{t.noDataText}</p></div>}
                    <div className="result-footer"><span><ShieldCheck size={15} />{result?.note || t.disclaimer}</span></div>
                  </div>
                  <div className="panel field-note"><div className="note-icon"><BookOpen size={18} /></div><div><div className="section-kicker">{t.tips}</div><p>{t.tipsText}</p></div></div>
                </div>
              </section>
              <section className="panel crop-panel"><div className="panel-heading table-heading"><div><div className="section-kicker">YOUR FARM</div><h2>{t.cropStatus}</h2></div><button className="text-btn" onClick={() => setActive("crops")}>{t.viewAll}<ArrowUpRight size={15} /></button></div><div className="crop-table-wrap"><table><thead><tr><th>{t.cropName}</th><th>{t.category}</th><th>{t.condition}</th><th>Scans</th><th>{t.lastCheck}</th></tr></thead><tbody>{cropData.map(c => <tr key={c.name}><td><div className="crop-cell"><span className="crop-emoji">{c.icon}</span><strong>{lang === "te" ? c.te : c.name}</strong></div></td><td className="muted-cell">{c.type}</td><td><span className={`status ${c.status}`}>{c.status === "good" ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}{c.status === "good" ? t.good : t.monitor}</span></td><td className="number-cell">{c.scans}</td><td className="muted-cell">—</td></tr>)}</tbody></table></div></section>
            </>
          )}

          {active === "detection" && (
            <section className="main-grid">
              <div className="panel scan-panel">
                <div className="panel-heading"><div><div className="section-kicker">AI TOOLKIT</div><h2>{t.quick}</h2><p>{t.tipsText}</p></div><div className="heading-icon"><ScanLine size={20} /></div></div>
                <div className="crop-select-row"><label htmlFor="crop-detect">Select crop</label><div className="select-wrap"><Sprout size={16} /><select id="crop-detect" value={crop} onChange={e => { setCrop(e.target.value); setResult(null); setNotice(""); }}>{cropData.map(c => <option key={c.name} value={c.name}>{lang === "te" ? c.te : c.name}</option>)}</select></div></div>
                <div className={`upload-zone ${preview ? "has-preview" : ""}`} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); chooseFile(e.dataTransfer.files?.[0]); }}>
                  {preview ? <div className="preview-wrap"><img src={preview} alt="Leaf preview" /><div className="preview-meta"><span className="file-icon"><Camera size={17} /></span><div><strong>{file?.name}</strong><small>{(file.size / 1024).toFixed(0)} KB</small></div><button onClick={clearFile} aria-label={t.remove}><X size={17} /></button></div></div> :
                    <><div className="upload-icon"><UploadCloud size={25} /></div><strong>{t.uploadTitle}</strong><p>{t.uploadText}</p><label className="browse-btn"><Camera size={16} />{t.browse}<input type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" onChange={e => { chooseFile(e.target.files?.[0]); e.target.value = ""; }} /></label></>}
                </div>
                {notice && <div className="notice"><AlertCircle size={16} />{notice}</div>}
                <button className="primary-btn analyze-btn" onClick={analyze} disabled={loading}><ScanLine size={17} />{loading ? t.analyzing : t.analyze}<ArrowUpRight size={16} /></button>
                <div className="model-warning"><ShieldCheck size={16} /><span>{t.modelNote}</span></div>
              </div>
              <div className="right-stack">
                <div className="panel result-panel">
                  <div className="panel-heading compact"><div><div className="section-kicker">LATEST SCAN</div><h2>{result ? t.complete : t.noData}</h2></div><span className="pending-tag">{result ? "Done" : t.pending}</span></div>
                  {result ? renderPredictionDetails() : <div className="empty-result"><div className="leaf-illustration"><Leaf size={32} /></div><strong>{t.noData}</strong><p>{t.noDataText}</p></div>}
                  <div className="result-footer"><span><ShieldCheck size={15} />{result?.note || t.disclaimer}</span></div>
                </div>
              </div>
            </section>
          )}

          {active === "crops" && <section className="panel crop-panel"><div className="panel-heading"><div><div className="section-kicker">AGROVISION AI</div><h2>{t.supported}</h2><p>{t.supportedSub}</p></div></div><div className="crop-table-wrap"><table><thead><tr><th>{t.cropName}</th><th>{t.category}</th><th>{t.condition}</th></tr></thead><tbody>{cropData.map(c => <tr key={c.name}><td><div className="crop-cell"><span className="crop-emoji">{c.icon}</span><strong>{lang === "te" ? c.te : c.name}</strong></div></td><td>{c.type}</td><td>{AVAILABLE_CROPS.has(c.name) ? t.availableStatus : t.comingSoonStatus}</td></tr>)}</tbody></table></div></section>}

          {active === "history" && <section className="panel crop-panel"><div className="panel-heading"><div><div className="section-kicker">AI RECORDS</div><h2>{t.history}</h2></div></div>{history.length === 0 ? <div className="empty-result"><div className="leaf-illustration"><History size={30} /></div><strong>{t.noHistory}</strong><p>{t.scanFirst}</p></div> : <div className="crop-table-wrap"><table><thead><tr><th>{t.cropName}</th><th>Image</th><th>Prediction</th><th>Confidence</th><th>Date</th></tr></thead><tbody>{history.map((item, i) => <tr key={i}><td>{item.crop || "—"}</td><td>{item.fileName}</td><td>{pretty(item.prediction)}</td><td>{Number(item.confidence || 0).toFixed(2)}%</td><td>{item.date}</td></tr>)}</tbody></table></div>}</section>}

          {active === "settings" && <section className="panel crop-panel"><div className="panel-heading"><div><div className="section-kicker">PREFERENCES</div><h2>{t.settings}</h2><p>{t.settingsText}</p></div></div><div className="crop-select-row"><label>{t.language}</label><button className="language-btn" onClick={() => setLang(lang === "en" ? "te" : "en")}>{lang === "en" ? "English" : "తెలుగు"}</button></div><div className="model-warning"><ShieldCheck size={16} /><span>{t.modelNote}</span></div></section>}
        </div>
      </main>
    </div>
  );
}

export default App;
