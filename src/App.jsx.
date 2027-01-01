import { useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowUpRight, Bell, BookOpen, Camera, CheckCircle2,
  ChevronDown, CloudSun, FileImage, Globe2, Home, Leaf, Menu, Search,
  Settings, ShieldCheck, Sprout, UploadCloud, X, History, ScanLine
} from "lucide-react";

const copy = {
  en: {
    overview: "Overview", dashboard: "Dashboard", detection: "Disease detection",
    crops: "Crop library", history: "Scan history", settings: "Settings",
    welcome: "Good morning, farmer", subtitle: "Your crop health overview at a glance.",
    healthy: "Crop health status", monitored: "Crops being monitored",
    scans: "Scans this month", alerts: "Attention needed", recent: "Recent activity",
    viewAll: "View all", quick: "Quick disease check", uploadTitle: "Upload a leaf image",
    uploadText: "Choose a clear photo of one leaf. JPG, PNG or WEBP, up to 10 MB.",
    browse: "Choose image", selected: "Selected image", remove: "Remove image",
    analyze: "Analyze image", modelNote: "AI model connection is coming next. This first version is the working dashboard and upload interface.",
    cropStatus: "Crop monitoring", cropName: "Crop", condition: "Status", lastCheck: "Last check",
    good: "Looking good", monitor: "Monitor", noData: "No AI diagnosis yet",
    noDataText: "Upload a crop image to prepare a scan. The real model will be connected in the next development step.",
    allCrops: "Supported crops", allCropsSub: "Initial crop coverage for the first release",
    tips: "Field note", tipsText: "For better results, photograph one leaf in natural light. Keep the leaf in focus and avoid heavy shadows.",
    search: "Search crops, scans...", notifications: "Notifications", language: "Language",
    demo: "Prototype", notConnected: "AI model not connected", nav: "Navigation",
    uploadError: "Please select an image first.", fileError: "Please choose an image under 10 MB.",
    preview: "Image preview", ready: "Ready for model integration"
  },
  te: {
    overview: "సారాంశం", dashboard: "డాష్‌బోర్డ్", detection: "వ్యాధి గుర్తింపు",
    crops: "పంటల వివరాలు", history: "స్కాన్ చరిత్ర", settings: "సెట్టింగ్స్",
    welcome: "శుభోదయం, రైతు", subtitle: "మీ పంట ఆరోగ్య వివరాలు ఒకే చోట.",
    healthy: "పంట ఆరోగ్య స్థితి", monitored: "పర్యవేక్షణలో ఉన్న పంటలు",
    scans: "ఈ నెల స్కాన్లు", alerts: "శ్రద్ధ అవసరం", recent: "ఇటీవలి కార్యకలాపాలు",
    viewAll: "అన్నీ చూడండి", quick: "త్వరిత వ్యాధి పరీక్ష", uploadTitle: "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadText: "ఒక ఆకును స్పష్టంగా ఫోటో తీయండి. JPG, PNG లేదా WEBP, గరిష్ఠం 10 MB.",
    browse: "చిత్రాన్ని ఎంచుకోండి", selected: "ఎంచుకున్న చిత్రం", remove: "తొలగించు",
    analyze: "చిత్రాన్ని విశ్లేషించు", modelNote: "AI మోడల్ కనెక్షన్ తదుపరి దశలో వస్తుంది. ఇది ప్రస్తుతం పనిచేసే డాష్‌బోర్డ్ మరియు అప్‌లోడ్ ఇంటర్‌ఫేస్.",
    cropStatus: "పంట పర్యవేక్షణ", cropName: "పంట", condition: "స్థితి", lastCheck: "చివరి పరిశీలన",
    good: "బాగుంది", monitor: "గమనించండి", noData: "ఇంకా AI నిర్ధారణ లేదు",
    noDataText: "స్కాన్ కోసం పంట చిత్రాన్ని అప్‌లోడ్ చేయండి. తదుపరి దశలో నిజమైన మోడల్‌ను కలుపుతాము.",
    allCrops: "మద్దతు ఉన్న పంటలు", allCropsSub: "మొదటి విడుదలలో చేర్చిన పంటలు",
    tips: "పొలం సూచన", tipsText: "మెరుగైన ఫలితాల కోసం సహజ కాంతిలో ఒక ఆకును ఫోటో తీయండి. ఆకు స్పష్టంగా కనిపించేలా చూడండి.",
    search: "పంటలు, స్కాన్లు వెతకండి...", notifications: "నోటిఫికేషన్లు", language: "భాష",
    demo: "ప్రోటోటైప్", notConnected: "AI మోడల్ ఇంకా కనెక్ట్ కాలేదు", nav: "నావిగేషన్",
    uploadError: "ముందుగా ఒక చిత్రాన్ని ఎంచుకోండి.", fileError: "10 MB కంటే తక్కువ పరిమాణంలో ఉన్న చిత్రాన్ని ఎంచుకోండి.",
    preview: "చిత్ర ప్రివ్యూ", ready: "మోడల్ అనుసంధానానికి సిద్ధంగా ఉంది"
  }
};

