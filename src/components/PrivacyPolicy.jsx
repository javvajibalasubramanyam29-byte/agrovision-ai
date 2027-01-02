import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  Database,
  ExternalLink,
  Eye,
  Globe2,
  Lock,
  Server,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { VERIFIED_LINKS } from "../data/agroData.js";

const CONTENT = {
  en: {
    eyebrow: "Privacy & Transparency",
    title: "Privacy Policy",
    updated: "Last updated: January 2, 2027",
    intro:
      "AgroVision AI is committed to transparent, privacy-respecting crop disease screening. This policy explains exactly what happens when you visit the website or upload a leaf photograph, based strictly on how the platform currently operates.",
    highlights: [
      { label: "Accounts required", value: "None" },
      { label: "App photo storage", value: "In-memory only" },
      { label: "Ads or tracking cookies", value: "None" },
      { label: "Data encryption", value: "HTTPS / TLS" },
    ],
    sections: [
      {
        id: "overview",
        icon: "shield",
        title: "1. What AgroVision AI Does",
        paragraphs: [
          "AgroVision AI is a free, browser-based agricultural screening tool that analyzes uploaded leaf photographs for Tomato (10 classes), Chilli (6 classes), and Rice (8 classes) using TensorFlow Lite models hosted on a FastAPI backend. Groundnut and Cotton are currently marked Coming Soon.",
          "Predictions are automated screening outputs only and are not guaranteed agricultural diagnoses or certified prescriptions.",
        ],
      },
      {
        id: "collected",
        icon: "database",
        title: "2. Information Processed",
        list: [
          "Leaf image file you choose to upload (JPG, PNG, or WEBP, up to 5 MB) when you click Analyze.",
          "Selected crop name (tomato, chilli, or rice) submitted with your image.",
          "Basic browser-session scan summary (crop name, file name, predicted label, confidence percentage, and local time) held strictly in temporary page memory so your Recent Scan History table can display during the current tab session.",
          "Standard network metadata (such as IP address, browser User-Agent, timestamp, and requested URL) automatically processed by hosting, CDN, and font providers when serving web pages or API requests.",
        ],
        note: "AgroVision AI does not ask for or collect your name, phone number, email address, account password, precise GPS location, contacts, microphone audio, or payment information.",
      },
      {
        id: "processing",
        icon: "lock",
        title: "3. How Uploaded Crop Images Are Processed & Stored",
        list: [
          "When you click Analyze, your browser sends the selected image directly over HTTPS to our backend API hosted on Render.",
          "The backend reads the image strictly into temporary RAM, validates its format and size, corrects EXIF rotation, resizes it to 224×224, runs TensorFlow Lite inference, and returns the prediction probabilities.",
          "The AgroVision AI application code does not save uploaded crop images to disk, a database, or cloud object storage.",
          "The backend rate limiter hashes client keys in memory (SHA-256) solely to prevent abuse and automatically expires old entries; raw IP addresses are not written into application logs. However, hashed IP-derived identifiers may still be considered pseudonymous technical data, so this tool does not promise complete anonymity.",
          "Browser storage (localStorage, sessionStorage, IndexedDB, and cookies) is not used by the website. Your Recent Scan History disappears automatically when you reload or close the browser tab.",
        ],
      },
      {
        id: "sharing",
        icon: "eye",
        title: "4. Whether Images Are Shared",
        paragraphs: [
          "Uploaded leaf photos are not sold, rented, used for advertising, or intentionally shared with third-party data brokers. Images are transmitted only to the infrastructure services needed to deliver the prediction response (Render and its edge proxy network).",
          "Uploaded user images are not automatically added to AgroVision AI training datasets.",
        ],
      },
      {
        id: "providers",
        icon: "server",
        title: "5. External Service Providers",
        paragraphs: [
          "Like most modern web applications, AgroVision AI relies on third-party infrastructure providers that may process standard request metadata under their own privacy policies:",
        ],
        providers: [
          {
            name: "Vercel",
            role: "Hosts and delivers the frontend website over HTTPS. Processes standard web request metadata (IP address, User-Agent, URL path).",
          },
          {
            name: "Render (and its edge proxy network)",
            role: "Hosts the FastAPI backend and TFLite inference API. Processes uploaded leaf images transiently in memory and standard HTTP access logs.",
          },
          {
            name: "Google Fonts",
            role: "Delivers display and Telugu typography (Fraunces, Plus Jakarta Sans, Noto Sans Telugu). Loading external font stylesheets sends your browser IP address and User-Agent to Google.",
          },
          {
            name: "GitHub",
            role: "Hosts the public source repository. Accessed only if you choose to click an external GitHub link.",
          },
        ],
      },
      {
        id: "logs",
        icon: "clock",
        title: "6. Server Logs, Metadata & Data Retention",
        paragraphs: [
          "While the AgroVision AI application itself does not permanently store uploaded photos or user profiles, we do not claim 'zero data collection' or 'zero logs.'",
          "Hosting and CDN providers (Vercel, Render, and Google Fonts) maintain standard operational server logs that may contain IP addresses, timestamps, HTTP status codes, and User-Agent strings for reliability, security, and abuse prevention. Exact log retention periods are governed by each provider's active hosting tier and policies.",
          "In-memory rate-limit counters in the backend expire automatically after the configured window (default: 60 seconds) and are bounded in size.",
        ],
      },
      {
        id: "rights",
        icon: "user",
        title: "7. Your Privacy Choices, Rights & Contact",
        list: [
          "Use the website without creating an account, logging in, or sharing personal contact details.",
          "Before uploading a photo, ensure it shows only the plant leaf and avoid capturing faces, people, or sensitive documents.",
          "You can remove a selected image preview at any time using the Remove button, or reload the tab to clear temporary scan history.",
          "You may block external fonts using browser privacy extensions if preferred (the site falls back to system fonts).",
          "Because AgroVision AI stores no user accounts or persistent uploaded images, most privacy inquiries relate to the public code or hosting behavior. You can submit questions or privacy concerns through the official public GitHub repository Issues page linked below (please avoid posting personal or sensitive information in public issues).",
        ],
      },
      {
        id: "limitations",
        icon: "alert",
        title: "8. Limitations & Updates",
        paragraphs: [
          "No online service can guarantee absolute security against every network or infrastructure risk. AgroVision AI enforces HTTPS transport, upload format/size validation, rate limiting, and security headers, and publishes its source code publicly for review.",
          "This policy describes the current implementation and does not claim formal legal certification or audited compliance with any specific regulatory framework. It will be updated whenever features change (for example, if user accounts, persistent scan history, or an Android app build are introduced in the future).",
        ],
      },
    ],
    githubBtn: "Open GitHub repository (Questions / Issues)",
    issuesNote:
      "Note: GitHub Issues are public. Do not share private phone numbers, addresses, or sensitive photos there.",
    apiDocsBtn: "View Backend API Docs",
  },
  te: {
    eyebrow: "గోప్యత & పారదర్శకత",
    title: "గోప్యతా విధానం (Privacy Policy)",
    updated: "చివరిసారిగా నవీకరించబడింది: జనవరి 2, 2027",
    intro:
      "AgroVision AI పారదర్శక మరియు గోప్యతను గౌరవించే పంట వ్యాధి పరీక్షను అందించడానికి కట్టుబడి ఉంది. ఈ వెబ్‌సైట్‌ను సందర్శించినప్పుడు లేదా ఆకు ఫోటోను అప్‌లోడ్ చేసినప్పుడు ఖచ్చితంగా ఏమి జరుగుతుందో ఈ విధానం వివరిస్తుంది.",
    highlights: [
      { label: "ఖాతా అవసరం", value: "లేదు" },
      { label: "యాప్ ఫోటో నిల్వ", value: "RAMలో మాత్రమే" },
      { label: "యాడ్స్ / కుకీలు", value: "లేవు" },
      { label: "డేటా భద్రత", value: "HTTPS / TLS" },
    ],
    sections: [
      {
        id: "overview",
        icon: "shield",
        title: "1. AgroVision AI ఏమి చేస్తుంది",
        paragraphs: [
          "AgroVision AI అనేది టమాటా (10 తరగతులు), మిరప (6 తరగతులు) మరియు వరి (8 తరగతులు) ఆకుల ఫోటోలను FastAPI బ్యాకెండ్‌లోని TensorFlow Lite మోడళ్లతో పరీక్షించే ఉచిత బ్రౌజర్ ఆధారిత సాధనం. వేరుశెనగ మరియు పత్తి ఇంకా 'త్వరలో వస్తుంది' స్థితిలోనే ఉన్నాయి.",
          "ఇవి AI ప్రాథమిక అంచనాలు మాత్రమే — ఖచ్చితమైన వ్యవసాయ నిర్ధారణ లేదా చికిత్స సిఫార్సులు కావు.",
        ],
      },
      {
        id: "collected",
        icon: "database",
        title: "2. ప్రాసెస్ చేసే సమాచారం",
        list: [
          "మీరు 'విశ్లేషించు' నొక్కినప్పుడు ఎంచుకున్న ఆకు ఫోటో ఫైల్ (JPG, PNG లేదా WEBP, గరిష్ఠం 5 MB).",
          "ఫోటోతో పాటు పంపే పంట పేరు (tomato, chilli లేదా rice).",
          "ప్రస్తుత బ్రౌజర్ ట్యాబ్ సెషన్‌లో మాత్రమే కనిపించే తాత్కాలిక స్కాన్ సారాంశం (పంట, ఫైల్ పేరు, అంచనా, నమ్మక శాతం, సమయం).",
          "వెబ్‌పేజీలు మరియు API అభ్యర్థనలను అందించేటప్పుడు హోస్టింగ్, CDN మరియు ఫాంట్ సర్వీసులు సహజంగా ప్రాసెస్ చేసే నెట్‌వర్క్ మెటాడేటా (IP చిరునామా, User-Agent, సమయం, URL).",
        ],
        note: "AgroVision AI మీ పేరు, ఫోన్ నంబర్, ఇమెయిల్, పాస్‌వర్డ్, GPS లొకేషన్, కాంటాక్ట్స్, మైక్రోఫోన్ ఆడియో లేదా చెల్లింపు వివరాలను అడగదు మరియు సేకరించదు.",
      },
      {
        id: "processing",
        icon: "lock",
        title: "3. అప్‌లోడ్ చేసిన ఆకు ఫోటోలు ఎలా ప్రాసెస్ చేయబడతాయి",
        list: [
          "మీరు ఎంచుకున్న ఫోటో HTTPS ద్వారా నేరుగా Renderలోని బ్యాకెండ్ APIకి పంపబడుతుంది.",
          "బ్యాకెండ్ ఫోటోను తాత్కాలిక మెమరీ (RAM)లో మాత్రమే చదివి, ఫార్మాట్ & పరిమాణాన్ని ధృవీకరించి, EXIF రొటేషన్ సరిదిద్ది, 224×224కి రీసైజ్ చేసి, TFLite అంచనా వేసి ఫలితాన్ని తిరిగి పంపుతుంది.",
          "AgroVision AI యాప్ కోడ్ అప్‌లోడ్ చేసిన ఫోటోలను డిస్క్‌లో, డేటాబేస్‌లో లేదా క్లౌడ్ స్టోరేజ్‌లో శాశ్వతంగా నిల్వ చేయదు.",
          "రేట్ లిమిటింగ్ కోసం క్లయింట్ కీలు మెమరీలో SHA-256 హాష్ చేయబడి నిర్ణీత సమయం తర్వాత స్వయంచాలకంగా తొలగించబడతాయి; అప్లికేషన్ లాగ్‌లలో IP చిరునామాలు రాయబడవు. అయినప్పటికీ హాష్ చేసిన IP ఆధారిత గుర్తింపుదారులు సాంకేతికంగా మారుపేరు (pseudonymous) డేటాగా పరిగణించబడవచ్చు; అందువల్ల మేము పూర్తి అనామకత్వాన్ని (complete anonymity) హామీ ఇవ్వము.",
          "ఈ వెబ్‌సైట్ localStorage, sessionStorage, IndexedDB లేదా కుకీలను ఉపయోగించదు. బ్రౌజర్ ట్యాబ్ రీలోడ్ చేస్తే ఇటీవలి స్కాన్ల జాబితా తొలగిపోతుంది.",
        ],
      },
      {
        id: "sharing",
        icon: "eye",
        title: "4. ఫోటోలు ఇతరులతో పంచుకోబడతాయా",
        paragraphs: [
          "అప్‌లోడ్ చేసిన ఫోటోలను అమ్మడం, ప్రకటనలకు వాడటం లేదా మూడవ పక్ష డేటా బ్రోకర్లతో పంచుకోవడం జరగదు. అంచనా ఫలితాన్ని అందించేందుకు అవసరమైన హోస్టింగ్ మౌలిక సదుపాయాలకు (Render మరియు దాని ప్రాక్సీ నెట్‌వర్క్) మాత్రమే పంపబడతాయి.",
          "వినియోగదారులు అప్‌లోడ్ చేసిన ఫోటోలు స్వయంచాలకంగా శిక్షణా డేటాసెట్లలో చేర్చబడవు.",
        ],
      },
      {
        id: "providers",
        icon: "server",
        title: "5. బాహ్య సర్వీస్ ప్రొవైడర్లు",
        paragraphs: [
          "వెబ్‌సైట్ మరియు API నిర్వహణ కోసం కింది బాహ్య ప్రొవైడర్లు తమ స్వంత గోప్యతా విధానాలకు అనుగుణంగా ప్రామాణిక అభ్యర్థన మెటాడేటాను ప్రాసెస్ చేయవచ్చు:",
        ],
        providers: [
          {
            name: "Vercel",
            role: "HTTPS ద్వారా ఫ్రంట్‌ఎండ్ వెబ్‌సైట్‌ను హోస్ట్ చేస్తుంది. ప్రామాణిక వెబ్ అభ్యర్థన మెటాడేటా (IP, User-Agent, URL) ప్రాసెస్ చేస్తుంది.",
          },
          {
            name: "Render (మరియు దాని ఎడ్జ్ ప్రాక్సీ నెట్‌వర్క్)",
            role: "FastAPI బ్యాకెండ్ & TFLite మోడళ్లను హోస్ట్ చేస్తుంది. ఆకు ఫోటోలను తాత్కాలికంగా RAMలో మరియు ప్రామాణిక HTTP లాగ్‌లను ప్రాసెస్ చేస్తుంది.",
          },
          {
            name: "Google Fonts",
            role: "ఇంగ్లీష్ & తెలుగు ఫాంట్లను (Fraunces, Plus Jakarta Sans, Noto Sans Telugu) లోడ్ చేస్తుంది. దీనివల్ల బ్రౌజర్ IP మరియు User-Agent Googleకి వెళ్తాయి.",
          },
          {
            name: "GitHub",
            role: "పబ్లిక్ సోర్స్ కోడ్ రిపాజిటరీని హోస్ట్ చేస్తుంది. మీరు GitHub లింక్ క్లిక్ చేసినప్పుడు మాత్రమే యాక్సెస్ అవుతుంది.",
          },
        ],
      },
      {
        id: "logs",
        icon: "clock",
        title: "6. సర్వర్ లాగ్‌లు & డేటా నిల్వ కాలం",
        paragraphs: [
          "AgroVision AI అప్లికేషన్ స్వయంగా ఫోటోలను లేదా ప్రొఫైళ్లను నిల్వ చేయకపోయినప్పటికీ, మేము 'ఎలాంటి డేటా సేకరణ లేదు' లేదా 'జీరో లాగ్‌లు' అని తప్పుడు హామీ ఇవ్వము.",
          "Vercel, Render మరియు Google Fonts వంటి ప్రొవైడర్లు భద్రత మరియు స్థిరత్వం కోసం IP చిరునామాలు, సమయాలు, HTTP స్టేటస్ కోడ్‌లు వంటి ప్రామాణిక సర్వర్ లాగ్‌లను నిర్వహిస్తాయి. వాటి నిల్వ కాలం ఆయా ప్రొవైడర్ విధానాలపై ఆధారపడి ఉంటుంది.",
          "బ్యాకెండ్‌లోని రేట్ లిమిట్ కౌంటర్లు డిఫాల్ట్‌గా 60 సెకన్ల తర్వాత స్వయంచాలకంగా గడువు ముగుస్తాయి.",
        ],
      },
      {
        id: "rights",
        icon: "user",
        title: "7. మీ గోప్యతా ఎంపికలు & సంప్రదింపు",
        list: [
          "ఖాతా సృష్టించకుండా, వ్యక్తిగత వివరాలు ఇవ్వకుండా వెబ్‌సైట్‌ను ఉపయోగించవచ్చు.",
          "ఫోటో అప్‌లోడ్ చేసే ముందు అందులో పంట ఆకు మాత్రమే ఉండేలా చూసుకోండి; మనుషుల ముఖాలు లేదా వ్యక్తిగత పత్రాలు లేకుండా జాగ్రత్తపడండి.",
          "Remove బటన్‌తో ఎప్పుడైనా చిత్రాన్ని తొలగించవచ్చు; ట్యాబ్ రీలోడ్ చేసి తాత్కాలిక స్కాన్ చరిత్రను క్లియర్ చేయవచ్చు.",
          "కావాలంటే బ్రౌజర్ ఎక్స్‌టెన్షన్ ద్వారా బాహ్య ఫాంట్లను నిరోధించవచ్చు (సిస్టమ్ ఫాంట్లు ఉపయోగించబడతాయి).",
          "ప్రశ్నలు లేదా గోప్యతా సమస్యల కోసం కింద ఉన్న అధికారిక GitHub రిపాజిటరీ Issues పేజీ ద్వారా తెలియజేయవచ్చు.",
        ],
      },
      {
        id: "limitations",
        icon: "alert",
        title: "8. పరిమితులు & మార్పులు",
        paragraphs: [
          "ఏ ఆన్‌లైన్ సేవ కూడా పూర్తి నెట్‌వర్క్ భద్రతకు 100% హామీ ఇవ్వలేదు. అయితే AgroVision AI HTTPS, ఫైల్ ధృవీకరణ, రేట్ లిమిటింగ్, సెక్యూరిటీ హెడర్లు మరియు పబ్లిక్ సోర్స్ కోడ్ పారదర్శకతను పాటిస్తుంది.",
          "ఈ విధానం ప్రస్తుత అమలును మాత్రమే వివరిస్తుంది మరియు ఏ ప్రత్యేక చట్టపరమైన సర్టిఫికేషన్‌ను క్లెయిమ్ చేయదు. భవిష్యత్తులో ఖాతాలు, డేటాబేస్ లేదా Android యాప్ వంటి ఫీచర్లు చేరితే ఈ విధానం నవీకరించబడుతుంది.",
        ],
      },
    ],
    githubBtn: "GitHub రిపాజిటరీ (ప్రశ్నలు / Issues)",
    issuesNote:
      "గమనిక: GitHub Issues అందరికీ కనిపిస్తాయి. అక్కడ వ్యక్తిగత ఫోన్ నంబర్లు, చిరునామాలు లేదా సున్నితమైన ఫోటోలను పోస్ట్ చేయవద్దు.",
    apiDocsBtn: "బ్యాకెండ్ API డాక్యుమెంటేషన్",
  },
};

