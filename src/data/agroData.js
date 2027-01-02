import heroImg from "../assets/hero.jpg";
import tomatoImg from "../assets/crop-tomato.jpg";
import chilliImg from "../assets/crop-chilli.jpg";
import riceImg from "../assets/crop-rice.jpg";
import groundnutImg from "../assets/crop-groundnut.jpg";
import cottonImg from "../assets/crop-cotton.jpg";

export const API_URL = "https://agrovision-ai-m19w.onrender.com/predict";
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
export const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);
export const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

export const AVAILABLE_CROPS = new Set(["Tomato", "Chilli", "Rice"]);

export const MEDIA = { heroImg };

export const VERIFIED_LINKS = {
  website: "https://agrovision-ai-balu.vercel.app/",
  github: "https://github.com/javvajibalasubramanyam29-byte/agrovision-ai",
  apiDocs: "https://agrovision-ai-m19w.onrender.com/docs",
  apiHealth: "https://agrovision-ai-m19w.onrender.com/health",
};

export const DISEASE_LABELS = {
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
  "White spot": "White Spot",
  "Bacterial Leaf Blight": "Bacterial Leaf Blight",
  "Brown Spot": "Brown Spot",
  "Healthy Rice Leaf": "Healthy Rice Leaf",
  "Leaf Blast": "Leaf Blast",
  "Leaf scald": "Leaf Scald",
  "Narrow Brown Leaf Spot": "Narrow Brown Leaf Spot",
  "Rice Hispa": "Rice Hispa",
  "Sheath Blight": "Sheath Blight",
};