const cropData = [
  { name: "Tomato", te: "టమాటా", type: "Vegetable", status: "good", icon: "🍅", scans: 18 },
  { name: "Chilli", te: "మిరప", type: "Vegetable", status: "monitor", icon: "🌶️", scans: 12 },
  { name: "Rice", te: "వరి", type: "Cereal", status: "good", icon: "🌾", scans: 24 },
  { name: "Groundnut", te: "వేరుశెనగ", type: "Oilseed", status: "good", icon: "🥜", scans: 9 },
  { name: "Cotton", te: "పత్తి", type: "Cash crop", status: "monitor", icon: "☁️", scans: 7 }
];

function App() {
  const [lang, setLang] = useState("en");
  const [active, setActive] = useState("dashboard");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("Tomato");
  const [notice, setNotice] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang];

  const navItems = [
    { id: "dashboard", label: t.dashboard, icon: Home },
    { id: "detection", label: t.detection, icon: ScanLine },
    { id: "crops", label: t.crops, icon: Sprout },
    { id: "history", label: t.history, icon: History }
  ];

  const selectedName = useMemo(() => {
    const c = cropData.find(x => x.name === selectedCrop);
    return lang === "te" ? c?.te : c?.name;
  }, [selectedCrop, lang]);

  function handleFile(next) {
    if (!next) return;
    if (!next.type.startsWith("image/") || next.size > 10 * 1024 * 1024) {
      setNotice(t.fileError);
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setFile(next);
    setPreview(URL.createObjectURL(next));
    setNotice("");
  }

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
    setNotice("");
  }

  function analyze() {
    if (!file) {
      setNotice(t.uploadError);
      return;
    }
    setNotice(t.notConnected + " — " + t.ready);
  }

  const pageTitle = navItems.find(n => n.id === active)?.label || t.dashboard;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Leaf size={23} strokeWidth={2.4}/></div>
          <div><strong>AgroVision<span> AI</span></strong><small>SMART FARMING PLATFORM</small></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button>
        </div>
        <div className="nav-caption">{t.nav}</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-link ${active === item.id ? "active" : ""}`} onClick={() => {setActive(item.id); setMobileOpen(false);}}>
              <Icon size={18}/><span>{item.label}</span>{item.id === "detection" && <i className="nav-dot"/>}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><BookOpen size={17}/></div>
            <strong>Agri knowledge</strong>
            <p>Practical crop care starts with early observation.</p>
            <button onClick={() => setActive("crops")}>Explore crops <ArrowUpRight size={14}/></button>
          </div>
          <button className="nav-link settings-link" onClick={() => setActive("settings")}><Settings size={18}/><span>{t.settings}</span></button>
          <div className="profile">
            <div className="avatar">AV</div><div className="profile-info"><strong>Farm workspace</strong><small>Personal account</small></div><ChevronDown size={16}/>
          </div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button className="menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
            <div className="breadcrumb">AgroVision AI <span>/</span> <b>{pageTitle}</b></div>
          </div>
          <div className="top-actions">
            <label className="searchbox"><Search size={16}/><input placeholder={t.search}/><kbd>⌘ K</kbd></label>
            <button className="language-btn" onClick={() => setLang(lang === "en" ? "te" : "en")} title={t.language}><Globe2 size={17}/><span>{lang === "en" ? "EN" : "తెలుగు"}</span></button>
            <button className="icon-btn notification" aria-label={t.notifications}><Bell size={18}/><i/></button>
            <div className="top-avatar">AV</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow"><span className="live-dot"/> {t.overview} <span className="prototype-pill">{t.demo}</span></div>
              <h1>{t.welcome} <span>🌱</span></h1><p>{t.subtitle}</p></div>
            <div className="date-chip"><CloudSun size={18}/><span>Field workspace</span></div>
          </div>

          {active === "dashboard" && <>
            <section className="stats-grid">
              <Stat icon={Leaf} tone="green" label={t.healthy} value="Good" sub="3 of 5 crops" />
              <Stat icon={Sprout} tone="lime" label={t.monitored} value="05" sub="Across your farm" />
              <Stat icon={ScanLine} tone="blue" label={t.scans} value="70" sub="Across all crops" />
              <Stat icon={AlertCircle} tone="amber" label={t.alerts} value="02" sub="Review crop status" />
            </section>

            <section className="main-grid">
              <div className="panel scan-panel">
                <div className="panel-heading"><div><div className="section-kicker">AI TOOLKIT</div><h2>{t.quick}</h2><p>Check a crop leaf for visible disease symptoms.</p></div><div className="heading-icon"><ScanLine size={20}/></div></div>
                <div className="crop-select-row"><label htmlFor="crop-select">Select crop</label><div className="select-wrap"><Sprout size={16}/><select id="crop-select" value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)}>{cropData.map(c => <option key={c.name} value={c.name}>{lang === "te" ? c.te : c.name}</option>)}</select><ChevronDown size={15}/></div></div>
                <div className={`upload-zone ${preview ? "has-preview" : ""}`} onDragOver={e => e.preventDefault()} onDrop={e => {e.preventDefault(); handleFile(e.dataTransfer.files?.[0]);}}>
                  {preview ? <div className="preview-wrap"><img src={preview} alt="Selected crop leaf preview"/><div className="preview-meta"><span className="file-icon"><FileImage size={17}/></span><div><strong>{file?.name}</strong><small>{(file?.size / 1024).toFixed(0)} KB · {t.preview}</small></div><button onClick={clearFile} aria-label={t.remove}><X size={17}/></button></div></div> :
                    <><div className="upload-icon"><UploadCloud size={25}/></div><strong>{t.uploadTitle}</strong><p>{t.uploadText}</p><label className="browse-btn"><Camera size={16}/>{t.browse}<input type="file" accept="image/*" onChange={e => handleFile(e.target.files?.[0])}/></label></>}
                </div>
                {notice && <div className="notice"><AlertCircle size={16}/>{notice}</div>}
                <button className="primary-btn analyze-btn" onClick={analyze}><ScanLine size={17}/>{t.analyze}<ArrowUpRight size={16}/></button>
                <div className="model-warning"><ShieldCheck size={16}/><span>{t.modelNote}</span></div>
              </div>

              <div className="right-stack">
                <div className="panel result-panel">
                  <div className="panel-heading compact"><div><div className="section-kicker">LATEST SCAN</div><h2>{t.noData}</h2></div><span className="pending-tag"><span/> Pending</span></div>
                  <div className="empty-result"><div className="leaf-illustration"><Leaf size={32}/></div><strong>{t.noData}</strong><p>{t.noDataText}</p></div>
                  <div className="result-footer"><span><ShieldCheck size={15}/>{t.notConnected}</span><span>—</span></div>
                </div>
                <div className="panel field-note">
                  <div className="note-icon"><BookOpen size={18}/></div><div><div className="section-kicker">{t.tips}</div><p>{t.tipsText}</p></div>
                </div>
              </div>
            </section>

            <section className="panel crop-panel">
              <div className="panel-heading table-heading"><div><div className="section-kicker">YOUR FARM</div><h2>{t.cropStatus}</h2></div><button className="text-btn" onClick={() => setActive("crops")}>{t.viewAll}<ArrowUpRight size={15}/></button></div>
              <div className="crop-table-wrap"><table><thead><tr><th>{t.cropName}</th><th>Category</th><th>{t.condition}</th><th>Scans</th><th>{t.lastCheck}</th></tr></thead><tbody>{cropData.map(c => <tr key={c.name}><td><div className="crop-cell"><span className="crop-emoji">{c.icon}</span><strong>{lang === "te" ? c.te : c.name}</strong></div></td><td className="muted-cell">{c.type}</td><td><span className={`status ${c.status}`}>{c.status === "good" ? <CheckCircle2 size={14}/> : <AlertCircle size={14}/>} {c.status === "good" ? t.good : t.monitor}</span></td><td className="number-cell">{c.scans}</td><td className="muted-cell">—</td></tr>)}</tbody></table></div>
            </section>
          </>}

          {active === "detection" && <section className="single-page"><div className="panel scan-panel"><div className="panel-heading"><div><div className="section-kicker">AI TOOLKIT</div><h2>{t.quick}</h2><p>Choose the crop and upload a clear leaf photo.</p></div><div className="heading-icon"><ScanLine/></div></div><div className="crop-select-row"><label htmlFor="crop-select-2">Select crop</label><div className="select-wrap"><Sprout size={16}/><select id="crop-select-2" value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)}>{cropData.map(c => <option key={c.name} value={c.name}>{lang === "te" ? c.te : c.name}</option>)}</select><ChevronDown size={15}/></div></div><div className="upload-zone" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();handleFile(e.dataTransfer.files?.[0]);}}>{preview ? <div className="preview-wrap"><img src={preview} alt="Crop leaf"/><div className="preview-meta"><strong>{file?.name}</strong><button onClick={clearFile}><X size={17}/></button></div></div> : <><div className="upload-icon"><UploadCloud size={25}/></div><strong>{t.uploadTitle}</strong><p>{t.uploadText}</p><label className="browse-btn"><Camera size={16}/>{t.browse}<input type="file" accept="image/*" onChange={e=>handleFile(e.target.files?.[0])}/></label></>}</div>{notice && <div className="notice"><AlertCircle size={16}/>{notice}</div>}<button className="primary-btn analyze-btn" onClick={analyze}>{t.analyze}<ArrowUpRight size={16}/></button><div className="model-warning"><ShieldCheck size={16}/>{t.modelNote}</div></div></section>}

          {active === "crops" && <section className="crop-library"><div className="library-intro"><div className="section-kicker">CROP KNOWLEDGE BASE</div><h2>{t.allCrops}</h2><p>{t.allCropsSub}</p></div><div className="library-grid">{cropData.map(c=><div className="panel crop-card" key={c.name}><div className="crop-card-top"><span className="crop-big-emoji">{c.icon}</span><span className="crop-type">{c.type}</span></div><h3>{lang === "te" ? c.te : c.name}</h3><p>{c.scans} recorded scans in demo data</p><button className="outline-btn" onClick={()=>{setSelectedCrop(c.name);setActive("detection");}}><ScanLine size={15}/> Scan this crop</button></div>)}</div></section>}

          {active === "history" && <section className="panel history-empty"><div className="empty-history-icon"><History size={28}/></div><h2>{t.noData}</h2><p>{t.noDataText}</p><button className="primary-btn" onClick={()=>setActive("detection")}>{t.detection}<ArrowUpRight size={15}/></button></section>}

          {active === "settings" && <section className="panel settings-panel"><div className="section-kicker">PREFERENCES</div><h2>{t.settings}</h2><p>Choose the language used across the AgroVision AI dashboard.</p><button className="language-setting" onClick={()=>setLang(lang==="en"?"te":"en")}><Globe2 size={18}/>{t.language}: {lang==="en"?"English":"తెలుగు"}<ArrowUpRight size={16}/></button></section>}

          <footer className="footer"><span>© 2026 AgroVision AI</span><span>Built for smarter, healthier farming <Leaf size={13}/></span><span className="footer-status"><i/> Prototype build</span></footer>
        </div>
      </main>
    </div>
  );
}

function Stat({icon: Icon, tone, label, value, sub}) {
  return <div className="panel stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-sub">{sub}</div><div className="stat-decoration"><Activity size={44}/></div></div>;
}

export default App;