function SectionIcon({ name }) {
  switch (name) {
    case "database":
      return <Database size={18} />;
    case "lock":
      return <Lock size={18} />;
    case "eye":
      return <Eye size={18} />;
    case "server":
      return <Server size={18} />;
    case "clock":
      return <Clock size={18} />;
    case "user":
      return <UserCheck size={18} />;
    case "alert":
      return <AlertTriangle size={18} />;
    default:
      return <ShieldCheck size={18} />;
  }
}

export default function PrivacyPolicy({ lang = "en" }) {
  const c = CONTENT[lang] || CONTENT.en;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.intro}</p>
          <p className="privacy-updated">
            <Globe2 size={14} aria-hidden="true" />
            <span>{c.updated}</span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container privacy-wrap">
          <div className="privacy-highlights" role="list">
            {c.highlights.map((item) => (
              <div className="privacy-stat" role="listitem" key={item.label}>
                <span className="privacy-stat-label">{item.label}</span>
                <strong className="privacy-stat-value">{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="privacy-grid">
            {c.sections.map((section) => (
              <article className="about-card privacy-card" key={section.id} id={`privacy-${section.id}`}>
                <div className="privacy-card-head">
                  <span className="privacy-icon-badge" aria-hidden="true">
                    <SectionIcon name={section.icon} />
                  </span>
                  <h2>{section.title}</h2>
                </div>

                {section.paragraphs?.map((p) => (
                  <p className="privacy-para" key={p}>
                    {p}
                  </p>
                ))}

                {section.list && (
                  <ul className="privacy-list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.providers && (
                  <div className="privacy-providers">
                    {section.providers.map((prov) => (
                      <div className="privacy-provider-item" key={prov.name}>
                        <h3>{prov.name}</h3>
                        <p>{prov.role}</p>
                      </div>
                    ))}
                  </div>
                )}

                {section.note && (
                  <div className="privacy-callout">
                    <ShieldCheck size={17} aria-hidden="true" />
                    <span>{section.note}</span>
                  </div>
                )}
              </article>
            ))}

            <article className="about-card privacy-card">
              <div className="links-row" style={{ marginTop: 0 }}>
                <a
                  className="link-card"
                  href={`${VERIFIED_LINKS.github}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ArrowUpRight size={16} />
                  {c.githubBtn}
                </a>
                <a
                  className="link-card"
                  href={VERIFIED_LINKS.apiDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={16} />
                  {c.apiDocsBtn}
                </a>
              </div>
              <p className="small-note">{c.issuesNote}</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