export function pretty(value) {
  const key = String(value || "").trim();
  if (!key) return "Unknown";
  if (DISEASE_LABELS[key]) return DISEASE_LABELS[key];
  return key
    .replace(/^Tomato_+/, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function isSupportedImageFile(next) {
  const mime = String(next?.type || "").toLowerCase();
  if (ALLOWED_MIME_TYPES.has(mime)) return true;
  if (!mime || mime === "application/octet-stream") {
    return ALLOWED_EXTENSIONS.test(String(next?.name || ""));
  }
  return false;
}

export const CROPS = [
  {
    id: "tomato",
    name: "Tomato",
    te: "టమాటా",
    category: { en: "Vegetable", te: "కూరగాయ" },
    available: true,
    image: tomatoImg,
    modelSummary: {
      en: "MobileNetV2 TFLite · 10 classes",
      te: "MobileNetV2 TFLite · 10 తరగతులు",
    },
    dataset: {
      en: "PlantVillage Tomato subset",
      te: "PlantVillage టమాటా డేటాసెట్",
    },
    classes: [
      "Tomato_Bacterial_spot",
      "Tomato_Early_blight",
      "Tomato_Late_blight",
      "Tomato_Leaf_Mold",
      "Tomato_Septoria_leaf_spot",
      "Tomato_Spider_mites_Two_spotted_spider_mite",
      "Tomato__Target_Spot",
      "Tomato__Tomato_YellowLeaf__Curl_Virus",
      "Tomato__Tomato_mosaic_virus",
      "Tomato_healthy",
    ],
  },
  {
    id: "chilli",
    name: "Chilli",
    te: "మిరప",
    category: { en: "Vegetable", te: "కూరగాయ" },
    available: true,
    image: chilliImg,
    modelSummary: {
      en: "MobileNetV2 INT8 TFLite · 6 classes",
      te: "MobileNetV2 INT8 TFLite · 6 తరగతులు",
    },
    dataset: {
      en: "Mendeley Chilli Leaf Disease (10.17632/w9mr3vf56s.1 · CC BY 4.0; dual-DOI: ymt8k9bjkn)",
      te: "Mendeley మిరప ఆకు వ్యాధి డేటాసెట్ (10.17632/w9mr3vf56s.1 · CC BY 4.0; ymt8k9bjkn)",
    },
    classes: [
      "Bacterial Spot",
      "Cercospora Leaf Spot",
      "Curl Virus",
      "Healthy Leaf",
      "Nutrition Deficiency",
      "White spot",
    ],
  },
  {
    id: "rice",
    name: "Rice",
    te: "వరి",
    category: { en: "Cereal", te: "ధాన్యం" },
    available: true,
    image: riceImg,
    modelSummary: {
      en: "MobileNetV3-Large INT8 TFLite · 8 classes",
      te: "MobileNetV3-Large INT8 TFLite · 8 తరగతులు",
    },
    dataset: {
      en: "Mendeley RiceyLeafDisease (10.17632/t46kkgh2yw.1 · t46kkgh2yw)",
      te: "Mendeley RiceyLeafDisease డేటాసెట్ (10.17632/t46kkgh2yw.1)",
    },
    classes: [
      "Bacterial Leaf Blight",
      "Brown Spot",
      "Healthy Rice Leaf",
      "Leaf Blast",
      "Leaf scald",
      "Narrow Brown Leaf Spot",
      "Rice Hispa",
      "Sheath Blight",
    ],
  },
  {
    id: "groundnut",
    name: "Groundnut",
    te: "వేరుశెనగ",
    category: { en: "Oilseed", te: "నూనె గింజలు" },
    available: false,
    image: groundnutImg,
    classes: [],
  },
  {
    id: "cotton",
    name: "Cotton",
    te: "పత్తి",
    category: { en: "Cash crop", te: "వాణిజ్య పంట" },
    available: false,
    image: cottonImg,
    classes: [],
  },
];

export const translations = {
  en: {
    brandSub: "Agricultural AI",
    nav: {
      home: "Home",
      detect: "Detect",
      crops: "Crops",
      guides: "Guides",
      about: "About",
      privacy: "Privacy Policy",
    },
    ctaStart: "Start Detection",
    ctaExplore: "Explore Crops",
    langToggle: "తెలుగు",
    hero: {
      eyebrow: "Agricultural AI Platform",
      title: "AI-Powered Crop Disease Detection",
      subtitle:
        "Screen tomato, chilli, and rice leaves in seconds from a clear mobile photo. Review top-3 model probabilities and honest confidence warnings in English or Telugu.",
      liveNote: "Tomato, Chilli & Rice models live · Groundnut & Cotton coming soon",
      heroAlt: "Fresh sunlit tomato and chilli leaves with morning dew in a farm field",
      panelTag: "Live Models",
      panelText: "Tomato (10) · Chilli (6) · Rice (8)",
    },
    status: {
      available: "Available",
      comingSoon: "Coming Soon",
      scanPrefix: "Scan",
      guidesLink: "Disease Guides",
      upcomingHint: "Model not yet trained",
      classesCount: (n) => `${n} classes`,
    },
    cropsSection: {
      eyebrow: "Supported Crops",
      title: "Built for practical leaf screening",
      subtitle:
        "Three validated TensorFlow Lite models are active today. Two additional crops are clearly marked Coming Soon until trained and verified.",
      viewAll: "View crop details",
    },
    howSection: {
      eyebrow: "How It Works",
      title: "Three simple steps from leaf photo to screening",
      subtitle:
        "Designed for quick Android camera uploads in everyday field conditions.",
      steps: [
        {
          num: "01",
          title: "Select your crop",
          text: "Choose Tomato, Chilli, or Rice to route your image to its dedicated TensorFlow Lite model.",
        },
        {
          num: "02",
          title: "Upload a single leaf photo",
          text: "Photograph one leaf in natural daylight. Supports JPG, PNG, and WEBP images up to 5 MB.",
        },
        {
          num: "03",
          title: "Review Top-3 probabilities",
          text: "See the predicted label, confidence bar, top-3 ranked matches, and honest low-confidence warnings.",
        },
      ],
    },
    featuresSection: {
      eyebrow: "Platform Highlights",
      title: "Focused, transparent agricultural AI",
      subtitle:
        "Every result comes directly from the connected backend model with clear boundaries on what AI can and cannot confirm.",
      items: [
        {
          title: "Dedicated crop models",
          text: "Separate TensorFlow Lite models handle Tomato, Chilli, and Rice so predictions never cross between crops.",
        },
        {
          title: "Top-3 ranked results",
          text: "View the top three class probabilities side by side rather than relying on a single blind label.",
        },
        {
          title: "Honest confidence checks",
          text: "Automatic warnings highlight low confidence (below 50%) and close top matches (under 15% gap).",
        },
        {
          title: "English & Telugu ready",
          text: "Switch the full interface between English and Telugu with one tap for comfortable mobile reading.",
        },
      ],
    },
    responsibleBand: {
      eyebrow: "Responsible AI",
      title: "Screening support, never a substitute for an agronomist",
      text: "AgroVision AI highlights visual patterns learned from labeled leaf datasets. Always confirm crop disease diagnoses and treatment decisions with a qualified agricultural expert.",
      cta: "Read About & Limitations",
    },
    detect: {
      eyebrow: "AI Leaf Detection",
      title: "Upload a leaf photo for screening",
      subtitle:
        "Choose a supported crop, upload one clear leaf image, and review the model's top-3 probabilities.",
      step1: "1. Select crop",
      step2: "2. Upload leaf image",
      dropTitle: "Tap to choose or drag a photo here",
      dropHint: "Clear photo of one leaf · JPG, PNG, or WEBP · Max 5 MB",
      chooseBtn: "Choose Image",
      replaceBtn: "Change photo",
      removeAria: "Remove selected image",
      analyzeBtn: "Analyze Leaf",
      analyzingBtn: "Analyzing...",
      analyzingText: "Running model inference and verifying image format...",
      modelBanner:
        "Connected to live Render API. Tomato (10 classes), Chilli (6 classes), and Rice (8 classes) are active; Groundnut and Cotton remain Coming Soon.",
      resultEyebrow: "Screening Result",
      resultEmptyTitle: "Ready for your leaf photo",
      resultEmptyText:
        "Results will show the predicted class, confidence percentage, top-3 ranked matches, and any backend notice.",
      tipsTitle: "Tips for clearer results",
      tips: [
        "Frame one leaf filling most of the photo.",
        "Use natural daylight and avoid harsh shadows.",
        "Hold the camera steady for sharp focus.",
      ],
      predictedLabel: "Predicted class",
      confidenceLabel: "Confidence",
      top3Title: "Top 3 predictions",
      backendNoteLabel: "Model notice",
      scanAnother: "Analyze another photo",
      lowWarn:
        "Low confidence (below 50%). Retake a clear, well-lit photo of one leaf and verify with an agricultural expert.",
      closeWarn:
        "Top predictions are close. Retake a clear photo in natural light and verify with an agricultural expert.",
      errors: {
        noFile: "Please select a leaf image first.",
        tooLarge: "Image is too large. Choose a JPG, PNG, or WEBP photo under 5 MB.",
        badFormat:
          "Unsupported or unsuitable image. Please upload a clear JPG, PNG, or WEBP photo of a single leaf.",
        comingSoon: (cropName) =>
          `${cropName} AI model is coming soon. Currently available: Tomato, Chilli, and Rice.`,
        failed:
          "Analysis failed. Check your connection and try again with a clear JPG, PNG, or WEBP photo.",
      },
      historyTitle: "Recent scans (this session)",
      historySubtitle: "Only real scans analyzed in your current browser session appear here.",
      historyCols: {
        crop: "Crop",
        image: "Image",
        prediction: "Prediction",
        confidence: "Confidence",
        time: "Time",
      },
      disclaimer: "AI prediction only. Confirm with an agricultural expert.",
    },
    cropsPage: {
      eyebrow: "Crop Directory",
      title: "Supported and upcoming crops",
      subtitle:
        "Exact class coverage for every crop currently active in AgroVision AI. Upcoming crops will only be enabled after training and validation.",
      supportedClasses: "Supported model classes",
      datasetLabel: "Dataset",
      modelLabel: "Model",
      upcomingDesc:
        "Not yet trained or validated. This crop remains unavailable so the platform never returns predictions from another crop's model.",
    },
    about: {
      eyebrow: "About AgroVision AI",
      title: "Transparent, mobile-friendly crop disease screening",
      purposeTitle: "Platform purpose",
      purposeText:
        "AgroVision AI helps farmers and growers quickly screen visible leaf symptoms using lightweight computer-vision models accessible directly from a mobile browser in English and Telugu.",
      howTitle: "How detection works",
      pipeline: [
        {
          title: "1. Image validation & orientation",
          text: "The backend verifies real JPG, PNG, or WEBP file contents (up to 5 MB) and corrects mobile camera EXIF rotation.",
        },
        {
          title: "2. Standard resizing",
          text: "Images are converted to RGB and bilinear-resized to 224×224 while preserving raw 0–255 pixel values expected by all three models.",
        },
        {
          title: "3. Crop-specific TFLite inference",
          text: "Each crop runs its own isolated TensorFlow Lite model so Tomato, Chilli, and Rice predictions never mix.",
        },
        {
          title: "4. Confidence & top-3 output",
          text: "The API returns softmax probabilities, the top-3 classes, and honest warnings whenever confidence is low or close.",
        },
      ],
      modelsTitle: "Current models & datasets",
      modelsNote:
        "Model training details and class mappings reflect the exact deployed artifacts.",
      limitsTitle: "Responsible AI & limitations",
      limits: [
        "Predictions are AI screening outputs only, not confirmed diagnoses or treatment prescriptions.",
        "Real-world lighting, shadows, motion blur, or multi-leaf background clutter can reduce accuracy.",
        "Known Tomato model limitation: Early Blight can sometimes be confused with Septoria Leaf Spot.",
        "Known Chilli model limitation: busy multi-leaf canopy shots and powdery white patches on yellowing leaves can be misclassified.",
        "Known Rice model limitation: achieved 88.14% accuracy (208/236) on the untouched test set; Bacterial Leaf Blight has lower recall (65.4%) and can occasionally be confused with Narrow Brown Leaf Spot, Leaf Blast, or Leaf Scald. Narrow Brown Leaf Spot is the smallest class (117 original images).",
        "Groundnut and Cotton are marked Coming Soon and will never fall back to another crop's model.",
      ],
      contactTitle: "Project links & resources",
      contactText:
        "Explore the verified source repository, live website, and API documentation below.",
      devResourcesTitle: "Developer Resources",
      links: {
        website: "Live website",
        github: "GitHub repository",
        apiDocs: "Backend API documentation",
        apiHealth: "API /health",
      },
      noFakeContact:
        "Only verified project links are listed here. No external support hotline or commercial certification is claimed.",
    },
    footer: {
      desc: "Lightweight crop leaf disease screening in English and Telugu, built with TensorFlow Lite, FastAPI, and React.",
      navTitle: "Navigation",
      disclaimer: "AI screening tool only. Confirm diagnoses with a qualified agricultural expert.",
      rights: "AgroVision AI · Open agricultural AI project",
    },
  },
  te: {
    brandSub: "వ్యవసాయ AI",
    nav: {
      home: "హోమ్",
      detect: "గుర్తింపు",
      crops: "పంటలు",
      guides: "మార్గదర్శకాలు",
      about: "గురించి",
      privacy: "గోప్యతా విధానం",
    },
    ctaStart: "పరీక్ష ప్రారంభించండి",
    ctaExplore: "పంటలను చూడండి",
    langToggle: "English",
    hero: {
      eyebrow: "వ్యవసాయ AI ప్లాట్‌ఫామ్",
      title: "AI-ఆధారిత పంట వ్యాధి గుర్తింపు",
      subtitle:
        "స్పష్టమైన మొబైల్ ఫోటోతో టమాటా, మిరప మరియు వరి ఆకులను క్షణాల్లో పరీక్షించండి. మొదటి 3 అంచనాలు మరియు నమ్మక స్థాయి హెచ్చరికలను తెలుగు లేదా ఇంగ్లీష్‌లో చూడండి.",
      liveNote: "టమాటా, మిరప & వరి మోడళ్లు అందుబాటులో ఉన్నాయి · వేరుశెనగ & పత్తి త్వరలో వస్తాయి",
      heroAlt: "సూర్యకాంతిలో తాజా టమాటా మరియు మిరప ఆకులు",
      panelTag: "లైవ్ మోడళ్లు",
      panelText: "టమాటా (10) · మిరప (6) · వరి (8)",
    },
    status: {
      available: "అందుబాటులో ఉంది",
      comingSoon: "త్వరలో వస్తుంది",
      scanPrefix: "పరీక్షించు",
      guidesLink: "వ్యాధి మార్గదర్శకాలు",
      upcomingHint: "మోడల్ ఇంకా సిద్ధం కాలేదు",
      classesCount: (n) => `${n} తరగతులు`,
    },
    cropsSection: {
      eyebrow: "మద్దతు ఉన్న పంటలు",
      title: "సులభమైన ఆకు వ్యాధి పరీక్ష కోసం",
      subtitle:
        "ప్రస్తుతం మూడు ధృవీకరించబడిన TensorFlow Lite మోడళ్లు పనిచేస్తున్నాయి. మిగిలిన రెండు పంటలు త్వరలో వస్తాయి.",
      viewAll: "పంటల పూర్తి వివరాలు",
    },
    howSection: {
      eyebrow: "ఇది ఎలా పనిచేస్తుంది",
      title: "మూడు సులభమైన దశల్లో ఆకు పరీక్ష",
      subtitle: "Android మొబైల్ నుండి త్వరగా ఫోటో అప్‌లోడ్ చేసేందుకు రూపొందించబడింది.",
      steps: [
        {
          num: "01",
          title: "పంటను ఎంచుకోండి",
          text: "టమాటా, మిరప లేదా వరిని ఎంచుకుని దాని ప్రత్యేక TensorFlow Lite మోడల్‌ను ఉపయోగించండి.",
        },
        {
          num: "02",
          title: "ఒక ఆకు ఫోటో అప్‌లోడ్ చేయండి",
          text: "సహజ కాంతిలో ఒక ఆకును స్పష్టంగా ఫోటో తీయండి. JPG, PNG లేదా WEBP, గరిష్ఠం 5 MB.",
        },
        {
          num: "03",
          title: "మొదటి 3 అంచనాలు చూడండి",
          text: "అంచనా వేసిన పేరు, నమ్మక శాతం, మొదటి 3 ఫలితాలు మరియు హెచ్చరికలను పరిశీలించండి.",
        },
      ],
    },
    featuresSection: {
      eyebrow: "ప్లాట్‌ఫామ్ ప్రత్యేకతలు",
      title: "పారదర్శక మరియు నమ్మదగిన వ్యవసాయ AI",
      subtitle: "ప్రతి ఫలితం నేరుగా అనుసంధానించిన బ్యాకెండ్ మోడల్ నుండే వస్తుంది.",
      items: [
        {
          title: "ప్రత్యేక పంట మోడళ్లు",
          text: "టమాటా, మిరప మరియు వరి కోసం వేర్వేరు TensorFlow Lite మోడళ్లు ఉన్నాయి.",
        },
        {
          title: "మొదటి 3 అంచనాలు",
          text: "ఒక్క ఫలితంపైనే కాకుండా మొదటి మూడు సంభావ్యతలను స్పష్టంగా చూడండి.",
        },
        {
          title: "నిజాయితీ నమ్మక హెచ్చరికలు",
          text: "నమ్మక స్థాయి 50% కంటే తక్కువైనా లేదా మొదటి అంచనాలు దగ్గరగా ఉన్నా హెచ్చరిక కనిపిస్తుంది.",
        },
        {
          title: "తెలుగు & ఇంగ్లీష్ మద్దతు",
          text: "మొత్తం వెబ్‌సైట్‌ను ఒక్క ట్యాప్‌తో తెలుగు లేదా ఇంగ్లీష్‌లోకి మార్చుకోండి.",
        },
      ],
    },
    responsibleBand: {
      eyebrow: "బాధ్యతాయుత AI",
      title: "ప్రాథమిక పరీక్ష మాత్రమే — వ్యవసాయ నిపుణుడికి ప్రత్యామ్నాయం కాదు",
      text: "AgroVision AI ఆకు చిత్రాలలోని నమూనాలను మాత్రమే గుర్తిస్తుంది. వ్యాధి నిర్ధారణ మరియు చికిత్స నిర్ణయాల కోసం ఎప్పుడూ అర్హత గల వ్యవసాయ నిపుణుడిని సంప్రదించండి.",
      cta: "వివరాలు & పరిమితులు చదవండి",
    },
    detect: {
      eyebrow: "AI ఆకు గుర్తింపు",
      title: "పరీక్ష కోసం ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
      subtitle: "పంటను ఎంచుకుని, ఒక స్పష్టమైన ఆకు ఫోటోను అప్‌లోడ్ చేసి మొదటి 3 అంచనాలు చూడండి.",
      step1: "1. పంటను ఎంచుకోండి",
      step2: "2. ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
      dropTitle: "చిత్రాన్ని ఎంచుకోవడానికి ట్యాప్ చేయండి లేదా ఇక్కడ వేయండి",
      dropHint: "ఒక ఆకు స్పష్టమైన ఫోటో · JPG, PNG లేదా WEBP · గరిష్ఠం 5 MB",
      chooseBtn: "చిత్రాన్ని ఎంచుకోండి",
      replaceBtn: "ఫోటో మార్చండి",
      removeAria: "ఎంచుకున్న చిత్రాన్ని తొలగించండి",
      analyzeBtn: "ఆకును విశ్లేషించు",
      analyzingBtn: "విశ్లేషిస్తోంది...",
      analyzingText: "చిత్రాన్ని ధృవీకరించి AI మోడల్‌తో విశ్లేషిస్తోంది...",
      modelBanner:
        "లైవ్ Render APIకి అనుసంధానించబడింది. టమాటా (10 తరగతులు), మిరప (6 తరగతులు) మరియు వరి (8 తరగతులు) అందుబాటులో ఉన్నాయి; వేరుశెనగ మరియు పత్తి త్వరలో వస్తాయి.",
      resultEyebrow: "పరీక్ష ఫలితం",
      resultEmptyTitle: "మీ ఆకు ఫోటో కోసం సిద్ధంగా ఉంది",
      resultEmptyText:
        "అంచనా వేసిన వ్యాధి, నమ్మక శాతం, మొదటి 3 అంచనాలు మరియు మోడల్ సూచన ఇక్కడ కనిపిస్తాయి.",
      tipsTitle: "మంచి ఫలితాల కోసం సూచనలు",
      tips: [
        "ఒక ఆకు ఫోటోలో ఎక్కువ భాగం కనిపించేలా తీయండి.",
        "సహజ పగటి కాంతిని వాడండి, నీడలను తగ్గించండి.",
        "ఫోటో మసకబారకుండా కెమెరాను స్థిరంగా పట్టుకోండి.",
      ],
      predictedLabel: "అంచనా వేసిన తరగతి",
      confidenceLabel: "నమ్మక స్థాయి",
      top3Title: "మొదటి 3 అంచనాలు",
      backendNoteLabel: "మోడల్ సూచన",
      scanAnother: "మరో ఫోటోను విశ్లేషించు",
      lowWarn:
        "నమ్మక స్థాయి 50% కంటే తక్కువ. సహజ కాంతిలో ఒక ఆకు స్పష్టమైన ఫోటో తీసి వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.",
      closeWarn:
        "మొదటి అంచనాలు దగ్గరగా ఉన్నాయి. మరో స్పష్టమైన ఫోటో తీసి వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.",
      errors: {
        noFile: "దయచేసి ముందుగా ఆకు చిత్రాన్ని ఎంచుకోండి.",
        tooLarge: "చిత్రం చాలా పెద్దది. 5 MB కంటే తక్కువ JPG, PNG లేదా WEBP ఫోటోను ఎంచుకోండి.",
        badFormat:
          "మద్దతు లేని చిత్రం. దయచేసి ఒక ఆకు యొక్క స్పష్టమైన JPG, PNG లేదా WEBP ఫోటోను అప్‌లోడ్ చేయండి.",
        comingSoon: (cropName) =>
          `${cropName} AI మోడల్ త్వరలో వస్తుంది. ప్రస్తుతం అందుబాటులో ఉన్నవి: టమాటా, మిరప మరియు వరి.`,
        failed:
          "విశ్లేషణ విఫలమైంది. ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేసి స్పష్టమైన JPG, PNG లేదా WEBP ఫోటోతో మళ్లీ ప్రయత్నించండి.",
      },
      historyTitle: "ఇటీవలి స్కాన్లు (ఈ సెషన్)",
      historySubtitle: "ఈ బ్రౌజర్ సెషన్‌లో చేసిన నిజమైన స్కాన్లు మాత్రమే ఇక్కడ కనిపిస్తాయి.",
      historyCols: {
        crop: "పంట",
        image: "చిత్రం",
        prediction: "అంచనా",
        confidence: "నమ్మక స్థాయి",
        time: "సమయం",
      },
      disclaimer: "AI అంచనా మాత్రమే. వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.",
    },
    cropsPage: {
      eyebrow: "పంటల వివరాలు",
      title: "అందుబాటులో ఉన్న మరియు రాబోయే పంటలు",
      subtitle:
        "AgroVision AIలో ప్రస్తుతం అందుబాటులో ఉన్న ప్రతి పంటకు సంబంధించిన ఖచ్చితమైన తరగతుల వివరాలు.",
      supportedClasses: "మద్దతు ఉన్న మోడల్ తరగతులు",
      datasetLabel: "డేటాసెట్",
      modelLabel: "మోడల్",
      upcomingDesc:
        "ఇంకా శిక్షణ మరియు ధృవీకరణ పూర్తి కాలేదు. వేరే పంట మోడల్ ఫలితాలను ఎప్పుడూ చూపదు.",
    },
    about: {
      eyebrow: "AgroVision AI గురించి",
      title: "పారదర్శక మరియు మొబైల్-స్నేహపూర్వక పంట వ్యాధి పరీక్ష",
      purposeTitle: "ప్లాట్‌ఫామ్ ఉద్దేశ్యం",
      purposeText:
        "మొబైల్ బ్రౌజర్ నుండే తెలుగు మరియు ఇంగ్లీష్‌లో తేలికపాటి AI మోడళ్ల ద్వారా ఆకు వ్యాధి లక్షణాలను ప్రాథమికంగా పరిశీలించడానికి AgroVision AI రైతులకు సహాయపడుతుంది.",
      howTitle: "గుర్తింపు ఎలా జరుగుతుంది",
      pipeline: [
        {
          title: "1. చిత్ర ధృవీకరణ & దిశ సరిదిద్దడం",
          text: "JPG, PNG లేదా WEBP ఫైల్‌ను (గరిష్ఠం 5 MB) ధృవీకరించి మొబైల్ EXIF రొటేషన్‌ను సరిదిద్దుతుంది.",
        },
        {
          title: "2. ప్రామాణిక రీసైజింగ్",
          text: "చిత్రాన్ని RGBగా మార్చి 0–255 విలువలను మార్చకుండా bilinear పద్ధతిలో 224×224కి రీసైజ్ చేస్తుంది.",
        },
        {
          title: "3. పంట-ప్రత్యేక TFLite అంచనా",
          text: "టమాటా, మిరప మరియు వరికి వేర్వేరు TensorFlow Lite మోడళ్లు పనిచేస్తాయి.",
        },
        {
          title: "4. నమ్మక స్థాయి & మొదటి 3 ఫలితాలు",
          text: "మొదటి 3 సంభావ్యతలు మరియు తక్కువ నమ్మకం ఉన్నప్పుడు నిజాయితీ హెచ్చరికలను అందిస్తుంది.",
        },
      ],
      modelsTitle: "ప్రస్తుత మోడళ్లు & డేటాసెట్లు",
      modelsNote: "ఈ వివరాలు ప్రస్తుతం డిప్లాయ్ చేయబడిన మోడల్ ఫైళ్లకు సరిగ్గా సరిపోతాయి.",
      limitsTitle: "బాధ్యతాయుత AI & పరిమితులు",
      limits: [
        "ఇవి AI ప్రాథమిక అంచనాలు మాత్రమే — ఖచ్చితమైన వైద్య నిర్ధారణ లేదా చికిత్స సలహా కాదు.",
        "వెలుతురు తక్కువగా ఉన్నా, నీడలు ఉన్నా, ఫోటో మసకగా ఉన్నా లేదా ఎక్కువ ఆకులు ఉన్నా ఖచ్చితత్వం తగ్గవచ్చు.",
        "తెలిసిన టమాటా మోడల్ పరిమితి: Early Blight కొన్నిసార్లు Septoria Leaf Spotగా కనిపించవచ్చు.",
        "తెలిసిన మిరప మోడల్ పరిమితి: ఎక్కువ ఆకుల గుంపులు లేదా పసుపు ఆకులపై తెల్ల మచ్చలు తప్పుగా అంచనా వేయబడవచ్చు.",
        "తెలిసిన వరి మోడల్ పరిమితి: పరీక్ష సెట్‌లో 88.14% (208/236) ఖచ్చితత్వం వచ్చింది; Bacterial Leaf Blight (65.4% recall) కొన్నిసార్లు Narrow Brown Leaf Spot, Leaf Blast లేదా Leaf Scaldగా కనిపించవచ్చు.",
        "వేరుశెనగ మరియు పత్తి ఇంకా 'త్వరలో వస్తుంది' స్థితిలోనే ఉన్నాయి.",
      ],
      contactTitle: "ప్రాజెక్ట్ లింకులు & వనరులు",
      contactText: "ధృవీకరించబడిన లైవ్ వెబ్‌సైట్, GitHub కోడ్ మరియు API డాక్యుమెంటేషన్‌ను క్రింద చూడండి.",
      devResourcesTitle: "డెవలపర్ వనరులు",
      links: {
        website: "లైవ్ వెబ్‌సైట్",
        github: "GitHub రిపాజిటరీ",
        apiDocs: "బ్యాకెండ్ API డాక్యుమెంటేషన్",
        apiHealth: "API /health",
      },
      noFakeContact:
        "ధృవీకరించబడిన ప్రాజెక్ట్ లింకులు మాత్రమే ఇక్కడ ఉన్నాయి. ఎలాంటి కల్పిత ఫోన్ నంబర్లు లేదా సర్టిఫికేషన్లు చేర్చబడలేదు.",
    },
    footer: {
      desc: "TensorFlow Lite, FastAPI మరియు Reactతో నిర్మించిన తెలుగు & ఇంగ్లీష్ పంట ఆకు వ్యాధి పరీక్షా ప్లాట్‌ఫామ్.",
      navTitle: "నావిగేషన్",
      disclaimer: "AI ప్రాథమిక పరీక్ష మాత్రమే. అర్హత గల వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి.",
      rights: "AgroVision AI · వ్యవసాయ AI ప్రాజెక్ట్",
    },
  },
};
