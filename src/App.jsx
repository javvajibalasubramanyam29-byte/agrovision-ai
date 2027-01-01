
import { useState } from "react";
import {
  Activity, AlertCircle, ArrowUpRight, Bell, BookOpen, Camera,
  CheckCircle2, ChevronDown, CloudSun, FileImage, Globe2, Home,
  History, Leaf, Menu, Search, ScanLine, Settings, ShieldCheck,
  Sprout, UploadCloud, X
} from "lucide-react";

const API_URL = "https://agrovision-ai-m19w.onrender.com/predict";

const copy = {
  en: {
    dashboard: "Dashboard", detection: "Disease detection",
    crops: "Crop library", history: "Scan history", settings: "Settings",
    overview: "Overview", welcome: "Good morning, farmer",
    subtitle: "Your crop health overview at a glance.",
    healthy: "Crop health status", monitored: "Crops being monitored",
    scans: "Scans this month", alerts: "Attention needed",
    quick: "Quick disease check", uploadTitle: "Upload a leaf image",
    uploadText: "Choose a clear photo of one leaf. JPG, PNG or WEBP, up to 10 MB.",
    browse: "Choose image", analyze: "Analyze image",
    analyzing: "Analyzing image...", cropStatus: "Crop monitoring",
    cropName: "Crop", condition: "Status", lastCheck: "Last check",
    good: "Looking good", monitor: "Monitor", viewAll: "View all",
    noData: "No AI diagnosis yet",
    noDataText: "Upload a tomato leaf image to get an AI prediction.",
    tips: "Field note",
    tipsText: "Photograph one leaf in natural light. Keep the leaf in focus and avoid heavy shadows.",
    search: "Search crops, scans...", language: "Language",
    nav: "Navigation", demo: "Prototype",
    uploadError: "Please select an image first.",
    fileError: "Choose an image under 10 MB.",
    tomatoOnly: "The AI model currently supports Tomato only.",
    modelNote: "Tomato AI model connected. Other crop models are coming soon.",
    prediction: "AI prediction", confidence: "Confidence",
    topPredictions: "Top 3 predictions",
    disclaimer: "AI prediction only. Confirm with an agricultural expert.",
    lowConfidence: "Confidence is below 50%. Take another clear photo and verify the result.",
    scanComplete: "Analysis completed", noHistory: "No scan history yet",
    scanFirst: "Your completed scans will appear here.",
    failed: "Analysis failed. Please try again.",
    resultTitle: "Diagnosis result", remove: "Remove image",
    preview: "Image preview", supported: "Supported crops",
    supportedSub: "Initial crop coverage for the first release",
    category: "Category", status: "Condition",
    settingsTitle: "Settings", settingsText: "AgroVision AI preferences",
    healthyResult: "Healthy"
  },
  te: {
    dashboard: "డాష్‌బోర్డ్", detection: "వ్యాధి గుర్తింపు",
    crops: "పంటల వివరాలు", history: "స్కాన్ చరిత్ర",
    settings: "సెట్టింగ్స్", overview: "సారాంశం",
    welcome: "శుభోదయం రైతు", subtitle: "మీ పంట ఆరోగ్య వివరాలు ఒకే చోట.",
    healthy: "పంట ఆరోగ్య స్థితి", monitored: "పర్యవేక్షణలో ఉన్న పంటలు",
    scans: "ఈ నెల స్కాన్లు", alerts: "శ్రద్ధ అవసరం",
    quick: "త్వరిత వ్యాధి పరీక్ష", uploadTitle: "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadText: "ఒక ఆకును స్పష్టంగా ఫోటో తీయండి. JPG, PNG లేదా WEBP, గరిష్ఠం 10 MB.",
    browse: "చిత్రాన్ని ఎంచుకోండి", analyze: "చిత్రాన్ని విశ్లేషించు",
    analyzing: "విశ్లేషిస్తోంది...", cropStatus: "పంట పర్యవేక్షణ",
    cropName: "పంట", condition: "స్థితి", lastCheck: "చివరి పరిశీలన",
    good: "బాగుంది", monitor: "గమనించండి", viewAll: "అన్నీ చూడండి",
    noData: "ఇంకా AI నిర్ధారణ లేదు",
    noDataText: "AI అంచనా పొందడానికి టమాటా ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    tips: "పొలం సూచన",
    tipsText: "సహజ కాంతిలో ఒక ఆకును స్పష్టంగా ఫోటో తీయండి.",
    search: "పంటలు, స్కాన్లు వెతకండి...", language: "భాష",
    nav: "నావిగేషన్", demo: "ప్రోటోటైప్",
    uploadError: "ముందుగా ఒక చిత్రాన్ని ఎంచుకోండి.",
    fileError: "10 MB కంటే తక్కువ పరిమాణంలో ఉన్న చిత్రాన్ని ఎంచుకోండి.",
    tomatoOnly: "ప్రస్తుతం AI మోడల్ టమాటా పంటకు మాత్రమే మద్దతు ఇస్తుంది.",
    modelNote: "టమాటా AI మోడల్ అనుసంధానించబడింది. ఇతర పంటల మోడళ్లు త్వరలో వస్తాయి.",
    prediction: "AI అంచనా", confidence: "నమ్మక స్థాయి",
    topPredictions: "మొదటి 3 అంచనాలు",
    disclaimer: "ఇది AI అంచనా మాత్రమే. వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.",
    lowConfidence: "నమ్మక స్థాయి 50% కంటే తక్కువ. మరో స్పష్టమైన ఫోటో తీసుకోండి.",
    scanComplete: "విశ్లేషణ పూర్తయింది", noHistory: "ఇంకా స్కాన్ చరిత్ర లేదు",
    scanFirst: "మీ స్కాన్ల వివరాలు ఇక్కడ కనిపిస్తాయి.",
    failed: "విశ్లేషణ విఫలమైంది. మళ్లీ ప్రయత్నించండి.",
    resultTitle: "ఫలితాల వివరాలు", remove: "తొలగించు",
    preview: "చిత్ర ప్రివ్యూ", supported: "మద్దతు ఉన్న పంటలు",
    supportedSub: "మొదటి విడుదలలో చేర్చిన పంటలు",
    category: "వర్గం", status: "స్థితి",
    settingsTitle: "సెట్టింగ్స్", settingsText: "AgroVision AI ప్రాధాన్యతలు",
    healthyResult: "ఆరోగ్యంగా ఉంది"
  }
};

const cropData = [
  { name: "Tomato", te: "టమాటా", type: "Vegetable", icon: "🍅", status: "good", scans: 18 },
  { name: "Chilli", te: "మిరప", type: "Vegetable", icon: "🌶️", status: "monitor", scans: 12 },
  { name: "Rice", te: "వరి", type: "Cereal", icon: "🌾", status: "good", scans: 24 },
  { name: "Groundnut", te: "వేరుశెనగ", type: "Oilseed", icon: "🥜", status: "good", scans: 9 },
  { name: "Cotton", te: "పత్తి", type: "Cash crop", icon: "☁️", status: "monitor", scans: 7 }
];

function formatDisease(name) {
  if (!name) return "Unknown";
  return name
    .replace(/^Tomato_+/, "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, letter => letter.toUpperCase());
}

function Stat({ icon: Icon, tone, label, value, sub }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={20}/></div>
      <div>
        <span>{label}</span>
        <h2>{value}</h2>
        <small>{sub}</small>
      </div>
    </div>
  );
}

function PredictionResult({ result, t }) {
  if (!result) return null;
  const confidence = Number(result.confidence || 0);
  const disease = formatDisease(result.prediction);
  const healthy = String(result.prediction).toLowerCase().includes("healthy");

  return (
    <div className="panel result-panel">
      <div className="panel-heading compact">
        <div>
          <div className="section-kicker">AI ANALYSIS</div>
          <h2>{t.resultTitle}</h2>
        </div>
        <span className="status good"><CheckCircle2 size={14}/> {t.scanComplete}</span>
      </div>
      <div className="diagnosis-result">
        <div className="leaf-illustration">
          {healthy ? <CheckCircle2 size={32}/> : <AlertCircle size={32}/>}
        </div>
        <div>
          <div className="section-kicker">{t.prediction}</div>
          <h2>{disease}</h2>
          <p>{t.confidence}: <strong>{confidence.toFixed(2)}%</strong></p>
        </div>
      </div>
      <div className="confidence-track">
        <div className="confidence-fill" style={{width: `${Math.min(100, Math.max(0, confidence))}%`}}/>
      </div>
      {confidence < 50 && <div className="notice"><AlertCircle size={16}/>{t.lowConfidence}</div>}
      <h3>{t.topPredictions}</h3>
      <div className="top-predictions">
        {(result.top3 || []).map((item, index) => (
          <div className="prediction-row" key={item.disease || index}>
            <span>{index + 1}. {formatDisease(item.disease)}</span>
            <strong>{Number(item.confidence).toFixed(2)}%</strong>
          </div>
        ))}
      </div>
      <div className="result-footer">
        <span><ShieldCheck size={15}/>{t.disclaimer}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [active, setActive] = useState("dashboard");
  const [selectedCrop, setSelectedCrop] = useState("Tomato");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = copy[lang];

  const navItems = [
    { id: "dashboard", label: t.dashboard, icon: Home },
    { id: "detection", label: t.detection, icon: ScanLine },
    { id: "crops", label: t.crops, icon: Sprout },
    { id: "history", label: t.history, icon: History }
  ];

  function changePage(page) {
    setActive(page);
    setMobileOpen(false);
  }

  function handleFile(nextFile) {
    if (!nextFile) return;
    if (!nextFile.type.startsWith("image/") || nextFile.size > 10 * 1024 * 1024) {
      setNotice(t.fileError);
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
    setResult(null);
    setNotice("");
  }

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
    setResult(null);
    setNotice("");
  }

  async function analyze() {
    if (!file) {
      setNotice(t.uploadError);
      return;
    }
    if (selectedCrop !== "Tomato") {
      setNotice(t.tomatoOnly);
      return;
    }

    setLoading(true);
    setNotice("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        let message = t.failed;
        try {
          const errorData = await response.json();
          message = errorData.detail || message;
        } catch {}
        throw new Error(message);
      }

      const data = await response.json();
      setResult(data);
      setHistory(previous => [{
        ...data,
        fileName: file.name,
        date: new Date().toLocaleString()
      }, ...previous]);
    } catch (error) {
      setNotice(error.message || t.failed);
    } finally {
      setLoading(false);
    }
  }

  const pageTitle = navItems.find(item => item.id === active)?.label || t.settings;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Leaf size={23}/></div>
          <div>
            <strong>AgroVision<span> AI</span></strong>
            <small>SMART FARMING PLATFORM</small>
          </div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={19}/></button>
        </div>

        <div className="nav-caption">{t.nav}</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} className={`nav-link ${active === item.id ? "active" : ""}`} onClick={() => changePage(item.id)}>
                <Icon size={18}/><span>{item.label}</span>
                {item.id === "detection" && <i className="nav-dot"/>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><BookOpen size={17}/></div>
            <strong>Agri knowledge</strong>
            <p>Practical crop care starts with early observation.</p>
            <button onClick={() => changePage("crops")}>Explore crops <ArrowUpRight size={14}/></button>
          </div>
          <button className="nav-link settings-link" onClick={() => changePage("settings")}>
            <Settings size={18}/><span>{t.settings}</span>
          </button>
          <div className="profile">
            <div className="avatar">AV</div>
            <div className="profile-info"><strong>Farm workspace</strong><small>Personal account</small></div>
            <ChevronDown size={16}/>
          </div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)}/>}

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button className="menu-btn" onClick={() => setMobileOpen(true)}><Menu size={20}/></button>
            <div className="breadcrumb">AgroVision AI <span>/</span> <b>{pageTitle}</b></div>
          </div>
          <div className="top-actions">
            <label className="searchbox">
              <Search size={16}/><input placeholder={t.search}/><kbd>⌘ K</kbd>
            </label>
            <button className="language-btn" onClick={() => setLang(lang === "en" ? "te" : "en")}>
              <Globe2 size={17}/><span>{lang === "en" ? "EN" : "తెలుగు"}</span>
            </button>
            <button className="icon-btn notification"><Bell size={18}/><i/></button>
            <div className="top-avatar">AV</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot"/> {t.overview}<span className="prototype-pill">{t.demo}</span></div>
              <h1>{t.welcome} <span>🌱</span></h1>
              <p>{t.subtitle}</p>
            </div>
            <div className="date-chip"><CloudSun size={18}/><span>Field workspace</span></div>
          </div>

          {active === "dashboard" && (
            <>
              <section className="stats-grid">
                <Stat icon={Leaf} tone="green" label={t.healthy} value="Good" sub="3 of 5 crops"/>
                <Stat icon={Sprout} tone="lime" label={t.monitored} value="05" sub="Across your farm"/>
                <Stat icon={ScanLine} tone="blue" label={t.scans} value={String(70 + history.length)} sub="Across all crops"/>
                <Stat icon={AlertCircle} tone="amber" label={t.alerts} value="02" sub="Review crop status"/>
              </section>

              <section className="main-grid">
                <div className="panel scan-panel">
                  <div className="panel-heading">
                    <div>
                      <div className="section-kicker">AI TOOLKIT</div>
                      <h2>{t.quick}</h2>
                      <p>Check a crop leaf for visible disease symptoms.</p>
                    </div>
                    <div className="heading-icon"><ScanLine size={20}/></div>
                  </div>

                  <div className="crop-select-row">
                    <label htmlFor="crop-select">Select crop</label>
                    <div className="select-wrap">
                      <Sprout size={16}/>
                      <select id="crop-select" value={selectedCrop} onChange={e => {setSelectedCrop(e.target.value); setResult(null); setNotice("");}}>
                        {cropData.map(crop => <option key={crop.name} value={crop.name}>{lang === "te" ? crop.te : crop.name}</option>)}
                      </select>
                      <ChevronDown size={15}/>
                    </div>
                  </div>

                  <div className={`upload-zone ${preview ? "has-preview" : ""}`} onDragOver={e => e.preventDefault()} onDrop={e => {e.preventDefault(); handleFile(e.dataTransfer.files?.[0]);}}>
                    {preview ? (
                      <div className="preview-wrap">
                        <img src={preview} alt="Selected crop leaf"/>
                        <div className="preview-meta">
                          <span className="file-icon"><FileImage size={17}/></span>
                          <div><strong>{file?.name}</strong><small>{(file?.size / 1024).toFixed(0)} KB · {t.preview}</small></div>
                          <button onClick={clearFile} aria-label={t.remove}><X size={17}/></button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="upload-icon"><UploadCloud size={25}/></div>
                        <strong>{t.uploadTitle}</strong>
                        <p>{t.uploadText}</p>
                        <label className="browse-btn">
                          <Camera size={16}/>{t.browse}
                          <input type="file" accept="image/*" onChange={e => handleFile(e.target.files?.[0])}/>
                        </label>
                      </>
                    )}
                  </div>

                  {notice && <div className="notice"><AlertCircle size={16}/>{notice}</div>}
                  <button className="primary-btn analyze-btn" onClick={analyze} disabled={loading}>
                    <ScanLine size={17}/>{loading ? t.analyzing : t.analyze}<ArrowUpRight size={16}/>
                  </button>
                  <div className="model-warning"><ShieldCheck size={16}/><span>{t.modelNote}</span></div>
                </div>

                <div className="right-stack">
                  {result ? <PredictionResult result={result} t={t}/> : (
                    <div className="panel result-panel">
                      <div className="panel-heading compact">
                        <div><div className="section-kicker">LATEST SCAN</div><h2>{t.noData}</h2></div>
                        <span className="pending-tag"><span/> Pending</span>
                      </div>
                      <div className="empty-result">
                        <div className="leaf-illustration"><Leaf size={32}/></div>
                        <strong>{t.noData}</strong><p>{t.noDataText}</p>
                      </div>
                      <div className="result-footer"><span><ShieldCheck size={15}/>{t.modelNote}</span></div>
                    </div>
                  )}
                  <div className="panel field-note">
                    <div className="note-icon"><BookOpen size={18}/></div>
                    <div><div className="section-kicker">{t.tips}</div><p>{t.tipsText}</p></div>
                  </div>
                </div>
              </section>

              <section className="panel crop-panel">
                <div className="panel-heading table-heading">
                  <div><div className="section-kicker">YOUR FARM</div><h2>{t.cropStatus}</h2></div>
                  <button className="text-btn" onClick={() => changePage("crops")}>{t.viewAll}<ArrowUpRight size={15}/></button>
                </div>
                <div className="crop-table-wrap">
                  <table>
                    <thead><tr><th>{t.cropName}</th><th>{t.category}</th><th>{t.condition}</th><th>Scans</th><th>{t.lastCheck}</th></tr></thead>
                    <tbody>
                      {cropData.map(crop => (
                        <tr key={crop.name}>
                          <td><div className="crop-cell"><span className="crop-emoji">{crop.icon}</span><strong>{lang === "te" ? crop.te : crop.name}</strong></div></td>
                          <td className="muted-cell">{crop.type}</td>
                          <td><span className={`status ${crop.status}`}>{crop.status === "good" ? <CheckCircle2 size={14}/> : <AlertCircle size={14}/>} {crop.status === "good" ? t.good : t.monitor}</span></td>
                          <td className="number-cell">{crop.scans}</td><td className="muted-cell">—</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {active === "detection" && (
            <section className="main-grid">
              <div className="panel scan-panel">
                <div className="panel-heading"><div><div className="section-kicker">AI TOOLKIT</div><h2>{t.quick}</h2><p>{t.uploadText}</p></div></div>
                <div className="crop-select-row">
                  <label htmlFor="crop-select-page">Select crop</label>
                  <div className="select-wrap"><Sprout size={16}/>
                    <select id="crop-select-page" value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)}>
                      {cropData.map(crop => <option key={crop.name} value={crop.name}>{crop.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="upload-zone">
             
