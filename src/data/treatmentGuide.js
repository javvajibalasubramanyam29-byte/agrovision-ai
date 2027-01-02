// Expert-verified bilingual (English & Telugu) Disease Problems, Solutions & Treatment Guide.
// Strictly separate from AI prediction logic.
// Sources verified against official Indian agricultural references:
// - CIB&RC / DPPQS Major Uses of Pesticides (ppqs.gov.in, updated up to 30.09.2026) & primary package labels
// - DPPQS Bio-Fungicides MUP & SOP for Safe and Judicious Use of Tricyclazole
// - MoA&FW prohibition notification on Streptomycin + Tetracycline (banned in agriculture from 1 Jan 2024)
// - ICAR (CRRI/IIRR/IIHR), NIPHM AESA-based IPM packages, and TNAU Agritech Portal
// Note: No doses or product claims are fabricated. Where an official crop+disease label dose
// is not verified or chemical treatment is not applicable, the exact KVK fallback notice is shown.

export const KVK_FALLBACK = {
  en: "Please consult your local agricultural officer or KVK for suitable treatment.",
  te: "తగిన చికిత్స కోసం దయచేసి మీ స్థానిక వ్యవసాయ అధికారి లేదా KVK (కృషి విజ్ఞాన కేంద్రం)ను సంప్రదించండి.",
};

export const GUIDE_UI = {
  en: {
    eyebrow: "Disease Problems, Solutions & Treatment Guide",
    disclaimerTitle: "AI Screening Notice — Not a Guaranteed Diagnosis",
    disclaimerText:
      "AI predictions are screening aids only and can misclassify look-alike diseases, early stages, or unclear photos. Confirm symptoms in the field and verify the exact product label before spraying.",
    confidenceLabel: "AI Confidence",
    lowConfReminder:
      "Confidence is below 50%. Do not spray based on this result alone—retake a clear leaf photo or consult an expert first.",
    closeMatchReminder:
      "Top predictions are close. Compare symptoms of the top ranked diseases carefully before taking action.",
    categories: {
      fungal: "Fungal Disease",
      bacterial: "Bacterial Disease",
      viral: "Viral Disease",
      pest: "Insect / Mite Pest",
      nutrient: "Nutrient / Physiological",
      healthy: "Healthy Leaf",
    },
    sections: {
      symptoms: "Symptoms of the Disease",
      causes: "Possible Causes & Conditions",
      immediate: "Immediate Management Solutions",
      prevention: "Prevention Methods",
      medicines: "Expert-Verified Medicine & Pesticide Recommendations",
      whenExpert: "When to Contact an Agricultural Expert",
    },
    medLabels: {
      purpose: "Purpose",
      approvedFor: "Approved Crop & Disease",
      guidance: "Official Application Guidance",
      phi: "Pre-Harvest Waiting Period (PHI)",
      precautions: "Safety Precautions",
      source: "Verified Source",
    },
    helplineNote:
      "India Toll-Free Kisan Call Centre: 1800-180-1551 · Local Krishi Vigyan Kendra (KVK) / Agriculture Officer",
    noGuideTitle: "Guide unavailable for this class",
  },
  te: {
    eyebrow: "వ్యాధి సమస్యలు, పరిష్కారాలు & చికిత్సా మార్గదర్శి",
    disclaimerTitle: "AI పరీక్ష గమనిక — ఇది ఖచ్చితమైన నిర్ధారణ కాదు",
    disclaimerText:
      "AI అంచనాలు ప్రాథమిక పరీక్ష కోసం మాత్రమే. ఒకేలా కనిపించే వ్యాధులు, ప్రారంభ దశలు లేదా అస్పష్టమైన ఫోటోలలో తప్పు అంచనాలు రావచ్చు. మందు పిచికారీ చేసే ముందు పొలంలో లక్షణాలను మరియు ప్యాకెట్ లేబుల్‌ను తప్పకుండా నిర్ధారించుకోండి.",
    confidenceLabel: "AI నమ్మక స్థాయి",
    lowConfReminder:
      "నమ్మక స్థాయి 50% కంటే తక్కువగా ఉంది. ఈ ఫలితం ఆధారంగా మాత్రమే మందులు పిచికారీ చేయవద్దు—స్పష్టమైన ఆకు ఫోటో తీసి లేదా నిపుణులను సంప్రదించండి.",
    closeMatchReminder:
      "మొదటి అంచనాలు దగ్గరగా ఉన్నాయి. చర్య తీసుకునే ముందు మొదటి రెండు వ్యాధుల లక్షణాలను జాగ్రత్తగా పోల్చి చూడండి.",
    categories: {
      fungal: "శిలీంధ్ర (ఫంగల్) వ్యాధి",
      bacterial: "బాక్టీరియా వ్యాధి",
      viral: "వైరస్ వ్యాధి",
      pest: "పురుగు / నల్లి దాడి",
      nutrient: "పోషక లోపం / శారీరక సమస్య",
      healthy: "ఆరోగ్యకరమైన ఆకు",
    },
    sections: {
      symptoms: "వ్యాధి లక్షణాలు",
      causes: "సంభావ్య కారణాలు & పరిస్థితులు",
      immediate: "తక్షణ నిర్వహణ పరిష్కారాలు",
      prevention: "నివారణ పద్ధతులు",
      medicines: "నిపుణుల ధృవీకరించిన మందుల సిఫార్సులు",
      whenExpert: "వ్యవసాయ నిపుణులను ఎప్పుడు సంప్రదించాలి",
    },
    medLabels: {
      purpose: "ఉపయోగం",
      approvedFor: "ఆమోదించబడిన పంట & వ్యాధి",
      guidance: "అధికారిక పిచికారీ మార్గదర్శకం",
      phi: "పంట కోతకు ముందు వేచి ఉండే సమయం (PHI)",
      precautions: "భద్రతా జాగ్రత్తలు",
      source: "ధృవీకరించిన మూలం",
    },
    helplineNote:
      "భారత ప్రభుత్వ టోల్-ఫ్రీ కిసాన్ కాల్ సెంటర్: 1800-180-1551 · స్థానిక కృషి విజ్ఞాన కేంద్రం (KVK) / వ్యవసాయ అధికారి",
    noGuideTitle: "ఈ తరగతికి మార్గదర్శి అందుబాటులో లేదు",
  },
};

const SAFETY_COPPER = {
  en: "Wear gloves, mask, and protective clothing. Prepare a smooth pre-slurry paste before filling the tank. Avoid spraying on tender copper-sensitive flowers or during hot midday sun. Do not contaminate ponds/streams or reuse empty containers.",
  te: "చేతి తొడుగులు, మాస్క్ మరియు రక్షణ దుస్తులు ధరించండి. ట్యాంక్ నింపే ముందు పొడిని తక్కువ నీటిలో మెత్తని పేస్ట్‌లా కలపండి. మధ్యాహ్నం ఎండలో లేదా సున్నితమైన పూలపై పిచికారీ చేయవద్దు. చెరువులు/కాలువల్లో కలపవద్దు; ఖాళీ డబ్బాలను మళ్లీ వాడవద్దు.",
};

const SAFETY_FUNGICIDE = {
  en: "Wear protective clothing, gloves, and mask. Do not eat, drink, or smoke while spraying. Rotate fungicide groups to avoid resistance. Follow the printed pack label and respect the pre-harvest waiting period (PHI). Keep away from children, food, and water bodies.",
  te: "రక్షణ దుస్తులు, చేతి తొడుగులు మరియు మాస్క్ ధరించండి. పిచికారీ సమయంలో తినడం, త్రాగడం లేదా పొగత్రాగడం చేయవద్దు. నిరోధకత రాకుండా వివిధ రకాల మందులను మార్చి వాడండి. ప్యాకెట్ లేబుల్ మరియు PHI నియమాలను పాటించండి. పిల్లలు, ఆహారం మరియు నీటి వనరులకు దూరంగా ఉంచండి.",
};

const SAFETY_PEST = {
  en: "Spray in cool morning or late evening hours to protect honeybees and beneficial insects. Cover the underside of leaves thoroughly. Wear PPE, avoid inhalation, and strictly follow the pack label and PHI before harvest.",
  te: "తేనెటీగలు మరియు మిత్రపురుగుల రక్షణ కోసం ఉదయం లేదా సాయంత్రం చల్లని వేళల్లో పిచికారీ చేయండి. ఆకుల అడుగు భాగాన్ని బాగా తడపండి. రక్షణ పరికరాలు ధరించి, ప్యాకెట్ లేబుల్ మరియు PHI సమయాన్ని తప్పకుండా పాటించండి.",
};

const BANNED_ANTIBIOTIC_NOTE = {
  en: "Important regulatory notice: Streptomycin + Tetracycline (e.g., Streptocycline) is banned for agricultural use in India from 1 January 2024. Do NOT use antibiotics on crops.",
  te: "ముఖ్యమైన నిబంధన గమనిక: స్ట్రెప్టోమైసిన్ + టెట్రాసైక్లిన్ (ఉదా: స్ట్రెప్టోసైక్లిన్) భారతదేశంలో జనవరి 1, 2024 నుండి వ్యవసాయంలో పూర్తిగా నిషేధించబడింది. పంటలపై యాంటీబయాటిక్స్ వాడవద్దు.",
};

export const DISEASE_GUIDE = {
  // ==================== TOMATO (10 CLASSES) ====================
  Tomato_Bacterial_spot: {
    crop: "Tomato",
    category: "bacterial",
    title: { en: "Tomato Bacterial Spot", te: "టమాటా బాక్టీరియా మచ్చల వ్యాధి" },
    symptoms: {
      en: [
        "Small, brown, water-soaked circular spots with yellow halos on leaves.",
        "Older leaflets drop prematurely, exposing fruits to sunscald.",
        "Raised, light-brown, slightly sunken rough scabby spots on green fruits.",
      ],
      te: [
        "ఆకులపై పసుపు వలయంతో కూడిన చిన్న గోధుమ రంగు నీటిలో నానినట్లుండే గుండ్రని మచ్చలు.",
        "ముదురు ఆకులు ముందుగానే రాలిపోయి, కాయలు ఎండకు దెబ్బతింటాయి.",
        "పచ్చి కాయలపై ఉబ్బిన, కొద్దిగా గుంట పడిన గరుకైన గోధుమ మచ్చలు కనిపిస్తాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by Xanthomonas bacteria spread via rain splash, overhead irrigation, and contaminated tools.",
        "Warm, moist weather and heavy rainstorms rapidly worsen field outbreaks.",
        "Survives on seed surfaces, crop debris, and volunteer tomato plants.",
      ],
      te: [
        "వాన చినుకులు, పైనుంచి నీటిపారుదల మరియు కలుషితమైన పనిముట్ల ద్వారా వ్యాపించే Xanthomonas బాక్టీరియా.",
        "వెచ్చని, తేమతో కూడిన వాతావరణం మరియు భారీ వర్షాలు వ్యాధిని వేగంగా పెంచుతాయి.",
        "విత్తనాల ఉపరితలంపై, పంట అవశేషాలు మరియు పొలంలో పెరిగే స్వయంబు టమాటా మొక్కలపై నిల్వ ఉంటుంది.",
      ],
    },
    immediate: {
      en: [
        "Avoid walking through or pruning wet plants to stop bacteria from spreading.",
        "Remove and safely destroy severely infected leaves and debris away from the field.",
        "Switch from overhead sprinkling to drip or furrow irrigation if possible.",
      ],
      te: [
        "ఆకులు తడిగా ఉన్నప్పుడు పొలంలో తిరగడం లేదా కత్తిరింపులు చేయడం మానుకోండి.",
        "తీవ్రంగా ప్రభావితమైన ఆకులు మరియు అవశేషాలను తీసివేసి పొలానికి దూరంగా నాశనం చేయండి.",
        "సాధ్యమైతే స్పింక్లర్ నీటిపారుదల మాని డ్రిప్ లేదా కాలువ నీటిపారుదల వాడండి.",
      ],
    },
    prevention: {
      en: [
        "Always use certified, disease-free seeds and healthy nursery seedlings.",
        "Rotate tomato with non-solanaceous crops (e.g., maize, pulses, cowpea) for 2–3 seasons.",
        "Sanitize pruning tools and maintain wide plant spacing for faster leaf drying.",
      ],
      te: [
        "ఎల్లప్పుడూ ధృవీకరించబడిన, వ్యాధి రహిత విత్తనాలు మరియు ఆరోగ్యకరమైన నారు వాడండి.",
        "టమాటాను 2–3 సీజన్ల పాటు నాన్-సోలనేషియస్ పంటలతో (మొక్కజొన్న, పప్పుధాన్యాలు) మార్పిడి చేయండి.",
        "కత్తిరింపు పనిముట్లను శుభ్రపరచండి మరియు ఆకులు త్వరగా ఆరడానికి సరైన దూరం పాటించండి.",
      ],
    },
    regulatoryNote: BANNED_ANTIBIOTIC_NOTE,
    medicines: [
      {
        name: "Copper Oxychloride 50% WP",
        purpose: {
          en: "Surface protectant copper fungicide/bactericide (reduces spread; does not cure existing spots).",
          te: "ఉపరితల రక్షణ రాగి ఆధారిత మందు (వ్యాప్తిని తగ్గిస్తుంది; పాత మచ్చలను నయం చేయదు).",
        },
        approvedFor: {
          en: "Tomato: Early blight, Late blight & Leaf spot (PPQS primary label — confirm bacterial spot use locally).",
          te: "టమాటా: ఎర్లీ బ్లైట్, లేట్ బ్లైట్ & ఆకు మచ్చ (PPQS లేబుల్ — బాక్టీరియా మచ్చకు స్థానికంగా నిర్ధారించుకోండి).",
        },
        guidance: {
          en: "2.5 kg/ha (~1 kg/acre) in 750–1,000 L water/ha (~2.5–3.3 g/L) sprayed preventively before wet weather.",
          te: "వర్షాకాల వాతావరణానికి ముందు హెక్టారుకు 2.5 కిలోలు (~ఎకరాకు 1 కిలో) 750–1,000 లీటర్ల నీటిలో (~2.5–3.3 గ్రా/లీ) కలిపి పిచికారీ చేయాలి.",
        },
        phi: { en: "Not printed on summary list — follow product pack label.", te: "సారాంశ జాబితాలో లేదు — ప్యాకెట్ లేబుల్‌ను పాటించండి." },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (30.09.2026) & Primary Label",
      },
    ],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Spots rapidly spread to green fruits or across more than 10–15% of plants.",
        "Uncertain whether spots are Bacterial Spot, Early Blight, or Septoria Leaf Spot.",
        "Before choosing any bactericide replacement for banned antibiotics.",
      ],
      te: [
        "మచ్చలు పచ్చి కాయలపైకి లేదా పొలంలో 10–15% కంటే ఎక్కువ మొక్కలకు వేగంగా వ్యాపిస్తే.",
        "అవి బాక్టీరియా మచ్చలా, ఎర్లీ బ్లైట్ లేక సెప్టోరియా మచ్చలా స్పష్టంగా తెలియకపోతే.",
        "నిషేధిత యాంటీబయాటిక్స్ స్థానంలో ఏదైనా ప్రత్యామ్నాయ మందు వాడే ముందు.",
      ],
    },
  },

  Tomato_Early_blight: {
    crop: "Tomato",
    category: "fungal",
    title: { en: "Tomato Early Blight", te: "టమాటా ఎర్లీ బ్లైట్ (ముందు ఆకు మాడు)" },
    symptoms: {
      en: [
        "Starts as small dark-brown spots on older lower leaves.",
        "Spots enlarge with concentric rings in a classic 'bull's-eye' pattern.",
        "Surrounding tissue turns yellow; severe attack causes heavy leaf drop and stem lesions.",
      ],
      te: [
        "ముదురు క్రింది ఆకులపై చిన్న ముదురు గోధుమ రంగు మచ్చలుగా ప్రారంభమవుతుంది.",
        "మచ్చలు పెద్దవై గుండ్రని వలయాలతో (బుల్స్-ఐ నమూనా) కనిపిస్తాయి.",
        "మచ్చల చుట్టూ పసుపు రంగు వ్యాపించి ఆకులు రాలిపోతాయి మరియు కాండంపై కూడా మచ్చలు పడతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Alternaria solani.",
        "Favored by warm temperatures, high humidity, frequent rain, and heavy dew.",
        "Persists in infected crop debris and spreads via wind and rain splash.",
      ],
      te: [
        "Alternaria solani అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "వెచ్చని ఉష్ణోగ్రత, అధిక తేమ, తరచుగా కురిసే వర్షాలు మరియు దట్టమైన మంచు అనుకూలంగా ఉంటాయి.",
        "పాత పంట అవశేషాలలో నిల్వ ఉండి గాలి, వాన చినుకుల ద్వారా వ్యాపిస్తుంది.",
      ],
    },
    immediate: {
      en: [
        "Prune and destroy infected lower leaves to reduce spore load and improve airflow.",
        "Avoid overhead irrigation and keep foliage dry before evening.",
        "Pick ripe fruits before applying any approved protective fungicide.",
      ],
      te: [
        "బీజాంశాలను తగ్గించి గాలి ప్రసరణ పెంచడానికి దెబ్బతిన్న క్రింది ఆకులను కత్తిరించి నాశనం చేయండి.",
        "పైనుంచి నీరు పోయడం మాని సాయంత్రానికి ముందే ఆకులు ఆరేలా చూడండి.",
        "ఏదైనా ఆమోదించబడిన ఫంగిసైడ్ పిచికారీ చేసే ముందు పండిన కాయలను కోసుకోండి.",
      ],
    },
    prevention: {
      en: [
        "Rotate tomato away from potato, brinjal, and chilli for 2–3 years.",
        "Use mulching to prevent soil splash onto lower leaves.",
        "Maintain balanced nutrition and proper staking/spacing.",
      ],
      te: [
        "బంగాళాదుంప, వంకాయ, మిరప వంటి పంటలతో కాకుండా ఇతర పంటలతో 2–3 ఏళ్లు పంట మార్పిడి చేయండి.",
        "మట్టి చినుకులు క్రింది ఆకులపై పడకుండా మల్చింగ్ వేయండి.",
        "సమతుల్య ఎరువులు మరియు సరైన మొక్కల దూరం, ఊతం (స్టేకింగ్) పాటించండి.",
      ],
    },
    medicines: [
      {
        name: "Mancozeb 75% WG",
        purpose: { en: "Multi-site contact protective fungicide (first-line before rapid spread).", te: "బహుళ-స్థల స్పర్శ రక్షణ ఫంగిసైడ్ (వ్యాప్తికి ముందు ప్రాథమిక రక్షణ)." },
        approvedFor: { en: "Tomato: Early blight", te: "టమాటా: ఎర్లీ బ్లైట్" },
        guidance: {
          en: "1 kg/ha (~400 g/acre) in 500 L water/ha (~30 g per 15 L tank). Protects healthy leaves; does not heal old spots.",
          te: "హెక్టారుకు 1 కిలో (~ఎకరాకు 400 గ్రా) 500 లీటర్ల నీటిలో (15 లీ ట్యాంకుకు ~30 గ్రా) పిచికారీ చేయండి.",
        },
        phi: { en: "5–6 days", te: "5–6 రోజులు" },
        precautions: SAFETY_FUNGICIDE,
        source: "CIB&RC / PPQS Major Uses of Fungicides (2026)",
      },
      {
        name: "Azoxystrobin 23% SC",
        purpose: { en: "Systemic fungicide for active early-blight risk; rotate with contact fungicides.", te: "వ్యాధి చురుకుగా ఉన్నప్పుడు వాడే అంతర్వాహిక (సిస్టమిక్) ఫంగిసైడ్; ఇతర గ్రూపులతో మార్చి వాడండి." },
        approvedFor: { en: "Tomato: Early blight & Late blight", te: "టమాటా: ఎర్లీ బ్లైట్ & లేట్ బ్లైట్" },
        guidance: {
          en: "500 ml/ha (~200 ml/acre) in 500 L water/ha (~15 ml per 15 L tank). Do not spray more than 2 Group-11 sprays in a season.",
          te: "హెక్టారుకు 500 మి.లీ (~ఎకరాకు 200 మి.లీ) 500 లీటర్ల నీటిలో (15 లీ ట్యాంకుకు ~15 మి.లీ). సీజన్‌లో 2 సార్లకు మించి వాడవద్దు.",
        },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: SAFETY_FUNGICIDE,
        source: "CIB&RC / PPQS Major Uses of Fungicides (2026)",
      },
      {
        name: "Copper Hydroxide 61.41% WG",
        purpose: { en: "Protective copper fungicide suitable for rotation.", te: "మార్పిడి పిచికారీకి అనుకూలమైన రక్షణ రాగి ఫంగిసైడ్." },
        approvedFor: { en: "Tomato: Early blight & Late blight", te: "టమాటా: ఎర్లీ బ్లైట్ & లేట్ బ్లైట్" },
        guidance: {
          en: "1.25 kg/ha (~500 g/acre) in 500 L water/ha. Ensure uniform coverage of lower leaves.",
          te: "హెక్టారుకు 1.25 కిలోలు (~ఎకరాకు 500 గ్రా) 500 లీటర్ల నీటిలో కలిపి క్రింది ఆకులన్నీ తడిసేలా పిచికారీ చేయండి.",
        },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (2026)",
      },
    ],
    showFallbackNotice: false,
    whenExpert: {
      en: [
        "Note: Early Blight can look similar to Septoria Leaf Spot in AI screening (known model limitation).",
        "Spots keep spreading rapidly on new upper leaves 7 days after a preventive spray.",
        "Stem lesions begin girdling main stalks near the soil line.",
      ],
      te: [
        "గమనిక: AI పరీక్షలో ఎర్లీ బ్లైట్ కొన్నిసార్లు సెప్టోరియా ఆకు మచ్చగా కనిపించవచ్చు.",
        "పిచికారీ చేసిన 7 రోజుల తర్వాత కూడా కొత్త పై ఆకులపై మచ్చలు వేగంగా పెరుగుతుంటే.",
        "కాండంపై నేలకు దగ్గరగా మచ్చలు చుట్టుకుని మొక్క వాడిపోతుంటే.",
      ],
    },
  },

  Tomato_Late_blight: {
    crop: "Tomato",
    category: "fungal",
    title: { en: "Tomato Late Blight", te: "టమాటా లేట్ బ్లైట్ (ఆలస్యపు ఆకు మాడు)" },
    symptoms: {
      en: [
        "Water-soaked, dark-green to greyish-black irregular patches on leaves and stems.",
        "White cottony/downy fungal growth on the underside of leaves during cool, humid mornings.",
        "Rapid browning, collapse of foliage, and firm dark greasy blotches on fruits.",
      ],
      te: [
        "ఆకులు మరియు కాండంపై నీటిలో నానిన ముదురు ఆకుపచ్చ లేదా నలుపు-బూడిద రంగు మచ్చలు.",
        "చల్లని, తేమ గల ఉదయం వేళల్లో ఆకుల అడుగున తెల్లటి పత్తి లాంటి బూజు కనిపిస్తుంది.",
        "ఆకులు వేగంగా కుళ్లిపోయి, కాయలపై గట్టి ముదురు జిడ్డు మచ్చలు ఏర్పడతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by the oomycete pathogen Phytophthora infestans.",
        "Spreads extremely fast during cool, foggy, cloudy, or rainy weather with prolonged leaf wetness.",
        "Carried by wind from nearby infected tomato or potato fields.",
      ],
      te: [
        "Phytophthora infestans అనే ఓమైసెట్ శిలీంధ్రం వల్ల వస్తుంది.",
        "చల్లని, పొగమంచు, మేఘావృత లేదా వర్షపు వాతావరణంలో అత్యంత వేగంగా వ్యాపిస్తుంది.",
        "పక్కనున్న టమాటా లేదా బంగాళాదుంప పొలాల నుండి గాలి ద్వారా వ్యాపిస్తుంది.",
      ],
    },
    immediate: {
      en: [
        "Inspect the field urgently during cool, cloudy, or foggy periods—late blight can destroy plants quickly.",
        "Uproot and destroy severely blighted plants in bags so spores do not blow to healthy rows.",
        "Improve field drainage immediately and stop overhead irrigation.",
      ],
      te: [
        "చల్లని, పొగమంచు వాతావరణంలో వెంటనే పొలాన్ని తనిఖీ చేయండి—ఇది పంటను త్వరగా నాశనం చేస్తుంది.",
        "తీవ్రంగా దెబ్బతిన్న మొక్కలను సంచుల్లో పెట్టి తీసివేసి నాశనం చేయండి.",
        "పొలంలో నీరు నిల్వ లేకుండా డ్రైనేజీ సరిచేసి పైనుంచి నీరు పోయడం ఆపండి.",
      ],
    },
    prevention: {
      en: [
        "Grow tolerant/resistant tomato hybrids recommended by ICAR/IIHR or your state university.",
        "Avoid dense planting and ensure good wind circulation across rows.",
        "Apply approved protective sprays ahead of forecasted cool, wet spells.",
      ],
      te: [
        "ICAR/IIHR లేదా మీ రాష్ట్ర వ్యవసాయ విశ్వవిద్యాలయం సిఫార్సు చేసిన తట్టుకునే హైబ్రిడ్ రకాలు ఎంచుకోండి.",
        "దట్టమైన నాటును నివారించి వరుసల మధ్య గాలి ఆడేలా చూసుకోండి.",
        "చల్లని వర్షాల సూచన ఉన్నప్పుడు ముందస్తు రక్షణ పిచికారీ చేయండి.",
      ],
    },
    medicines: [
      {
        name: "Copper Oxychloride 50% WP",
        purpose: { en: "Protective contact fungicide ahead of humid/foggy spells.", te: "పొగమంచు/తేమ వాతావరణానికి ముందు వాడే రక్షణ ఫంగిసైడ్." },
        approvedFor: { en: "Tomato: Late blight & Early blight", te: "టమాటా: లేట్ బ్లైట్ & ఎర్లీ బ్లైట్" },
        guidance: {
          en: "2.5 kg/ha (~1 kg/acre) in 750–1,000 L water/ha (~2.5–3.3 g/L). Coat both upper and lower leaf surfaces thoroughly.",
          te: "హెక్టారుకు 2.5 కిలోలు (~ఎకరాకు 1 కిలో) 750–1,000 లీటర్ల నీటిలో (~2.5–3.3 గ్రా/లీ). ఆకుల పైభాగం, అడుగుభాగం బాగా తడపండి.",
        },
        phi: { en: "Not printed on summary list — follow product pack label.", te: "సారాంశ జాబితాలో లేదు — ప్యాకెట్ లేబుల్‌ను పాటించండి." },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (30.09.2026)",
      },
      {
        name: "Copper Hydroxide 61.41% WG",
        purpose: { en: "Fine-particle protective copper fungicide with short PHI.", te: "తక్కువ వేచి ఉండే సమయంతో మెరుగ్గా అతుక్కునే రాగి ఫంగిసైడ్." },
        approvedFor: { en: "Tomato: Late blight & Early blight", te: "టమాటా: లేట్ బ్లైట్ & ఎర్లీ బ్లైట్" },
        guidance: { en: "1.25 kg/ha (~500 g/acre) in 500 L water/ha.", te: "హెక్టారుకు 1.25 కిలోలు (~ఎకరాకు 500 గ్రా) 500 లీటర్ల నీటిలో కలిపి పిచికారీ చేయండి." },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (2026)",
      },
      {
        name: "Azoxystrobin 23% SC",
        purpose: { en: "Systemic fungicide option; rotate chemistry to prevent resistance.", te: "సిస్టమిక్ ఫంగిసైడ్; నిరోధకత రాకుండా ఇతర గ్రూపులతో మార్చి వాడండి." },
        approvedFor: { en: "Tomato: Late blight & Early blight", te: "టమాటా: లేట్ బ్లైట్ & ఎర్లీ బ్లైట్" },
        guidance: { en: "500 ml/ha (~200 ml/acre) in 500 L water/ha (~15 ml per 15 L tank).", te: "హెక్టారుకు 500 మి.లీ (~ఎకరాకు 200 మి.లీ) 500 లీటర్ల నీటిలో (15 లీ ట్యాంకుకు ~15 మి.లీ)." },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: SAFETY_FUNGICIDE,
        source: "CIB&RC / PPQS Major Uses of Fungicides (2026)",
      },
    ],
    showFallbackNotice: false,
    whenExpert: {
      en: [
        "Urgent: White cottony growth appears on leaf undersides across multiple plants.",
        "Weather stays cool, cloudy, or rainy for more than 48 hours and you need a local systemic rotation plan.",
        "Fruit rot or black stem lesions are already visible.",
      ],
      te: [
        "అత్యవసరం: అనేక మొక్కల ఆకుల అడుగున తెల్లటి పత్తి లాంటి బూజు కనిపిస్తే.",
        "48 గంటలకు పైగా చల్లని, వర్షపు వాతావరణం ఉండి స్థానిక సిస్టమిక్ మందు మార్పిడి అవసరం అయితే.",
        "కాయలు కుళ్లడం లేదా నల్ల కాండం మచ్చలు అప్పటికే కనిపిస్తే.",
      ],
    },
  },

  Tomato_Leaf_Mold: {
    crop: "Tomato",
    category: "fungal",
    title: { en: "Tomato Leaf Mold", te: "టమాటా లీఫ్ మోల్డ్ (ఆకు బూజు)" },
    symptoms: {
      en: [
        "Pale-green to yellow spots on the upper surface of older leaves.",
        "Olive-green to greyish-brown velvety mold growth directly underneath those spots.",
        "Leaves curl, turn brown, wither, and hang down without immediately detaching.",
      ],
      te: [
        "ముదురు ఆకుల పైభాగంలో లేత ఆకుపచ్చ లేదా పసుపు రంగు మచ్చలు.",
        "ఆ మచ్చల సరిగ్గా అడుగున ఆలివ్-ఆకుపచ్చ లేదా గోధుమ రంగు వెల్వెట్ లాంటి బూజు.",
        "ఆకులు ముడుచుకుని గోధుమ రంగుకు మారి ఎండిపోతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Passalora fulva (formerly Fulvia fulva).",
        "Most severe in polyhouses/protected cultivation or crowded open fields with >85% humidity.",
        "Poor air movement and prolonged condensation on leaves trigger rapid outbreaks.",
      ],
      te: [
        "Passalora fulva అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "పాలీహౌస్‌లలో లేదా 85% కంటే ఎక్కువ తేమ గల దట్టమైన పొలాల్లో తీవ్రంగా ఉంటుంది.",
        "గాలి ప్రసరణ లేకపోవడం మరియు ఆకులపై ఎక్కువసేపు తేమ ఉండటం దీనికి ప్రధాన కారణం.",
      ],
    },
    immediate: {
      en: [
        "Increase ventilation immediately (roll up polyhouse side nets; prune lower excess foliage).",
        "Remove and bag heavily infected lower leaves carefully to avoid shaking spores.",
        "Irrigate early in the day at soil level only—never wet the leaves.",
      ],
      te: [
        "వెంటనే గాలి ప్రసరణ పెంచండి (పాలీహౌస్ సైడ్ నెట్లను ఎత్తండి; అదనపు క్రింది ఆకులను కత్తిరించండి).",
        "బీజాంశాలు ఎగరకుండా దెబ్బతిన్న ఆకులను జాగ్రత్తగా తీసి సంచుల్లో వేసి నాశనం చేయండి.",
        "ఉదయం పూట వేర్ల దగ్గరే నీరు పోయండి—ఆకులను తడపవద్దు.",
      ],
    },
    prevention: {
      en: [
        "Maintain wider plant spacing and regular de-leafing for airflow.",
        "Use drip irrigation and avoid excessive nitrogen fertilization.",
        "Sanitize polyhouse structures and remove all crop residue after harvest.",
      ],
      te: [
        "గాలి ఆడేందుకు సరైన దూరం మరియు క్రమం తప్పకుండా అదనపు ఆకుల తొలగింపు పాటించండి.",
        "డ్రిప్ నీటిపారుదల వాడండి మరియు అధిక నత్రజని ఎరువులను నివారించండి.",
        "పంట పూర్తయిన తర్వాత అవశేషాలన్నింటినీ శుభ్రపరచి పాలీహౌస్‌ను శానిటైజ్ చేయండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Velvety olive-green mold appears on undersides inside a polyhouse or shade net.",
        "Confirming whether an approved fungicide for Tomato Leaf Mold is recommended locally.",
        "Disease continues climbing from lower to middle canopy despite improved ventilation.",
      ],
      te: [
        "పాలీహౌస్ లేదా షేడ్ నెట్ లోపల ఆకుల అడుగున ఆలివ్-ఆకుపచ్చ బూజు కనిపిస్తే.",
        "టమాటా లీఫ్ మోల్డ్ కోసం స్థానికంగా ఆమోదించబడిన ఫంగిసైడ్ ఎంపికకు.",
        "గాలి ప్రసరణ పెంచినప్పటికీ వ్యాధి క్రింది నుండి మధ్య ఆకులకు వ్యాపిస్తుంటే.",
      ],
    },
  },

  Tomato_Septoria_leaf_spot: {
    crop: "Tomato",
    category: "fungal",
    title: { en: "Tomato Septoria Leaf Spot", te: "టమాటా సెప్టోరియా ఆకు మచ్చ వ్యాధి" },
    symptoms: {
      en: [
        "Numerous small circular spots with dark-brown borders and pale tan/grey centers.",
        "Tiny black specks (fruiting bodies/pycnidia) visible inside spot centers.",
        "Usually starts on lower leaves after fruit set and progresses upward, causing yellowing and drop.",
      ],
      te: [
        "ముదురు గోధుమ అంచులతో, మధ్యలో బూడిద-గోధుమ రంగు కలిగిన చిన్న గుండ్రని మచ్చలు అనేకం.",
        "మచ్చల మధ్యలో సూది మొన లాంటి నల్ల చుక్కలు కనిపిస్తాయి.",
        "సాధారణంగా క్రింది ఆకులపై మొదలై పైకి వ్యాపిస్తూ ఆకులు పసుపుగా మారి రాలిపోతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Septoria lycopersici.",
        "Overwinters in infected tomato debris and weeds in the nightshade family.",
        "Splashing rain, overhead irrigation, and prolonged warm humid conditions accelerate spread.",
      ],
      te: [
        "Septoria lycopersici అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "పాత టమాటా అవశేషాలు మరియు సంబంధిత కలుపు మొక్కలలో నిల్వ ఉంటుంది.",
        "వాన చినుకులు, పైనుంచి నీటిపారుదల మరియు వెచ్చని తేమ వాతావరణం వ్యాప్తిని పెంచుతాయి.",
      ],
    },
    immediate: {
      en: [
        "Remove and destroy infected lower leaves as soon as small circular spots appear.",
        "Avoid working in wet rows and keep irrigation strictly at the root zone.",
        "Add clean organic/plastic mulch to block soil-to-leaf spore splash.",
      ],
      te: [
        "చిన్న గుండ్రని మచ్చలు కనిపించగానే దెబ్బతిన్న క్రింది ఆకులను తీసి నాశనం చేయండి.",
        "తడిగా ఉన్న వరుసలలో పనిచేయకుండా నీటిని వేర్ల వద్దే అందించండి.",
        "మట్టి నుండి ఆకులపైకి చినుకులు పడకుండా మల్చింగ్ వేయండి.",
      ],
    },
    prevention: {
      en: [
        "Rotate crops for 2–3 years with non-solanaceous crops.",
        "Control weeds around field bunds and clear all plant debris post-harvest.",
        "Use stakes/trellises to keep foliage off wet soil.",
      ],
      te: [
        "2–3 ఏళ్ల పాటు ఇతర కుటుంబపు పంటలతో మార్పిడి చేయండి.",
        "గట్లపై ఉన్న కలుపు మొక్కలను నియంత్రించి పంట తర్వాత అవశేషాలను తొలగించండి.",
        "ఆకులు తడి మట్టిని తాకకుండా ఊతం (స్టేకింగ్) ఏర్పాటు చేయండి.",
      ],
    },
    medicines: [
      {
        name: "Copper Oxychloride 50% WP",
        purpose: { en: "Broad protective copper fungicide against tomato leaf spots.", te: "టమాటా ఆకు మచ్చలపై రక్షణ కల్పించే రాగి ఫంగిసైడ్." },
        approvedFor: {
          en: "Tomato: Leaf spot, Early blight & Late blight (PPQS primary label; confirm exact Septoria schedule with KVK).",
          te: "టమాటా: ఆకు మచ్చ, ఎర్లీ బ్లైట్ & లేట్ బ్లైట్ (PPQS లేబుల్; సెప్టోరియా షెడ్యూల్‌ను KVK తో నిర్ధారించుకోండి).",
        },
        guidance: {
          en: "2.5 kg/ha (~1 kg/acre) in 750–1,000 L water/ha (~2.5–3.3 g/L). Apply preventively and rotate fungicide groups.",
          te: "హెక్టారుకు 2.5 కిలోలు (~ఎకరాకు 1 కిలో) 750–1,000 లీటర్ల నీటిలో (~2.5–3.3 గ్రా/లీ) పిచికారీ చేయండి.",
        },
        phi: { en: "Not printed on summary list — follow product pack label.", te: "సారాంశ జాబితాలో లేదు — ప్యాకెట్ లేబుల్‌ను పాటించండి." },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Primary Label & TNAU Horticulture Guide",
      },
    ],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Heavy lower-leaf defoliation threatens sunscald on developing tomatoes.",
        "Need help distinguishing Septoria Leaf Spot from Early Blight or Bacterial Spot.",
        "For locally approved systemic fungicide rotation options.",
      ],
      te: [
        "క్రింది ఆకులు ఎక్కువగా రాలిపోయి కాయలకు ఎండ తగిలే ప్రమాదం ఉన్నప్పుడు.",
        "సెప్టోరియా మచ్చను ఎర్లీ బ్లైట్ లేదా బాక్టీరియా మచ్చ నుండి వేరు చేయలేనప్పుడు.",
        "స్థానికంగా ఆమోదించబడిన సిస్టమిక్ మందుల మార్పిడి కోసం.",
      ],
    },
  },

  Tomato_Spider_mites_Two_spotted_spider_mite: {
    crop: "Tomato",
    category: "pest",
    title: { en: "Two-Spotted Spider Mite", te: "రెండు-మచ్చల సాలెపురుగు నల్లి (స్పైడర్ మైట్)" },
    symptoms: {
      en: [
        "Fine yellow or pale stippling/dots on the upper surface of leaves.",
        "Fine silky webbing on the underside of leaves in moderate to heavy infestations.",
        "Leaves turn bronzed, dry, and brittle; plants lose vigor under hot, dry weather.",
      ],
      te: [
        "ఆకుల పైభాగంలో చిన్న పసుపు లేదా లేత రంగు చుక్కలు (స్టిప్లింగ్).",
        "నల్లి ఎక్కువైతే ఆకుల అడుగున సన్నటి తెల్లటి సాలెపురుగు గూడు కనిపిస్తుంది.",
        "ఆకులు రాగి రంగులోకి మారి ఎండి, పెళుసుగా అవుతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by tiny two-spotted/red spider mites (Tetranychus spp.), NOT a fungus or bacterium.",
        "Thrives in hot, dry, dusty weather and inside protected polyhouses.",
        "Broad-spectrum insecticide overuse can kill natural predators and cause mite flare-ups.",
      ],
      te: [
        "ఇది శిలీంధ్రం కాదు—Tetranychus జాతికి చెందిన సన్నటి నల్లుల వల్ల వస్తుంది.",
        "వేడి, పొడి, దుమ్ముతో కూడిన వాతావరణంలో మరియు పాలీహౌస్‌లలో వేగంగా పెరుగుతాయి.",
        "విపరీతమైన పురుగుమందుల వాడకం వల్ల మిత్రపురుగులు చనిపోయి నల్లులు మరింత పెరుగుతాయి.",
      ],
    },
    immediate: {
      en: [
        "Confirm mites by gently shaking a leaf over white paper to spot tiny moving specks.",
        "Remove and destroy heavily webbed/damaged leaves immediately.",
        "Spray clean water under leaf undersides to dislodge dust and mites; apply neem oil/soap if mild.",
      ],
      te: [
        "తెల్ల కాగితంపై ఆకును మెల్లగా దులిపి కదిలే సన్నటి నల్లులు ఉన్నాయో నిర్ధారించుకోండి.",
        "ఎక్కువ గూడు కట్టిన, దెబ్బతిన్న ఆకులను వెంటనే తీసివేసి నాశనం చేయండి.",
        "తక్కువ దాడి ఉంటే ఆకుల అడుగున నీరు లేదా వేప నూనె/వేప సబ్బు పిచికారీ చేయండి.",
      ],
    },
    prevention: {
      en: [
        "Control dust on farm roads and keep plants adequately irrigated during dry spells.",
        "Avoid unnecessary broad-spectrum sprays to preserve natural mite predators.",
        "Rotate acaricide groups so mites do not build resistance.",
      ],
      te: [
        "పొలం గట్లపై దుమ్మును తగ్గించి వేసవిలో సరైన నీటిపారుదల అందించండి.",
        "మిత్రపురుగులను రక్షించడానికి అనవసరమైన పురుగుమందుల పిచికారీలు మానండి.",
        "నల్లులలో నిరోధకత రాకుండా వివిధ మైటిసైడ్ గ్రూపులను మార్చి వాడండి.",
      ],
    },
    medicines: [
      {
        name: "Spiromesifen 22.9% SC",
        purpose: { en: "Miticide targeting eggs and young mite stages (plus whitefly suppression).", te: "నల్లి గుడ్లు మరియు పిల్ల దశలను నియంత్రించే మైటిసైడ్." },
        approvedFor: { en: "Tomato: Mites / Whitefly (PPQS MUP)", te: "టమాటా: నల్లులు / తెల్లదోమ (PPQS MUP)" },
        guidance: {
          en: "625 ml/ha (~250 ml/acre) spraying thoroughly onto the undersides of leaves early in the infestation.",
          te: "హెక్టారుకు 625 మి.లీ (~ఎకరాకు 250 మి.లీ) ఆకుల అడుగు భాగం బాగా తడిసేలా ప్రారంభ దశలోనే పిచికారీ చేయండి.",
        },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: SAFETY_PEST,
        source: "CIB&RC / PPQS Major Uses of Insecticides/Acaricides (2026)",
      },
      {
        name: "Abamectin 1.9% EC",
        purpose: { en: "Translaminar acaricide/insecticide for rotating away from Spiromesifen (Group 6 vs Group 23).", te: "స్పిరోమెసిఫెన్‌తో మార్పిడి చేసేందుకు ట్రాన్స్‌లామినార్ మైటిసైడ్/కీటకనాశిని (గ్రూప్ 6)." },
        approvedFor: { en: "Tomato: Red spider mites & Leaf miner (CIB&RC MUP, 30.09.2026, p. 2 — NOT approved standalone on chilli).", te: "టమాటా: ఎర్ర సాలెపురుగు నల్లులు & లీఫ్ మైనర్ (CIB&RC MUP, 30.09.2026 — మిరపకు విడిగా ఆమోదం లేదు)." },
        guidance: {
          en: "450–600 ml/ha (~182–243 ml/acre) in 500 L/ha water (~0.90–1.20 ml/L, or 13.5–18 ml per 15 L tank). Spray leaf undersides at dusk; never follow directly with another Group-6 avermectin.",
          te: "హెక్టారుకు 450–600 మి.లీ (~ఎకరాకు 182–243 మి.లీ) 500 లీటర్ల నీటిలో (~0.90–1.20 మి.లీ/లీ లేదా 15 లీ ట్యాంకుకు 13.5–18 మి.లీ). సాయంత్రం వేళల్లో ఆకుల అడుగున పిచికారీ చేయండి.",
        },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: {
          en: "Toxic to honeybees on direct contact and highly toxic to fish/aquatic life. Spray only in calm late afternoon/dusk hours away from bee foraging. Wear nitrile gloves, mask, and goggles; keep wash water away from ponds/canals.",
          te: "తేనెటీగలకు మరియు చేపలు/జలచరాలకు అత్యంత విషపూరితం. సాయంత్రం చల్లని వేళల్లో మాత్రమే పిచికారీ చేయండి. గ్లౌవ్స్, మాస్క్, కళ్లద్దాలు ధరించండి; చెరువులు/కాలువల వద్ద కడగవద్దు.",
        },
        source: "CIB&RC / PPQS Major Uses of Insecticides (30.09.2026, p. 2)",
      },
    ],
    showFallbackNotice: false,
    whenExpert: {
      en: [
        "Mite colonies and webbing persist after one properly applied underside spray.",
        "Unsure whether yellowing is from mites, nutrient stress, or fungal blight.",
        "Before mixing any acaricide with other chemicals.",
      ],
      te: [
        "సరైన విధంగా ఆకుల అడుగున పిచికారీ చేసిన తర్వాత కూడా గూడు మరియు నల్లులు తగ్గకపోతే.",
        "పసుపు రంగు నల్లుల వల్లనా, పోషక లోపమా లేక శిలీంధ్రమా నిర్ధారించుకోలేనప్పుడు.",
        "ఏదైనా మైటిసైడ్‌ను ఇతర మందులతో కలిపి వాడే ముందు.",
      ],
    },
  },

  Tomato__Target_Spot: {
    crop: "Tomato",
    category: "fungal",
    title: { en: "Tomato Target Spot", te: "టమాటా టార్గెట్ స్పాట్ (లక్ష్య ఆకు మచ్చ)" },
    symptoms: {
      en: [
        "Small pinpoint brown spots enlarging into dark lesions with faint concentric rings.",
        "Often confused with Early Blight; lesions can appear on leaves, stems, and fruits.",
        "Severe infection leads to rapid yellowing and leaf drop inside dense canopies.",
      ],
      te: [
        "చిన్న గోధుమ రంగు చుక్కలు పెద్దవై గుండ్రని వలయాలతో కూడిన ముదురు మచ్చలుగా మారుతాయి.",
        "తరచుగా ఎర్లీ బ్లైట్ లాగే కనిపిస్తుంది; ఆకులు, కాండం మరియు కాయలపై మచ్చలు రావచ్చు.",
        "తీవ్రమైతే దట్టమైన ఆకులు త్వరగా పసుపుగా మారి రాలిపోతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Corynespora cassiicola.",
        "Favored by warm temperatures, high humidity, frequent leaf wetness, and poor airflow.",
        "Survives on crop debris between planting seasons.",
      ],
      te: [
        "Corynespora cassiicola అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "వెచ్చని ఉష్ణోగ్రతలు, అధిక తేమ, ఆకులు ఎక్కువసేపు తడిగా ఉండటం మరియు గాలి ప్రసరణ లేకపోవడం.",
        "పంట సీజన్ల మధ్య పాత అవశేషాలలో నిల్వ ఉంటుంది.",
      ],
    },
    immediate: {
      en: [
        "Prune crowded lower leaves to open up the canopy and speed leaf drying.",
        "Remove and destroy affected leaves and fallen debris away from the field.",
        "Avoid overhead irrigation and excess nitrogen that causes overly lush foliage.",
      ],
      te: [
        "ఆకులు త్వరగా ఆరడానికి దట్టమైన క్రింది ఆకులను కత్తిరించి గాలి ప్రసరణ పెంచండి.",
        "దెబ్బతిన్న ఆకులు మరియు రాలిన అవశేషాలను తీసి నాశనం చేయండి.",
        "పైనుంచి నీటిపారుదల మరియు అధిక నత్రజని ఎరువులను నివారించండి.",
      ],
    },
    prevention: {
      en: [
        "Rotate crops with non-host cereals/legumes for at least 2 seasons.",
        "Ensure clean seed/seedlings and proper staking with wide row spacing.",
        "Deep-plough and sanitize field residue after harvest.",
      ],
      te: [
        "కనీసం 2 సీజన్ల పాటు నాన్-హోస్ట్ పంటలతో (ధాన్యాలు/పప్పులు) మార్పిడి చేయండి.",
        "శుభ్రమైన నారు, సరైన ఊతం (స్టేకింగ్) మరియు వెడల్పైన వరుసల దూరం పాటించండి.",
        "పంట కోత తర్వాత అవశేషాలను శుభ్రంగా తొలగించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Target Spot looks very similar to Early Blight and Bacterial Spot—field confirmation is essential before spraying.",
        "Pitted dark lesions begin appearing on developing tomato fruits.",
        "To obtain a locally approved CIB&RC fungicide schedule.",
      ],
      te: [
        "టార్గెట్ స్పాట్, ఎర్లీ బ్లైట్ మరియు బాక్టీరియా మచ్చ చాలా దగ్గరగా ఉంటాయి—మందు కొట్టే ముందు నిర్ధారణ అవసరం.",
        "కాయలపై నల్లటి గుంట పడిన మచ్చలు కనిపించడం ప్రారంభమైతే.",
        "స్థానికంగా ఆమోదించబడిన CIB&RC ఫంగిసైడ్ షెడ్యూల్ కోసం.",
      ],
    },
  },

  Tomato__Tomato_YellowLeaf__Curl_Virus: {
    crop: "Tomato",
    category: "viral",
    title: { en: "Tomato Yellow Leaf Curl Virus (TYLCV)", te: "టమాటా పసుపు ఆకు ముడత వైరస్ (TYLCV)" },
    symptoms: {
      en: [
        "Severe upward curling and cupping of young leaves with yellowing margins.",
        "Leaves become small, thick, stiff, and crinkled; plant growth becomes stunted.",
        "Flowers drop prematurely, leading to drastic reduction in fruit set.",
      ],
      te: [
        "లేత ఆకుల అంచులు పసుపుగా మారి పైకి ముడుచుకుని గిన్నె ఆకారంలో అవుతాయి.",
        "ఆకులు చిన్నవిగా, మందంగా, గట్టిగా మారి మొక్క ఎదుగుదల ఆగిపోతుంది.",
        "పూత రాలిపోయి కాయలు పట్టడం తీవ్రంగా తగ్గిపోతుంది.",
      ],
    },
    causes: {
      en: [
        "Caused by Begomovirus transmitted by the silverleaf whitefly (Bemisia tabaci).",
        "NOT spread by soil or simple leaf rubbing—primarily spread by infected whiteflies feeding on young shoots.",
        "No chemical spray can cure a plant once the virus enters the plant sap.",
      ],
      te: [
        "తెల్లదోమ (Bemisia tabaci) ద్వారా వ్యాపించే Begomovirus వల్ల వస్తుంది.",
        "మొక్క రసంలోకి వైరస్ ప్రవేశించిన తర్వాత ఏ మందు కూడా దానిని నయం చేయలేదు.",
        "పక్కనున్న కలుపు మొక్కలు లేదా వైరస్ సోకిన పొలాల నుండి తెల్లదోమ ద్వారా వ్యాపిస్తుంది.",
      ],
    },
    immediate: {
      en: [
        "Immediately uproot and seal severely infected young plants in plastic bags so whiteflies do not spread the virus.",
        "Hang yellow sticky traps around the crop to monitor and reduce adult whiteflies.",
        "Remove roadside/bund weeds that harbor whiteflies and begomoviruses.",
      ],
      te: [
        "తెల్లదోమ వైరస్‌ను ఇతర మొక్కలకు వ్యాప్తి చేయకుండా తీవ్రంగా సోకిన లేత మొక్కలను వెంటనే పీకి ప్లాస్టిక్ సంచులలో కట్టి నాశనం చేయండి.",
        "తెల్లదోమలను ఆకర్షించి తగ్గించడానికి పసుపు జిగురు అట్టలు కట్టండి.",
        "గట్లపై ఉన్న కలుపు మొక్కలను శుభ్రపరచండి.",
      ],
    },
    prevention: {
      en: [
        "Raise seedlings under 40–50 mesh insect-proof nylon netting.",
        "Select TYLCV-tolerant tomato hybrids recommended by ICAR/IIHR or KVK.",
        "Avoid planting new tomato crops right beside old, virus-infected plots.",
      ],
      te: [
        "నారుమడిని 40–50 మెష్ పురుగు నిరోధక నెట్ కింద పెంచండి.",
        "ICAR/IIHR లేదా KVK సిఫార్సు చేసిన వైరస్ తట్టుకునే హైబ్రిడ్ రకాలు నాటండి.",
        "పాత వైరస్ సోకిన పొలాల పక్కనే కొత్త టమాటా పంట వేయవద్దు.",
      ],
    },
    medicines: [
      {
        name: "Spiromesifen 22.9% SC (Vector Control Only)",
        purpose: { en: "NO cure for the virus. Approved to suppress whitefly nymphs/eggs on tomato.", te: "వైరస్‌కు మందు లేదు. టమాటాపై తెల్లదోమ పిల్లలు/గుడ్లను అదుపు చేయడానికి మాత్రమే ఆమోదించబడింది." },
        approvedFor: { en: "Tomato: Whitefly / Mites (vector suppression only — PPQS MUP)", te: "టమాటా: తెల్లదోమ / నల్లులు (వాహక కీటక నియంత్రణ మాత్రమే — PPQS MUP)" },
        guidance: {
          en: "625 ml/ha (~250 ml/acre). Avoid repeating synthetic pyrethroids which trigger whitefly resurgence. Confirm local spray rotation with KVK.",
          te: "హెక్టారుకు 625 మి.లీ (~ఎకరాకు 250 మి.లీ). తెల్లదోమ పెరుగుదలకు కారణమయ్యే సింథటిక్ పైరిత్రాయిడ్లను నివారించండి.",
        },
        phi: { en: "3 days", te: "3 రోజులు" },
        precautions: SAFETY_PEST,
        source: "CIB&RC / PPQS Major Uses & Whitefly IPM Advisory",
      },
    ],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "More than 5% of young transplanted plants show upward yellow curling within 30 days.",
        "Whitefly populations remain high despite yellow sticky traps and neem sprays.",
        "For selecting TYLCV-resistant varieties and safe nursery protection schedules.",
      ],
      te: [
        "నాటిన 30 రోజుల్లోనే 5% కంటే ఎక్కువ మొక్కల్లో ఆకులు పైకి పసుపుగా ముడుచుకుంటుంటే.",
        "పసుపు జిగురు అట్టలు, వేప పిచికారీ చేసినా తెల్లదోమ తగ్గకపోతే.",
        "వైరస్ తట్టుకునే రకాలు మరియు సురక్షితమైన నారు రక్షణ కోసం.",
      ],
    },
  },

  Tomato__Tomato_mosaic_virus: {
    crop: "Tomato",
    category: "viral",
    title: { en: "Tomato Mosaic Virus (ToMV)", te: "టమాటా మొజాయిక్ వైరస్ (ToMV)" },
    symptoms: {
      en: [
        "Light- and dark-green mottled mosaic pattern across leaves.",
        "Leaves may look narrow, distorted, puckered, or fern-like in severe cases.",
        "Plants become stunted and fruits can ripen unevenly with internal browning.",
      ],
      te: [
        "ఆకులపై లేత మరియు ముదురు ఆకుపచ్చ మచ్చల (మొజాయిక్) నమూనా కనిపిస్తుంది.",
        "తీవ్రమైతే ఆకులు సన్నగా, వంకరగా, ముడుచుకుని కనిపిస్తాయి.",
        "మొక్కలు కురచగా పెరిగి కాయలు సరిగ్గా పండక రంగు మారుతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by Tomato mosaic virus (Tobamovirus)—extremely stable and contagious by touch.",
        "Spreads easily on hands, pruning knives, stakes, clothes, and contaminated seed.",
        "NO chemical spray or fungicide can cure an infected plant.",
      ],
      te: [
        "Tomato mosaic virus వల్ల వస్తుంది—తాకిడి ద్వారా అత్యంత సులభంగా వ్యాపిస్తుంది.",
        "చేతులు, కత్తిరింపు కత్తులు, ఊతం కర్రలు, దుస్తులు మరియు కలుషిత విత్తనాల ద్వారా వ్యాపిస్తుంది.",
        "వైరస్ సోకిన మొక్కను ఏ రసాయన మందు కూడా నయం చేయలేదు.",
      ],
    },
    immediate: {
      en: [
        "Uproot and destroy infected plants carefully without brushing healthy neighboring plants.",
        "Wash hands thoroughly with soap and water (or milk solution) before touching healthy plants.",
        "Avoid tobacco use while working in tomato fields (tobacco carries closely related TMV).",
      ],
      te: [
        "ఆరోగ్యకరమైన మొక్కలకు తగలకుండా సోకిన మొక్కలను జాగ్రత్తగా పీకి నాశనం చేయండి.",
        "ఆరోగ్యకరమైన మొక్కలను తాకే ముందు చేతులను సబ్బు నీళ్లతో శుభ్రంగా కడుక్కోండి.",
        "టమాటా పొలంలో పనిచేసేటప్పుడు పొగాకు ఉత్పత్తులను వాడవద్దు.",
      ],
    },
    prevention: {
      en: [
        "Use certified, virus-tested seeds and ToMV-resistant hybrids.",
        "Sanitize pruning tools and trellising stakes between rows/seasons.",
        "Do not save seeds from infected fields; rotate with non-solanaceous crops.",
      ],
      te: [
        "ధృవీకరించబడిన, వైరస్ పరీక్షించిన విత్తనాలు మరియు తట్టుకునే హైబ్రిడ్ రకాలు వాడండి.",
        "కత్తిరింపు పనిముట్లు, ఊతం కర్రలను సీజన్ల మధ్య శుభ్రపరచండి.",
        "సోకిన పొలాల నుండి విత్తనాలు సేకరించవద్దు; పంట మార్పిడి పాటించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Mosaic mottling appears in nursery trays or spreads rapidly along pruned rows.",
        "Uncertain whether mottling is viral mosaic, herbicide drift, or nutrient deficiency.",
        "To obtain lab confirmation and resistant hybrid recommendations.",
      ],
      te: [
        "నారుమడిలోనే మొజాయిక్ మచ్చలు కనిపిస్తే లేదా కత్తిరింపు వరుసల్లో వేగంగా వ్యాపిస్తే.",
        "ఇది వైరస్ మొజాయిక్‌నా, కలుపు మందు ప్రభావమా లేక పోషక లోపమా స్పష్టంగా తెలియకపోతే.",
        "ల్యాబ్ నిర్ధారణ మరియు తట్టుకునే రకాల సిఫార్సుల కోసం.",
      ],
    },
  },

  Tomato_healthy: {
    crop: "Tomato",
    category: "healthy",
    title: { en: "Healthy Tomato Leaf", te: "ఆరోగ్యకరమైన టమాటా ఆకు" },
    symptoms: {
      en: [
        "Uniform green color with no dark spots, halos, yellowing margins, or velvety mold.",
        "Normal flat leaf shape without curling, mottling, or silvery webbing.",
      ],
      te: [
        "మచ్చలు, పసుపు అంచులు లేదా బూజు లేకుండా సమాన ఆకుపచ్చ రంగు.",
        "ముడతలు, మొజాయిక్ నమూనా లేదా సాలెపురుగు గూడు లేకుండా సాధారణ ఆకు ఆకారం.",
      ],
    },
    causes: {
      en: [
        "No obvious disease symptoms detected on this leaf photo.",
        "Early invisible infections or hidden pests under leaves can still occur.",
      ],
      te: [
        "ఈ ఆకు ఫోటోలో స్పష్టమైన వ్యాధి లక్షణాలు కనిపించలేదు.",
        "ఆకుల అడుగున దాగి ఉన్న పురుగులు లేదా ప్రారంభ దశ వ్యాధులు ఉండే అవకాశం ఉంది.",
      ],
    },
    immediate: {
      en: [
        "No pesticide or fungicide spray is required for a healthy leaf.",
        "Continue routine scouting of lower leaves and leaf undersides every 4–5 days.",
      ],
      te: [
        "ఆరోగ్యకరమైన ఆకుకు ఎటువంటి మందులు పిచికారీ చేయాల్సిన అవసరం లేదు.",
        "ప్రతి 4–5 రోజులకు ఒకసారి క్రింది ఆకులు మరియు ఆకుల అడుగు భాగాన్ని పరిశీలిస్తూ ఉండండి.",
      ],
    },
    prevention: {
      en: [
        "Maintain drip irrigation, balanced nutrition, clean bunds, and proper staking.",
        "Use yellow sticky traps early to detect whiteflies before virus symptoms appear.",
        "Keep good drainage during monsoon and cool cloudy spells.",
      ],
      te: [
        "డ్రిప్ నీటిపారుదల, సమతుల్య ఎరువులు, శుభ్రమైన గట్లు మరియు ఊతం పాటించండి.",
        "తెల్లదోమను ముందే గుర్తించడానికి పసుపు జిగురు అట్టలు వాడండి.",
        "వర్షాకాలంలో పొలంలో నీరు నిల్వ లేకుండా డ్రైనేజీ సరిగా ఉంచండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: false,
    healthyNote: {
      en: "No treatment needed. Inspect other plants and undersides of leaves regularly—avoid unnecessary chemical sprays to protect beneficial insects.",
      te: "ఎటువంటి మందు అవసరం లేదు. ఇతర మొక్కలను మరియు ఆకుల అడుగు భాగాన్ని క్రమం తప్పకుండా గమనించండి—మిత్రపురుగుల రక్షణ కోసం అనవసర పిచికారీలు చేయవద్దు.",
    },
    whenExpert: {
      en: [
        "If other leaves, stems, or fruits in the field show wilting, spots, or curling.",
        "Before applying any preventive chemical schedule based on local weather alerts.",
      ],
      te: [
        "పొలంలోని ఇతర ఆకులు, కాండం లేదా కాయలపై వాడటం, మచ్చలు లేదా ముడతలు కనిపిస్తే.",
        "స్థానిక వాతావరణ హెచ్చరికల ప్రకారం ముందస్తు మందుల షెడ్యూల్ ప్రారంభించే ముందు.",
      ],
    },
  },

  // ==================== CHILLI (6 CLASSES) ====================
  "Bacterial Spot": {
    crop: "Chilli",
    category: "bacterial",
    title: { en: "Chilli Bacterial Spot", te: "మిరప బాక్టీరియా ఆకు మచ్చ వ్యాధి" },
    symptoms: {
      en: [
        "Small, irregular, water-soaked spots turning dark-brown with pale centers on leaves.",
        "Affected leaves turn yellow and drop prematurely, reducing yield.",
        "Raised, rough, corky scabby lesions may appear on green chilli pods.",
      ],
      te: [
        "ఆకులపై నీటిలో నానిన చిన్న అసమాన మచ్చలు ముదురు గోధుమ రంగులోకి మారుతాయి.",
        "ప్రభావిత ఆకులు పసుపుగా మారి ముందుగానే రాలిపోయి దిగుబడి తగ్గుతుంది.",
        "పచ్చి మిరపకాయలపై గరుకైన, ఉబ్బిన మచ్చలు ఏర్పడవచ్చు.",
      ],
    },
    causes: {
      en: [
        "Caused by Xanthomonas campestris pv. vesicatoria bacteria.",
        "Spread rapidly by rain splash, overhead watering, wind, and handling wet plants.",
        "Warm, humid conditions and infected seeds drive outbreaks.",
      ],
      te: [
        "Xanthomonas campestris pv. vesicatoria అనే బాక్టీరియా వల్ల వస్తుంది.",
        "వాన చినుకులు, పైనుంచి నీరు పోయడం, గాలి మరియు తడి మొక్కలను తాకడం ద్వారా వేగంగా వ్యాపిస్తుంది.",
        "వెచ్చని తేమ వాతావరణం మరియు కలుషిత విత్తనాలు వ్యాధిని పెంచుతాయి.",
      ],
    },
    immediate: {
      en: [
        "Avoid field operations when foliage is wet to prevent mechanical spread.",
        "Remove and destroy severely spotted leaves and fallen debris.",
        "Ensure clean drainage and avoid overhead sprinklers.",
      ],
      te: [
        "ఆకులు తడిగా ఉన్నప్పుడు పొలంలో పనులు చేయడం మానుకోండి.",
        "తీవ్రంగా దెబ్బతిన్న ఆకులు మరియు రాలిన అవశేషాలను తీసివేసి నాశనం చేయండి.",
        "నీరు నిల్వ లేకుండా డ్రైనేజీ సరిచేసి స్పింక్లర్లను నివారించండి.",
      ],
    },
    prevention: {
      en: [
        "Use certified disease-free seed and follow 2–3 year rotation with non-solanaceous crops.",
        "Maintain proper spacing and balanced nitrogen (excess N makes foliage succulent).",
        "Follow AESA-based IPM nursery hygiene practices (NIPHM).",
      ],
      te: [
        "ధృవీకరించబడిన వ్యాధి రహిత విత్తనాలు వాడి 2–3 ఏళ్ల పంట మార్పిడి పాటించండి.",
        "సరైన మొక్కల దూరం మరియు సమతుల్య నత్రజని ఎరువులు వేయండి.",
        "NIPHM AESA-IPM నారుమడి పరిశుభ్రత పద్ధతులను పాటించండి.",
      ],
    },
    regulatoryNote: BANNED_ANTIBIOTIC_NOTE,
    medicines: [
      {
        name: "Copper Oxychloride 50% WP",
        purpose: { en: "Protectant copper fungicide/bactericide barrier against spread.", te: "వ్యాధి వ్యాప్తిని అడ్డుకునే రక్షణ రాగి ఆధారిత మందు." },
        approvedFor: {
          en: "Chilli: Leaf spot & Fruit rot (PPQS primary label — confirm bacterial spot use locally with KVK).",
          te: "మిరప: ఆకు మచ్చ & కాయ కుళ్లు (PPQS లేబుల్ — బాక్టీరియా మచ్చకు KVK తో నిర్ధారించుకోండి).",
        },
        guidance: {
          en: "2.5 kg/ha (~1 kg/acre) in 750–1,000 L water/ha (~2.5–3.3 g/L). Apply in cool morning hours.",
          te: "హెక్టారుకు 2.5 కిలోలు (~ఎకరాకు 1 కిలో) 750–1,000 లీటర్ల నీటిలో (~2.5–3.3 గ్రా/లీ) ఉదయం వేళల్లో పిచికారీ చేయండి.",
        },
        phi: { en: "Not printed on summary list — follow product pack label.", te: "సారాంశ జాబితాలో లేదు — ప్యాకెట్ లేబుల్‌ను పాటించండి." },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (30.09.2026) & Primary Label",
      },
    ],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Green chilli pods show raised scabby spots or heavy leaf drop occurs.",
        "Before selecting any bactericide alternative to banned antibiotics.",
        "If uncertain between Bacterial Spot and Cercospora Leaf Spot.",
      ],
      te: [
        "పచ్చి మిరపకాయలపై గరుకైన మచ్చలు లేదా ఎక్కువ ఆకు రాలడం కనిపిస్తే.",
        "నిషేధిత యాంటీబయాటిక్స్‌కు ప్రత్యామ్నాయ మందు ఎంచుకునే ముందు.",
        "బాక్టీరియా మచ్చ మరియు సెర్కోస్పోరా మచ్చ మధ్య తేడా స్పష్టంగా లేనప్పుడు.",
      ],
    },
  },

  "Cercospora Leaf Spot": {
    crop: "Chilli",
    category: "fungal",
    title: { en: "Chilli Cercospora Leaf Spot (Frog-Eye Spot)", te: "మిరప సెర్కోస్పోరా ఆకు మచ్చ (కప్ప కన్ను మచ్చ)" },
    symptoms: {
      en: [
        "Circular spots with light-grey centers and dark-brown to reddish borders ('frog-eye' look).",
        "Infected leaves turn yellow and fall off early, stressing fruit production.",
        "Spots can also appear on leaf petioles, stems, and fruit stalks.",
      ],
      te: [
        "మధ్యలో లేత బూడిద రంగు మరియు చుట్టూ ముదురు గోధుమ అంచులతో గుండ్రని మచ్చలు (కప్ప కన్ను లాగా).",
        "ఆకులు పసుపుగా మారి ముందుగానే రాలిపోయి దిగుబడి తగ్గుతుంది.",
        "ఆకు తొడిమలు, కాండం మరియు కాయ తొడిమలపై కూడా మచ్చలు రావచ్చు.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Cercospora capsici.",
        "Favored by warm temperatures, heavy dew, high humidity, and monsoon rains.",
        "Persists in infected crop debris and volunteer chilli plants.",
      ],
      te: [
        "Cercospora capsici అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "వెచ్చని ఉష్ణోగ్రతలు, దట్టమైన మంచు, అధిక తేమ మరియు వర్షాకాలం అనుకూలం.",
        "పాత పంట అవశేషాలు మరియు స్వయంబు మిరప మొక్కలలో నిల్వ ఉంటుంది.",
      ],
    },
    immediate: {
      en: [
        "Remove and destroy heavily spotted older leaves and fallen leaf litter.",
        "Pick mature green/red chillies before spraying (green chilli and dry chilli have different PHI rules).",
        "Improve airflow by weeding and draining standing rainwater.",
      ],
      te: [
        "ఎక్కువ మచ్చలున్న ముదురు ఆకులు, రాలిన ఆకులను తీసివేసి నాశనం చేయండి.",
        "పిచికారీకి ముందే కోతకు వచ్చిన కాయలను కోసుకోండి (పచ్చి మిరప, ఎండు మిరపకు వేర్వేరు PHI సమయాలు ఉంటాయి).",
        "కలుపు తీసి, నీరు నిల్వ లేకుండా గాలి ప్రసరణ మెరుగుపరచండి.",
      ],
    },
    prevention: {
      en: [
        "Use healthy certified seeds and rotate chilli with non-solanaceous crops.",
        "Apply balanced nutrition based on soil test results.",
        "Follow proper spacing and clean up field residue immediately after final harvest.",
      ],
      te: [
        "ధృవీకరించబడిన ఆరోగ్యకరమైన విత్తనాలు వాడి నాన్-సోలనేషియస్ పంటలతో మార్పిడి చేయండి.",
        "మట్టి పరీక్ష ఆధారంగా సమతుల్య ఎరువులు వేయండి.",
        "సరైన దూరం పాటించి చివరి కోత తర్వాత అవశేషాలను తొలగించండి.",
      ],
    },
    medicines: [
      {
        name: "Copper Oxychloride 50% WP",
        purpose: { en: "Contact protective fungicide against chilli leaf spot.", te: "మిరప ఆకు మచ్చపై స్పర్శ రక్షణ ఫంగిసైడ్." },
        approvedFor: { en: "Chilli: Leaf spot & Fruit rot", te: "మిరప: ఆకు మచ్చ & కాయ కుళ్లు" },
        guidance: {
          en: "2.5 kg/ha (~1 kg/acre) in 750–1,000 L water/ha (~2.5–3.3 g/L). Pre-slurry before filling tank.",
          te: "హెక్టారుకు 2.5 కిలోలు (~ఎకరాకు 1 కిలో) 750–1,000 లీటర్ల నీటిలో (~2.5–3.3 గ్రా/లీ). ముందుగా పేస్ట్ చేసి కలపండి.",
        },
        phi: { en: "Follow product pack label (check green vs dry chilli PHI).", te: "ప్యాకెట్ లేబుల్‌లోని PHI పాటించండి (పచ్చి / ఎండు మిరపకు వేర్వేరుగా చూడండి)." },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (30.09.2026) & Primary Label",
      },
      {
        name: "Carbendazim 12% + Mancozeb 63% WP",
        purpose: { en: "Combined systemic + contact fungicide for leaf spot management.", te: "ఆకు మచ్చ నియంత్రణకు అంతర్వాహిక + స్పర్శ మిశ్రమ ఫంగిసైడ్." },
        approvedFor: { en: "Chilli: Leaf spot, Fruit rot & Powdery mildew (PPQS primary label)", te: "మిరప: ఆకు మచ్చ, కాయ కుళ్లు & బూడిద తెగులు (PPQS లేబుల్)" },
        guidance: {
          en: "Follow exact dose and spray interval printed on the CIB&RC-registered product label. Confirm PHI for green vs dry chilli before spraying.",
          te: "CIB&RC నమోదైన ప్యాకెట్ లేబుల్‌పై ఉన్న ఖచ్చితమైన మోతాదు మరియు పిచికారీ వ్యవధిని పాటించండి. పచ్చి/ఎండు మిరప PHI ని నిర్ధారించుకోండి.",
        },
        phi: { en: "Check registered pack label (green vs dry chilli).", te: "నమోదైన ప్యాకెట్ లేబుల్ చూడండి (పచ్చి / ఎండు మిరప)." },
        precautions: SAFETY_FUNGICIDE,
        source: "CIB&RC / PPQS Primary Package Label",
      },
    ],
    showFallbackNotice: false,
    whenExpert: {
      en: [
        "Yellowing and leaf drop spread rapidly across more than 10% of the field.",
        "Before spraying close to green chilli harvest—confirm exact PHI with an officer.",
        "If spots persist despite two properly spaced sprays (check for bacterial spot or thrips).",
      ],
      te: [
        "పొలంలో 10% కంటే ఎక్కువ మొక్కల్లో ఆకులు పసుపుగా మారి రాలిపోతుంటే.",
        "పచ్చి మిరప కోతకు దగ్గరగా ఉన్నప్పుడు—ఖచ్చితమైన PHI కోసం అధికారిని సంప్రదించండి.",
        "రెండు పిచికారీల తర్వాత కూడా మచ్చలు తగ్గకపోతే (బాక్టీరియా మచ్చ/తామర పురుగులను తనిఖీ చేయండి).",
      ],
    },
  },

  "Curl Virus": {
    crop: "Chilli",
    category: "viral",
    title: { en: "Chilli Leaf Curl Virus", te: "మిరప ఆకు ముడత వైరస్" },
    symptoms: {
      en: [
        "Small, thickened, crinkled, upward-curled leaves with pale-yellow mottling and swollen veins.",
        "Plants become severely stunted with shortened internodes and flower drop.",
        "Distinguish carefully: Yellow mites curl leaves DOWNWARD (inverted boat); Thrips curl edges UP with silvery scars.",
      ],
      te: [
        "ఆకులు చిన్నవిగా, మందంగా, ముడుచుకుని పైకి తిరిగి లేత పసుపు రంగుతో ఉబ్బిన ఈనెలను చూపుతాయి.",
        "మొక్కలు కురచగా మారి పూత రాలిపోతుంది.",
        "తేడా గమనించండి: నల్లి అయితే ఆకులు కిందికి (బోర్లా పడవలా) ముడుచుకుంటాయి; తామర పురుగులు అయితే అంచులు పైకి ముడుచుకుని వెండి రంగు గీతలు ఉంటాయి.",
      ],
    },
    causes: {
      en: [
        "Begomovirus transmitted mainly by whitefly (Bemisia tabaci).",
        "No chemical spray can cure a virus once the plant is infected.",
        "Note: In AI screening, mild curling in dense canopy shots can sometimes look like Healthy Leaf.",
      ],
      te: [
        "ప్రధానంగా తెల్లదోమ (Bemisia tabaci) ద్వారా వ్యాపించే Begomovirus.",
        "వైరస్ సోకిన తర్వాత ఏ మందు కూడా దానిని నయం చేయలేదు.",
        "గమనిక: దట్టమైన ఆకుల ఫోటోలలో తేలికపాటి ముడతను AI కొన్నిసార్లు ఆరోగ్యకరమైన ఆకుగా చూపించవచ్చు.",
      ],
    },
    immediate: {
      en: [
        "Rogue out severely stunted/curled virus plants into bags and destroy away from the field.",
        "Install yellow sticky traps for whiteflies and blue sticky traps if thrips are present.",
        "Check leaf undersides with a hand lens to rule out yellow mites or thrips BEFORE spraying.",
      ],
      te: [
        "తీవ్రంగా ముడుచుకున్న వైరస్ మొక్కలను సంచులలో పెట్టి తీసివేసి పొలానికి దూరంగా నాశనం చేయండి.",
        "తెల్లదోమ కోసం పసుపు జిగురు అట్టలు, తామర పురుగులు ఉంటే నీలం జిగురు అట్టలు పెట్టండి.",
        "మందు కొట్టే ముందు ఆకుల అడుగున భూతద్దంతో నల్లులు లేదా తామర పురుగులు ఉన్నాయో తనిఖీ చేయండి.",
      ],
    },
    prevention: {
      en: [
        "Grow chilli seedlings under 40–50 mesh insect-proof nylon net.",
        "Clear nearby alternate-host weeds before transplanting.",
        "Select leaf-curl tolerant hybrids recommended for your district/state.",
      ],
      te: [
        "మిరప నారును 40–50 మెష్ పురుగు నిరోధక నెట్ కింద పెంచండి.",
        "నాటు వేసే ముందు చుట్టుపక్కల కలుపు మొక్కలను శుభ్రపరచండి.",
        "మీ జిల్లా/రాష్ట్రానికి సిఫార్సు చేసిన ముడత తట్టుకునే హైబ్రిడ్ రకాలను ఎంచుకోండి.",
      ],
    },
    medicines: [
      {
        name: "Spiromesifen 22.9% SC (Mite / Whitefly Vector Control Only)",
        purpose: { en: "NO cure for the virus. Suppresses mites and whitefly nymphs/eggs on chilli.", te: "వైరస్‌కు మందు లేదు. మిరపపై నల్లులు మరియు తెల్లదోమ పిల్లల నియంత్రణకు మాత్రమే." },
        approvedFor: { en: "Chilli: Mites / Whitefly (PPQS MUP — vector control only)", te: "మిరప: నల్లులు / తెల్లదోమ (వాహక నియంత్రణ మాత్రమే — PPQS MUP)" },
        guidance: {
          en: "400 ml/ha (~160 ml/acre). Does NOT control thrips or cure viral infection. Spray undersides thoroughly.",
          te: "హెక్టారుకు 400 మి.లీ (~ఎకరాకు 160 మి.లీ). ఇది తామర పురుగులను లేదా వైరస్‌ను నయం చేయదు. ఆకుల అడుగు భాగాన్ని బాగా తడపండి.",
        },
        phi: { en: "7 days", te: "7 రోజులు" },
        precautions: SAFETY_PEST,
        source: "CIB&RC / PPQS Major Uses of Insecticides/Acaricides (2026)",
      },
    ],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Unsure whether curling is Virus (no cure), Yellow Mite (downward curl), or Thrips (upward silver scars).",
        "More than 5–10% of young plants show curling shortly after transplanting.",
        "For district-specific tolerant chilli hybrids and vector-rotation advice.",
      ],
      te: [
        "ముడత వైరస్ వల్లనా, పసుపు నల్లి వల్లనా లేక తామర పురుగుల వల్లనా స్పష్టంగా తెలియకపోతే.",
        "నాటిన వెంటనే 5–10% కంటే ఎక్కువ మొక్కల్లో ముడతలు కనిపిస్తే.",
        "మీ జిల్లాకు తగిన ముడత తట్టుకునే రకాలు మరియు పురుగుమందుల మార్పిడి సలహా కోసం.",
      ],
    },
  },

  "Healthy Leaf": {
    crop: "Chilli",
    category: "healthy",
    title: { en: "Healthy Chilli Leaf", te: "ఆరోగ్యకరమైన మిరప ఆకు" },
    symptoms: {
      en: [
        "Smooth, deep-green foliage with no leaf spots, white powdery coating, or yellowing.",
        "Normal flat leaf shape without curling, bronzing, or vein swelling.",
      ],
      te: [
        "మచ్చలు, తెల్ల బూడిద లేదా పసుపు రంగు లేకుండా నునుపైన ముదురు ఆకుపచ్చ ఆకులు.",
        "ముడతలు, రాగి రంగు లేదా ఉబ్బిన ఈనెలు లేకుండా సాధారణ ఆకు ఆకారం.",
      ],
    },
    causes: {
      en: [
        "No obvious disease symptoms detected on this chilli leaf.",
        "Note: Always inspect multiple shoots—early curling or underside mites can be missed in a single photo.",
      ],
      te: [
        "ఈ మిరప ఆకులో స్పష్టమైన వ్యాధి లక్షణాలు కనిపించలేదు.",
        "గమనిక: ఒకే ఫోటోలో ప్రారంభ ముడత లేదా ఆకుల అడుగున ఉన్న నల్లులు కనిపించకపోవచ్చు.",
      ],
    },
    immediate: {
      en: [
        "No pesticide or fungicide spray is needed for healthy leaves.",
        "Scout young shoot tips and leaf undersides weekly for thrips, mites, and whiteflies.",
      ],
      te: [
        "ఆరోగ్యకరమైన ఆకులకు ఎటువంటి పురుగుమందు లేదా ఫంగిసైడ్ అవసరం లేదు.",
        "వారానికోసారి లేత చిగుర్లు, ఆకుల అడుగున తామర పురుగులు, నల్లులు, తెల్లదోమలను తనిఖీ చేయండి.",
      ],
    },
    prevention: {
      en: [
        "Follow soil-test-based balanced NPK and micronutrient management.",
        "Maintain clean bunds, drip irrigation, and sticky traps for early pest warning.",
        "Avoid unnecessary blanket spraying to preserve beneficial natural enemies.",
      ],
      te: [
        "మట్టి పరీక్ష ఆధారంగా సమతుల్య NPK మరియు సూక్ష్మపోషకాలు అందించండి.",
        "శుభ్రమైన గట్లు, డ్రిప్ నీటిపారుదల మరియు ముందస్తు పర్యవేక్షణ కోసం జిగురు అట్టలు వాడండి.",
        "మిత్రపురుగులను రక్షించేందుకు అనవసర పిచికారీలు చేయవద్దు.",
      ],
    },
    medicines: [],
    showFallbackNotice: false,
    healthyNote: {
      en: "No treatment needed. Check several plants in different corners of your chilli plot before making any spraying decision.",
      te: "ఎటువంటి మందు అవసరం లేదు. ఏదైనా పిచికారీ నిర్ణయం తీసుకునే ముందు పొలం అన్ని మూలల్లోని మొక్కలను పరిశీలించండి.",
    },
    whenExpert: {
      en: [
        "If young shoots begin curling, yellowing, or showing white dusty patches elsewhere in the field.",
        "For seasonal Soil Health Card fertilizer planning.",
      ],
      te: [
        "పొలంలో ఇతర చోట్ల లేత చిగుర్లు ముడుచుకోవడం, పసుపు రంగు లేదా తెల్ల మచ్చలు కనిపిస్తే.",
        "సీజన్ వారీగా సాయిల్ హెల్త్ కార్డ్ ఎరువుల ప్రణాళిక కోసం.",
      ],
    },
  },

  "Nutrition Deficiency": {
    crop: "Chilli",
    category: "nutrient",
    title: { en: "Chilli Nutrition Deficiency", te: "మిరప పోషక లోపం" },
    symptoms: {
      en: [
        "Yellowing between leaf veins (interveinal chlorosis) while veins may stay green.",
        "Pale, washed-out older or younger leaves depending on the missing nutrient.",
        "Reduced vigor, weak flowering, and smaller pods when prolonged.",
      ],
      te: [
        "ఈనెలు ఆకుపచ్చగానే ఉండి వాటి మధ్య భాగం పసుపు రంగులోకి మారుతుంది.",
        "లోపించిన పోషకాన్ని బట్టి ముదురు లేదా లేత ఆకులు పాలిపోయినట్లుగా కనిపిస్తాయి.",
        "దీర్ఘకాలం ఉంటే మొక్క బలహీనపడి పూత, కాయ పరిమాణం తగ్గుతుంది.",
      ],
    },
    causes: {
      en: [
        "Insufficient nitrogen, iron, magnesium, zinc, or calcium—or poor root uptake due to waterlogging/soil pH.",
        "Over-watering, compacted soil, or root damage can mimic nutrient deficiency.",
        "Note: Dusty or white-coated nutrient-deficient leaves can sometimes be confused with White spot / powdery mildew.",
      ],
      te: [
        "నత్రజని, ఇనుము, మెగ్నీషియం, జింక్ లేదా కాల్షియం లోపం—లేదా నీరు నిలిచి/మట్టి pH వల్ల వేర్లు గ్రహించలేకపోవడం.",
        "అధిక నీరు, గట్టి మట్టి లేదా వేరు నష్టం కూడా పోషక లోపంలా కనిపించవచ్చు.",
        "గమనిక: దుమ్ము/తెల్ల పొర ఉన్న ఆకులు కొన్నిసార్లు వైట్ స్పాట్ లేదా బూడిద తెగులులా కనిపించవచ్చు.",
      ],
    },
    immediate: {
      en: [
        "Do NOT spray fungicides or insecticides for nutrient deficiency—check roots and soil moisture first.",
        "Get a soil test / Soil Health Card check to identify the exact missing nutrient before applying fertilizers.",
        "Improve drainage if soil is soggy and avoid over-dosing single fertilizers.",
      ],
      te: [
        "పోషక లోపానికి ఫంగిసైడ్లు లేదా పురుగుమందులు పిచికారీ చేయవద్దు—ముందుగా వేర్లు మరియు మట్టి తేమను తనిఖీ చేయండి.",
        "సరైన పోషకాన్ని గుర్తించడానికి ఎరువులు వేసే ముందు మట్టి పరీక్ష / సాయిల్ హెల్త్ కార్డ్ చేయించుకోండి.",
        "నీరు నిల్వ ఉంటే డ్రైనేజీ సరిచేసి, ఒకే ఎరువును అధికంగా వేయడం మానుకోండి.",
      ],
    },
    prevention: {
      en: [
        "Incorporate well-decomposed FYM/compost and biofertilizers before transplanting.",
        "Split fertilizer applications across growth stages per soil-test recommendation.",
        "Maintain balanced soil pH and steady drip irrigation moisture.",
      ],
      te: [
        "నాటుకు ముందు బాగా కుళ్లిన పశువుల ఎరువు/కంపోస్ట్ మరియు జీవ ఎరువులు వేయండి.",
        "మట్టి పరీక్ష సిఫార్సు ప్రకారం వివిధ పెరుగుదల దశలలో విడతల వారీగా ఎరువులు వేయండి.",
        "సరైన మట్టి pH మరియు డ్రిప్ ద్వారా సమతుల్య తేమను కొనసాగించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "An image cannot tell which exact nutrient (Fe, Mg, Zn, N, or Ca) is deficient—soil or leaf testing is required.",
        "If yellowing occurs together with white dusty spots, curling, or root wilting.",
      ],
      te: [
        "ఏ నిర్దిష్ట పోషకం (Fe, Mg, Zn, N, Ca) తక్కువగా ఉందో ఫోటో ద్వారా ఖచ్చితంగా చెప్పలేము—మట్టి పరీక్ష అవసరం.",
        "పసుపు రంగుతో పాటు తెల్ల మచ్చలు, ముడతలు లేదా వేరు కుళ్లు కూడా కనిపిస్తే.",
      ],
    },
  },

  "White spot": {
    crop: "Chilli",
    category: "fungal",
    title: { en: "Chilli White Spot (Check for Powdery Mildew)", te: "మిరప తెల్ల మచ్చ (బూడిద తెగులు నిర్ధారించుకోండి)" },
    symptoms: {
      en: [
        "White powdery patches or pale-white spotted coating on leaves (often resembling chilli powdery mildew).",
        "Upper surface may turn yellow directly above powdery patches on the underside.",
        "Heavy infection causes premature leaf drop and stunted fruit development.",
      ],
      te: [
        "ఆకులపై తెల్లటి బూడిద వంటి మచ్చలు లేదా తెల్లటి పూత (తరచుగా బూడిద తెగులును పోలి ఉంటుంది).",
        "అడుగున బూడిద మచ్చలున్న చోట ఆకు పైభాగం పసుపుగా మారుతుంది.",
        "తీవ్రమైతే ఆకులు ముందుగానే రాలిపోయి కాయల పెరుగుదల తగ్గుతుంది.",
      ],
    },
    causes: {
      en: [
        "White patches on chilli are commonly caused by powdery mildew fungus (Leveillula taurica), though dust/spray residue or physiological spots can look similar.",
        "Warm days with cool dry/humid nights and poor airflow favor powdery mildew spread.",
        "Always confirm whether patches wipe off as fungal powder before spraying.",
      ],
      te: [
        "మిరపపై తెల్లటి మచ్చలు సాధారణంగా బూడిద తెగులు శిలీంధ్రం (Leveillula taurica) వల్ల వస్తాయి; అయితే దుమ్ము లేదా మందు అవశేషాలు కూడా ఇలాగే కనిపించవచ్చు.",
        "వెచ్చని పగళ్లు, చల్లని రాత్రులు మరియు గాలి ప్రసరణ లేకపోవడం బూడిద తెగులుకు అనుకూలం.",
        "మందు కొట్టే ముందు అది నిజంగా బూడిద తెగులు పొడా కాదా చేతితో తుడిచి నిర్ధారించుకోండి.",
      ],
    },
    immediate: {
      en: [
        "Gently check leaf undersides to confirm white powdery fungal growth vs harmless dust/spray residue.",
        "Remove severely coated leaves and improve air circulation around plants.",
        "Confirm exact diagnosis before choosing a powdery mildew fungicide.",
      ],
      te: [
        "ఇది సాధారణ దుమ్మా లేక బూడిద తెగులా అని ఆకుల అడుగు భాగాన్ని పరిశీలించి నిర్ధారించుకోండి.",
        "ఎక్కువగా దెబ్బతిన్న ఆకులను తొలగించి మొక్కల చుట్టూ గాలి ప్రసరణ పెంచండి.",
        "బూడిద తెగులు ఫంగిసైడ్ వాడే ముందు వ్యాధిని నిర్ధారించుకోండి.",
      ],
    },
    prevention: {
      en: [
        "Maintain proper plant spacing and avoid dense overlapping canopies.",
        "Avoid excess nitrogen fertilization and clear crop debris post-harvest.",
        "Scout regularly during cool, dry, breezy weather.",
      ],
      te: [
        "సరైన మొక్కల దూరం పాటించి దట్టమైన గుంపులను నివారించండి.",
        "అధిక నత్రజని ఎరువులను నివారించి పంట తర్వాత అవశేషాలను తొలగించండి.",
        "చల్లని, పొడి వాతావరణంలో క్రమం తప్పకుండా పొలాన్ని పరిశీలించండి.",
      ],
    },
    regulatoryNote: {
      en: "Confirmation required: Do NOT apply powdery mildew fungicides for 'White spot' based on this photo alone. White coating can be powdery mildew, harmless dust, spray residue, or nutrient deficiency—have an agricultural officer confirm the disease in the field first.",
      te: "నిర్ధారణ అవసరం: ఈ ఫోటో ఆధారంగా మాత్రమే 'వైట్ స్పాట్' కోసం బూడిద తెగులు మందులు పిచికారీ చేయవద్దు. తెల్ల పూత అనేది బూడిద తెగులు, సాధారణ దుమ్ము, మందు అవశేషం లేదా పోషక లోపం కావచ్చు—ముందుగా పొలంలో వ్యవసాయ అధికారితో నిర్ధారించుకోండి.",
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Dataset label 'White spot' can resemble powdery mildew, dusty nutrition deficiency, or spray residue—confirm locally before spraying.",
        "If white coating persists or leaves drop heavily after treatment.",
      ],
      te: [
        "'వైట్ స్పాట్' అనేది బూడిద తెగులు, దుమ్ము ఉన్న పోషక లోపం లేదా మందు అవశేషంలా కనిపించవచ్చు—పిచికారీకి ముందు నిర్ధారించుకోండి.",
        "చికిత్స తర్వాత కూడా తెల్ల పూత తగ్గకపోతే లేదా ఆకులు ఎక్కువగా రాలిపోతుంటే.",
      ],
    },
  },

  // ==================== RICE (8 CLASSES) ====================
  "Bacterial Leaf Blight": {
    crop: "Rice",
    category: "bacterial",
    title: { en: "Rice Bacterial Leaf Blight (BLB)", te: "వరి బాక్టీరియా ఆకు ఎండు తెగులు (BLB)" },
    symptoms: {
      en: [
        "Wavy yellowish-white or golden-yellow streaks along leaf margins starting from the tip.",
        "Infected leaves dry out and curl inward; severely affected fields look burnt.",
        "Milky/opaque bacterial ooze droplets may be visible on young lesions early in the morning.",
      ],
      te: [
        "ఆకు చివరి నుండి అంచుల వెంబడి అలల వంటి పసుపు-తెలుపు లేదా బంగారు పసుపు చారలు.",
        "ఆకులు ఎండిపోయి ముడుచుకుంటాయి; తీవ్రమైతే పొలం కాలిపోయినట్లుగా కనిపిస్తుంది.",
        "ఉదయం వేళల్లో లేత మచ్చలపై పాల వంటి బాక్టీరియా ద్రవం బిందువులుగా కనిపించవచ్చు.",
      ],
    },
    causes: {
      en: [
        "Caused by the bacterium Xanthomonas oryzae pv. oryzae — fungicides do NOT work against BLB!",
        "Triggered by excess urea/nitrogen, deep stagnant water, typhoons/heavy wind-rain, and leaf injuries.",
        "Spread quickly via irrigation water flowing between plots.",
      ],
      te: [
        "Xanthomonas oryzae pv. oryzae అనే బాక్టీరియా వల్ల వస్తుంది — ఫంగిసైడ్లు దీనిపై పనిచేయవు!",
        "అధిక యూరియా/నత్రజని, లోతైన నిల్వ నీరు, బలమైన గాలివాన మరియు ఆకు గాయాలు కారణమవుతాయి.",
        "ఒక మడి నుండి మరొక మడికి పారే నీటి ద్వారా వేగంగా వ్యాపిస్తుంది.",
      ],
    },
    immediate: {
      en: [
        "Drain excess standing water from infected paddy fields immediately and stop field-to-field water flow.",
        "Halt all nitrogen (urea) top-dressing right away until the outbreak stabilizes.",
        "Do NOT spray fungal chemicals (e.g., Tricyclazole/Azoxystrobin) on confirmed BLB.",
      ],
      te: [
        "సోకిన మడుల నుండి అదనపు నిల్వ నీటిని వెంటనే బయటకు పంపి ఇతర మడులకు నీరు పారకుండా ఆపండి.",
        "వ్యాధి తగ్గే వరకు యూరియా/నత్రజని ఎరువులను వెంటనే నిలిపివేయండి.",
        "నిర్ధారించబడిన BLB పై ఫంగిసైడ్లు (ట్రైసైక్లాజోల్/అజాక్సిస్ట్రోబిన్) పిచికారీ చేయవద్దు.",
      ],
    },
    prevention: {
      en: [
        "Grow BLB-resistant/tolerant ICAR-released rice varieties suited to your region.",
        "Use Leaf Colour Chart (LCC) for split urea dosing and apply balanced potash.",
        "Treat seeds with bio-fungicide Pseudomonas fluorescens before sowing and remove bund weeds.",
      ],
      te: [
        "మీ ప్రాంతానికి అనుకూలమైన ICAR విడుదల చేసిన BLB తట్టుకునే వరి రకాలు నాటండి.",
        "యూరియాను విడతల వారీగా (LCC ప్రకారం) వేసి సమతుల్య పొటాష్ అందించండి.",
        "విత్తనానికి Pseudomonas fluorescens జీవ మందు శుద్ధి చేసి గట్లపై కలుపు తొలగించండి.",
      ],
    },
    regulatoryNote: BANNED_ANTIBIOTIC_NOTE,
    medicines: [
      {
        name: "Copper Hydroxide 53.8% DF",
        purpose: { en: "CIB&RC-approved copper protectant for paddy BLB (note: NOT an antibiotic).", te: "వరి BLB కోసం CIB&RC ఆమోదించిన రాగి రక్షణ మందు (యాంటీబయాటిక్ కాదు)." },
        approvedFor: { en: "Paddy (Rice): Bacterial Leaf Blight & False Smut", te: "వరి: బాక్టీరియా ఆకు ఎండు తెగులు & మానిపండు తెగులు" },
        guidance: {
          en: "1.5 kg/ha (~600 g/acre) per PPQS schedule. Verify local water volume and current label instructions before spraying.",
          te: "PPQS జాబితా ప్రకారం హెక్టారుకు 1.5 కిలోలు (~ఎకరాకు 600 గ్రా). పిచికారీకి ముందు లేబుల్‌ను పరిశీలించండి.",
        },
        phi: { en: "10 days", te: "10 రోజులు" },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (30.09.2026)",
      },
      {
        name: "Copper Sulphate Pentahydrate 6% SC",
        purpose: { en: "Registered liquid copper formulation (NEVER spray raw blue crystals!).", te: "నమోదైన ద్రవ రాగి మందు (విడిగా దొరికే నీలి మైలుతుత్తం స్ఫటికాలు ఎప్పుడూ పిచికారీ చేయవద్దు!)." },
        approvedFor: { en: "Paddy (Rice): Bacterial Leaf Blight", te: "వరి: బాక్టీరియా ఆకు ఎండు తెగులు" },
        guidance: { en: "1 L/ha (~400 ml/acre) as per PPQS label.", te: "PPQS లేబుల్ ప్రకారం హెక్టారుకు 1 లీటరు (~ఎకరాకు 400 మి.లీ)." },
        phi: { en: "21 days", te: "21 రోజులు" },
        precautions: SAFETY_COPPER,
        source: "CIB&RC / PPQS Major Uses of Fungicides (30.09.2026)",
      },
      {
        name: "Pseudomonas fluorescens (Bio-Fungicide)",
        purpose: { en: "Preventive biological seed treatment against paddy BLB.", te: "వరి BLB నివారణకు జీవ విత్తన శుద్ధి." },
        approvedFor: { en: "Paddy (Rice): Bacterial Leaf Blight (seed treatment)", te: "వరి: బాక్టీరియా ఆకు ఎండు తెగులు (విత్తన శుద్ధి)" },
        guidance: {
          en: "10 g/kg seed treatment before sowing (never mix bio-agents directly with chemical fungicides).",
          te: "కిలో విత్తనానికి 10 గ్రాముల చొప్పున విత్తన శుద్ధి చేయండి (రసాయన ఫంగిసైడ్లతో కలిపి వాడవద్దు).",
        },
        phi: { en: "Not applicable (seed treatment)", te: "వర్తించదు (విత్తన శుద్ధి)" },
        precautions: {
          en: "Store in a cool, dry place; check CFU count and expiry on registered label.",
          te: "చల్లని, పొడి ప్రదేశంలో నిల్వ చేయండి; లేబుల్‌పై CFU మరియు గడువు తేదీని చూడండి.",
        },
        source: "CIB&RC / PPQS Major Uses of Bio-Fungicides (30.09.2026)",
      },
    ],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Note: BLB is the hardest Rice class in AI screening (65.4% test recall; often confused with Leaf Blast, Leaf scald, or Narrow Brown Leaf Spot)—confirm bacterial ooze in the field!",
        "Leaf tips turn wavy yellow-white across large patches after heavy wind or rain.",
        "To confirm locally recommended BLB management without banned antibiotics.",
      ],
      te: [
        "గమనిక: AI పరీక్షలో BLB (65.4% recall) కొన్నిసార్లు లీఫ్ బ్లాస్ట్, లీఫ్ స్కాల్డ్ లేదా నారో బ్రౌన్ లీఫ్ స్పాట్‌గా కనిపించవచ్చు—పొలంలో బాక్టీరియా ద్రవాన్ని తప్పక పరిశీలించండి!",
        "బలమైన గాలివాన తర్వాత పెద్ద భాగాల్లో ఆకుల చివర్లు పసుపు-తెలుపుగా మారుతుంటే.",
        "నిషేధిత యాంటీబయాటిక్స్ లేకుండా స్థానికంగా ఆమోదించిన చికిత్స కోసం.",
      ],
    },
  },

  "Brown Spot": {
    crop: "Rice",
    category: "fungal",
    title: { en: "Rice Brown Spot", te: "వరి గోధుమ రంగు మచ్చల తెగులు (బ్రౌన్ స్పాట్)" },
    symptoms: {
      en: [
        "Circular to oval dark-brown spots with light-brown/grey centers (sesame-seed shape) on leaves.",
        "Severe spots coalesce, causing leaves to dry up and reducing grain filling.",
        "Discolored dark-brown spots can also appear on glumes/grains.",
      ],
      te: [
        "ఆకులపై నువ్వుల గింజ ఆకారంలో మధ్యలో బూడిద/లేత గోధుమ రంగుతో కూడిన ముదురు గోధుమ మచ్చలు.",
        "మచ్చలు ఎక్కువై కలిస్తే ఆకులు ఎండిపోయి గింజలు సరిగ్గా నిండవు.",
        "గింజలపై కూడా ముదురు గోధుమ మచ్చలు ఏర్పడవచ్చు.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Bipolaris oryzae.",
        "Strongly linked to nutrient-poor or potassium/zinc-deficient soils and water stress (especially direct-seeded rice).",
        "Warm, humid conditions and infected seed promote disease.",
      ],
      te: [
        "Bipolaris oryzae అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "సారం తక్కువ మట్టి, పొటాష్/జింక్ లోపం మరియు నీటి ఎద్దడి (ముఖ్యంగా నేరుగా విత్తిన వరిలో) ఉన్నప్పుడు ఎక్కువగా వస్తుంది.",
        "వెచ్చని తేమ వాతావరణం మరియు వ్యాధిగ్రస్త విత్తనాలు కారణమవుతాయి.",
      ],
    },
    immediate: {
      en: [
        "Correct obvious soil stress: avoid drought stress and review potash/zinc levels via Soil Health Card.",
        "Avoid excess nitrogen top-dressing during active spotting.",
        "Collect field samples carefully before choosing a foliar fungicide.",
      ],
      te: [
        "నీటి ఎద్దడి రాకుండా చూసుకుని, సాయిల్ హెల్త్ కార్డ్ ద్వారా పొటాష్/జింక్ లోపాన్ని సరిచేయండి.",
        "మచ్చలు ఎక్కువగా ఉన్నప్పుడు అధిక యూరియా వేయడం మానుకోండి.",
        "పిచికారీ మందు ఎంచుకునే ముందు మచ్చలను సరిగ్గా నిర్ధారించుకోండి.",
      ],
    },
    prevention: {
      en: [
        "Use clean, healthy, salt-water-sorted seeds and treat seed before sowing.",
        "Incorporate organic manure/compost and balanced NPK + zinc sulphate based on soil test.",
        "Remove stubbles and grassy weeds around bunds after harvest.",
      ],
      te: [
        "శుభ్రమైన, ఆరోగ్యకరమైన విత్తనాలు వాడి నాటుకు ముందు విత్తన శుద్ధి చేయండి.",
        "మట్టి పరీక్ష ఆధారంగా సేంద్రియ ఎరువు మరియు సమతుల్య NPK + జింక్ సల్ఫేట్ వేయండి.",
        "కోత తర్వాత మోడులు, గట్లపై కలుపును తొలగించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Spots spread rapidly from leaves onto emerging panicles/grains.",
        "Soil deficiency (zinc/potash/silicon) is suspected alongside spotting.",
        "To obtain a locally approved CIB&RC foliar fungicide and exact dose for Brown Spot.",
      ],
      te: [
        "మచ్చలు ఆకుల నుండి వెన్నులు/గింజలపైకి వేగంగా వ్యాపిస్తుంటే.",
        "మచ్చలతో పాటు జింక్/పొటాష్ పోషక లోపం అనుమానం ఉంటే.",
        "స్థానికంగా ఆమోదించబడిన బ్రౌన్ స్పాట్ ఫంగిసైడ్ మరియు ఖచ్చితమైన మోతాదు కోసం.",
      ],
    },
  },

  "Healthy Rice Leaf": {
    crop: "Rice",
    category: "healthy",
    title: { en: "Healthy Rice Leaf", te: "ఆరోగ్యకరమైన వరి ఆకు" },
    symptoms: {
      en: [
        "Uniform green blade without spindle spots, brown blotches, wavy yellow margins, or white scraping streaks.",
        "Strong upright leaves with healthy tillering.",
      ],
      te: [
        "కండె ఆకారపు మచ్చలు, గోధుమ మచ్చలు, పసుపు అంచులు లేదా తెల్ల గీతలు లేకుండా సమాన ఆకుపచ్చ రంగు.",
        "ఆరోగ్యకరమైన పిలకలతో నిటారుగా ఉండే ఆకులు.",
      ],
    },
    causes: {
      en: [
        "No obvious disease or pest damage detected on this leaf image.",
        "Always check lower waterline leaf sheaths for hidden Sheath Blight or Brown Planthoppers.",
      ],
      te: [
        "ఈ ఆకు ఫోటోలో స్పష్టమైన వ్యాధి లేదా పురుగు నష్టం కనిపించలేదు.",
        "కాండం మొదళ్ల వద్ద షీత్ బ్లైట్ లేదా దోమపోటు (BPH) లేకుండా తరచూ పరిశీలించండి.",
      ],
    },
    immediate: {
      en: [
        "No chemical spray is required for healthy rice leaves.",
        "Continue weekly field walks inspecting both upper leaves and lower stem bases.",
      ],
      te: [
        "ఆరోగ్యకరమైన వరి ఆకులకు ఎటువంటి మందు పిచికారీ చేయాల్సిన అవసరం లేదు.",
        "వారానికోసారి పై ఆకులు మరియు క్రింది కాండం మొదళ్లను పరిశీలిస్తూ ఉండండి.",
      ],
    },
    prevention: {
      en: [
        "Use Leaf Colour Chart (LCC) for split urea application and apply balanced potash.",
        "Leave alleyways (empty row every 2 m) during transplanting for airflow.",
        "Practice alternate wetting and drying instead of continuous deep stagnation.",
      ],
      te: [
        "లీఫ్ కలర్ చార్ట్ (LCC) ప్రకారం యూరియాను విడతల వారీగా వేసి సమతుల్య పొటాష్ అందించండి.",
        "గాలి ప్రసరణకు ప్రతి 2 మీటర్లకు ఒక కాలిబాట (అల్లీవే) వదలండి.",
        "నిరంతరం లోతుగా నీరు నిల్వ ఉంచకుండా తడి-పొడి నీటిపారుదల పాటించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: false,
    healthyNote: {
      en: "No treatment needed. Inspect waterline stems and emerging panicles weekly—avoid unnecessary sprays to protect natural predators.",
      te: "ఎటువంటి మందు అవసరం లేదు. నీటి మట్టం వద్ద కాండం మొదళ్లను, వెన్నులను వారానికోసారి పరిశీలించండి—మిత్రపురుగుల రక్షణకు అనవసర పిచికారీలు వద్దు.",
    },
    whenExpert: {
      en: [
        "If golden burnt patches, spindle leaf spots, or white papery streaks appear in parts of the field.",
        "Before preventive boot-stage spraying during cloudy/monsoon weather.",
      ],
      te: [
        "పొలంలో ఎక్కడైనా ఎండిపోయిన మచ్చలు, కండె మచ్చలు లేదా తెల్ల గీతలు కనిపిస్తే.",
        "మేఘావృత వర్షాకాలంలో ముందస్తు పిచికారీకి ముందు.",
      ],
    },
  },

  "Leaf Blast": {
    crop: "Rice",
    category: "fungal",
    title: { en: "Rice Leaf Blast", te: "వరి అగ్గి తెగులు (లీఫ్ బ్లాస్ట్)" },
    symptoms: {
      en: [
        "Diamond- or spindle-shaped lesions with greyish-white centers and dark-brown borders.",
        "Lesions merge in severe outbreaks, causing leaves to dry up completely.",
        "Can progress to dangerous Neck/Panicle Blast causing empty chaffy grains.",
      ],
      te: [
        "మధ్యలో బూడిద-తెలుపు రంగు మరియు చుట్టూ ముదురు గోధుమ అంచులతో కండె/డైమండ్ ఆకారపు మచ్చలు.",
        "తీవ్రమైతే మచ్చలు కలిసిపోయి ఆకులు పూర్తిగా ఎండిపోతాయి.",
        "ఇది వెన్ను మెడకు వ్యాపించి (మెడ విరుపు తెగులు) గింజలు తాలుగా మారతాయి.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Magnaporthe oryzae (formerly M. grisea).",
        "Favored by cool nights, misty/cloudy weather, >10 hours leaf wetness, and excessive nitrogen.",
        "More severe in upland, aerobic, and dense irrigated plots.",
      ],
      te: [
        "Magnaporthe oryzae అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "చల్లని రాత్రులు, పొగమంచు, మేఘావృత వాతావరణం, 10 గంటలకు పైగా ఆకు తడిగా ఉండటం మరియు అధిక యూరియా.",
        "దట్టమైన నాటు మరియు మెట్ట/ఏరోబిక్ వరిలో తీవ్రంగా ఉంటుంది.",
      ],
    },
    immediate: {
      en: [
        "Stop excess urea/nitrogen top-dressing immediately when spindle spots appear.",
        "Keep shallow standing water balanced (avoid drought stress in upland rice).",
        "Do NOT delay approved blast protection if weather turns cloudy/misty at booting stage.",
      ],
      te: [
        "కండె ఆకారపు మచ్చలు కనిపించగానే అధిక యూరియా వేయడం వెంటనే ఆపండి.",
        "వరిలో నీటి ఎద్దడి లేకుండా పలుచగా నీరు నిర్వహించండి.",
        "పొట్ట దశలో మేఘావృత/పొగమంచు వాతావరణం ఉంటే ఆమోదించబడిన రక్షణ పిచికారీని ఆలస్యం చేయవద్దు.",
      ],
    },
    prevention: {
      en: [
        "Treat paddy seed before sowing and plant blast-tolerant varieties recommended locally.",
        "Split nitrogen using Leaf Colour Chart (LCC) and balance potash.",
        "Remove grassy weeds from bunds and avoid overly dense planting.",
      ],
      te: [
        "విత్తుకు ముందు విత్తన శుద్ధి చేసి స్థానికంగా సిఫార్సు చేసిన తట్టుకునే రకాలు నాటండి.",
        "LCC ప్రకారం నత్రజనిని విడతల వారీగా వేసి పొటాష్ సమతుల్యం చేయండి.",
        "గట్లపై గడ్డి కలుపును తొలగించి దట్టమైన నాటును నివారించండి.",
      ],
    },
    medicines: [
      {
        name: "Tricyclazole 75% WP",
        purpose: { en: "Standard preventive blast fungicide (best before or at initial spindle spots / heading).", te: "అగ్గి తెగులు నివారణ ప్రధాన ఫంగిసైడ్ (ప్రారంభ దశలో / పొట్ట దశలో ఉత్తమం)." },
        approvedFor: { en: "Paddy (Rice): Blast (seed treatment & foliar spray)", te: "వరి: అగ్గి తెగులు (విత్తన శుద్ధి & పిచికారీ)" },
        guidance: {
          en: "Seed treatment: 2 g/kg seed (wet soak). Foliar spray: ~0.6 g/L (~300–400 g/ha per label). Per DPPQS SOP, stop spraying at least 40 days before harvest to avoid grain residues.",
          te: "విత్తన శుద్ధి: కిలోకు 2 గ్రా. పిచికారీ: లీటరుకు ~0.6 గ్రా (లేబుల్ ప్రకారం హెక్టారుకు ~300–400 గ్రా). DPPQS నిబంధన ప్రకారం కోతకు కనీసం 40 రోజుల ముందే ఆపండి.",
        },
        phi: { en: "Minimum 40 days before harvest (DPPQS Residue SOP)", te: "కోతకు కనీసం 40 రోజులు ముందు (DPPQS SOP)" },
        precautions: SAFETY_FUNGICIDE,
        source: "DPPQS SOP for Tricyclazole, TNAU & ICAR-IIRR",
      },
      {
        name: "Carbendazim 12% + Mancozeb 63% WP",
        purpose: { en: "Combined systemic + contact fungicide option for rotation.", te: "మార్పిడి పిచికారీకి అంతర్వాహిక + స్పర్శ మిశ్రమ ఫంగిసైడ్." },
        approvedFor: { en: "Paddy (Rice): Blast (PPQS primary package label)", te: "వరి: అగ్గి తెగులు (PPQS ప్రాథమిక లేబుల్)" },
        guidance: {
          en: "Follow exact dose and water volume printed on the CIB&RC-registered pack label; alternate fungicide groups between sprays.",
          te: "CIB&RC నమోదైన ప్యాకెట్ లేబుల్‌పై ఉన్న ఖచ్చితమైన మోతాదును పాటించండి; ఇతర గ్రూపులతో మార్చి వాడండి.",
        },
        phi: { en: "Follow registered pack label.", te: "ప్యాకెట్ లేబుల్‌లోని PHI పాటించండి." },
        precautions: SAFETY_FUNGICIDE,
        source: "CIB&RC / PPQS Primary Package Label",
      },
    ],
    showFallbackNotice: false,
    whenExpert: {
      en: [
        "Lesions appear on nodes or panicle necks (Neck Blast) — act urgently!",
        "For export/Basmati rice crops to strictly confirm residue-safe Tricyclazole harvest cutoff dates.",
        "If unsure whether spots are Leaf Blast or Bacterial Leaf Blight.",
      ],
      te: [
        "కణుపులు లేదా వెన్ను మెడపై మచ్చలు (మెడ విరుపు తెగులు) కనిపిస్తే వెంటనే సంప్రదించండి!",
        "ఎగుమతి/బాస్మతి వరిలో అవశేషాల రక్షణ గడువులను నిర్ధారించుకోవడానికి.",
        "అవి లీఫ్ బ్లాస్ట్ లేక BLB మచ్చలా స్పష్టంగా తెలియకపోతే.",
      ],
    },
  },

  "Leaf scald": {
    crop: "Rice",
    category: "fungal",
    title: { en: "Rice Leaf Scald", te: "వరి లీఫ్ స్కాల్డ్ (ఆకు కాలిపోయిన మచ్చ)" },
    symptoms: {
      en: [
        "Alternating pale-tan and dark-brown zoned bands (chevron/banded pattern) starting from leaf tips.",
        "Tip edges dry out giving leaves a scalded or burnt appearance.",
        "Severe infection lowers photosynthetic area and can cause partial grain sterility.",
      ],
      te: [
        "ఆకు చివర్ల నుండి లేత గోధుమ మరియు ముదురు గోధుమ రంగు చారల (బ్యాండెడ్/జోన్డ్) నమూనా.",
        "ఆకు అంచులు ఎండిపోయి వేడినీళ్లతో కాలినట్లు కనిపిస్తాయి.",
        "తీవ్రమైతే ఆకుల పచ్చదనం తగ్గి గింజలు సరిగ్గా పట్టవు.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Microdochium oryzae (syn. Gerlachia oryzae).",
        "Favored by high humidity, frequent rain, close planting, and high nitrogen fertilizer.",
        "Seed-borne and survives on infected paddy straw/stubble.",
      ],
      te: [
        "Microdochium oryzae అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "అధిక తేమ, తరచుగా వర్షాలు, దట్టమైన నాటు మరియు అధిక నత్రజని ఎరువులు కారణమవుతాయి.",
        "విత్తనాల ద్వారా మరియు పాత వరి గడ్డి/మోడులలో నిల్వ ఉంటుంది.",
      ],
    },
    immediate: {
      en: [
        "Avoid excess nitrogen top-dressing and drain stagnant deep water intermittently.",
        "Distinguish carefully from Bacterial Leaf Blight (check for wavy yellow margins and morning ooze).",
        "Consult your local agricultural officer before spraying any fungicide.",
      ],
      te: [
        "అధిక నత్రజని ఎరువులను ఆపి, లోతైన నిల్వ నీటిని అప్పుడప్పుడు బయటకు పంపండి.",
        "BLB నుండి జాగ్రత్తగా వేరు చేయండి (అలల పసుపు అంచులు, ఉదయం ద్రవం ఉన్నాయో చూడండి).",
        "ఏదైనా ఫంగిసైడ్ పిచికారీ చేసే ముందు స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.",
      ],
    },
    prevention: {
      en: [
        "Use clean, healthy certified seed and remove post-harvest stubbles.",
        "Maintain wider spacing / alleyways to reduce canopy wetness.",
        "Apply balanced NPK based on soil testing rather than heavy urea.",
      ],
      te: [
        "శుభ్రమైన ధృవీకరించబడిన విత్తనాలు వాడి కోత తర్వాత మోడులను తొలగించండి.",
        "ఆకులు త్వరగా ఆరేందుకు సరైన దూరం / కాలిబాటలు పాటించండి.",
        "భారీ యూరియాకు బదులు మట్టి పరీక్ష ప్రకారం సమతుల్య NPK వేయండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Leaf-tip banding spreads rapidly during humid rainy spells or heading stage.",
        "Confirm whether symptoms are Leaf Scald, Leaf Blast, or Bacterial Leaf Blight before selecting treatment.",
      ],
      te: [
        "వర్షాకాలంలో లేదా పొట్ట దశలో ఆకు చివర్ల చారలు వేగంగా వ్యాపిస్తే.",
        "చికిత్స ఎంచుకునే ముందు లీఫ్ స్కాల్డ్, లీఫ్ బ్లాస్ట్ లేదా BLB నా నిర్ధారించుకోవడానికి.",
      ],
    },
  },

  "Narrow Brown Leaf Spot": {
    crop: "Rice",
    category: "fungal",
    title: { en: "Rice Narrow Brown Leaf Spot", te: "వరి సన్నని గోధుమ ఆకు మచ్చ వ్యాధి" },
    symptoms: {
      en: [
        "Short, narrow, linear reddish-brown to dark-brown streaks parallel to leaf veins.",
        "Severe infection causes premature drying of leaves and reduced grain quality.",
        "Most noticeable late in the season (from flowering toward maturity).",
      ],
      te: [
        "ఆకు ఈనెలకు సమాంతరంగా చిన్న, సన్నని ఎరుపు-గోధుమ లేదా ముదురు గోధుమ రంగు చారలు.",
        "తీవ్రమైతే ఆకులు ముందుగానే ఎండిపోయి గింజల నాణ్యత తగ్గుతుంది.",
        "సాధారణంగా సీజన్ చివర్లో (పూత నుండి కోత దశ వరకు) ఎక్కువగా కనిపిస్తుంది.",
      ],
    },
    causes: {
      en: [
        "Caused by the fungus Sphaerulina oryzina (Cercospora janseana).",
        "Favored by low soil potassium, late-season humidity, and susceptible varieties.",
        "Overwinters in infected straw and grassy weeds.",
      ],
      te: [
        "Sphaerulina oryzina (Cercospora janseana) అనే శిలీంధ్రం వల్ల వస్తుంది.",
        "మట్టిలో పొటాష్ లోపం, సీజన్ చివర్లో తేమ మరియు సున్నితమైన రకాల వల్ల పెరుగుతుంది.",
        "పాత గడ్డి మరియు కలుపు మొక్కలలో నిల్వ ఉంటుంది.",
      ],
    },
    immediate: {
      en: [
        "Check soil potassium status—balanced potash reduces severity significantly.",
        "Keep bunds weed-free and avoid unnecessary late-season spraying if crop is near harvest.",
        "Verify lesion shape closely (often confused with Brown Spot or early BLB).",
      ],
      te: [
        "మట్టిలో పొటాష్ స్థాయిని తనిఖీ చేయండి—సమతుల్య పొటాష్ వ్యాధి తీవ్రతను తగ్గిస్తుంది.",
        "గట్లను శుభ్రంగా ఉంచి, కోత దగ్గరగా ఉన్నప్పుడు అనవసర పిచికారీలు మానండి.",
        "మచ్చ ఆకారాన్ని జాగ్రత్తగా గమనించండి (బ్రౌన్ స్పాట్ లేదా ప్రారంభ BLB తో గందరగోళం ఏర్పడవచ్చు).",
      ],
    },
    prevention: {
      en: [
        "Grow resistant rice varieties recommended for your region.",
        "Apply recommended split doses of potash along with balanced NPK.",
        "Incorporate or remove infected rice stubble promptly after harvest.",
      ],
      te: [
        "మీ ప్రాంతానికి సిఫార్సు చేసిన తట్టుకునే వరి రకాలను సాగు చేయండి.",
        "సమతుల్య NPK తో పాటు పొటాష్‌ను సిఫార్సు ప్రకారం విడతల వారీగా వేయండి.",
        "కోత తర్వాత వ్యాధిగ్రస్త వరి మోడులను తొలగించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "Linear streaks merge into large dead patches before grain filling is complete.",
        "Need confirmation distinguishing Narrow Brown Leaf Spot from BLB or Brown Spot.",
      ],
      te: [
        "గింజలు నిండకముందే సన్నని చారలు కలిసిపోయి పెద్ద ఎండిన మచ్చలుగా మారితే.",
        "నారో బ్రౌన్ లీఫ్ స్పాట్‌ను BLB లేదా బ్రౌన్ స్పాట్ నుండి వేరు చేసి నిర్ధారించుకోవడానికి.",
      ],
    },
  },

  "Rice Hispa": {
    crop: "Rice",
    category: "pest",
    title: { en: "Rice Hispa (Insect Pest)", te: "వరి హిస్పా / తాటాకు పురుగు (కీటక నష్టం)" },
    symptoms: {
      en: [
        "White, papery, translucent parallel streaks scraped along leaf surfaces (adult feeding).",
        "Blotchy white mines inside leaves where larvae tunnel between leaf layers.",
        "Heavily damaged fields turn whitish-brown and look scorched from a distance.",
      ],
      te: [
        "ఆకు ఉపరితలంపై సమాంతరంగా తెల్లటి, కాగితం లాంటి పల్చని గీతలు (పెద్ద పురుగుల వల్ల).",
        "లార్వా ఆకు పొరల మధ్య తిరగడం వల్ల ఆకుల లోపల తెల్లటి పొక్కుల వంటి మచ్చలు.",
        "తీవ్రంగా దెబ్బతిన్న పొలం దూరం నుండి తెల్ల-గోధుమ రంగులో కాలిపోయినట్లుగా కనిపిస్తుంది.",
      ],
    },
    causes: {
      en: [
        "Caused by the spiny blue-black beetle Dicladispa armigera — an INSECT PEST, NOT a fungus or bacterium!",
        "Fungicides will NOT control Rice Hispa.",
        "Heavy rain followed by bright sun, excess urea, and grassy weeds encourage outbreaks.",
      ],
      te: [
        "Dicladispa armigera అనే నల్లటి ముళ్ల పురుగు వల్ల వస్తుంది — ఇది కీటకం, శిలీంధ్రం కాదు!",
        "ఫంగిసైడ్లు వరి హిస్పాను నియంత్రించలేవు.",
        "భారీ వర్షాల తర్వాత ఎండ, అధిక యూరియా మరియు గడ్డి కలుపు వల్ల వేగంగా పెరుగుతుంది.",
      ],
    },
    immediate: {
      en: [
        "Clip and destroy infested leaf tips containing eggs/grubs before transplanting or in early vegetative stage.",
        "Drain standing water temporarily at early tillering to help suppress adults/grubs (ICAR-CIWA).",
        "Sweep/collect adult beetles in early morning if numbers are high in young nurseries.",
      ],
      te: [
        "గుడ్లు/లార్వా ఉన్న ఆకు చివర్లను కత్తిరించి నాశనం చేయండి (నారు నాటే ముందు లేదా ప్రారంభ దశలో).",
        "ప్రారంభ పిలక దశలో నీటిని తాత్కాలికంగా బయటకు పంపండి (ICAR-CIWA).",
        "నారుమడిలో పురుగులు ఎక్కువగా ఉంటే ఉదయం పూట వలలతో సేకరించి నాశనం చేయండి.",
      ],
    },
    prevention: {
      en: [
        "Trim grassy weeds from bunds and surrounding fallow lands between seasons.",
        "Avoid close transplanting and excessive nitrogen application.",
        "Conserve natural enemies (spiders, ladybird beetles, parasitoids) by avoiding needless early sprays.",
      ],
      te: [
        "సీజన్ల మధ్య గట్లపై మరియు చుట్టుపక్కల గడ్డి కలుపును తొలగించండి.",
        "దట్టమైన నాటు మరియు అధిక నత్రజని వాడకాన్ని నివారించండి.",
        "అనవసరమైన ప్రారంభ పిచికారీలు మాని సాలెపురుగులు వంటి మిత్రపురుగులను రక్షించండి.",
      ],
    },
    medicines: [],
    showFallbackNotice: true,
    whenExpert: {
      en: [
        "If adult beetles or scraped white leaf tips exceed local economic threshold levels (ETL).",
        "For the currently CIB&RC-approved insecticide and dose registered for Rice Hispa in your state.",
      ],
      te: [
        "పెద్ద పురుగులు లేదా తెల్లటి గీతలు ఉన్న ఆకులు స్థానిక నష్టపరిమితి (ETL) దాటినప్పుడు.",
        "మీ రాష్ట్రంలో వరి హిస్పా కోసం CIB&RC ఆమోదించిన సరైన పురుగుమందు మరియు మోతాదు కోసం.",
      ],
    },
  },

  "Sheath Blight": {
    crop: "Rice",
    category: "fungal",
    title: { en: "Rice Sheath Blight", te: "వరి షీత్ బ్లైట్ (పొడ తెగులు)" },
    symptoms: {
      en: [
        "Oval/elliptical greyish-green water-soaked lesions near the waterline on lower leaf sheaths.",
        "Lesions enlarge with pale-grey/white centers and dark-brown wavy margins ('snake-skin' pattern).",
        "Spreads upward to upper leaves and panicles under humid, dense conditions.",
      ],
      te: [
        "నీటి మట్టం వద్ద క్రింది ఆకు తొడిమలపై అండాకారపు బూడిద-ఆకుపచ్చ నీటిలో నానిన మచ్చలు.",
        "మచ్చలు పెద్దవై మధ్యలో లేత బూడిద/తెలుపు రంగు మరియు ముదురు గోధుమ అంచులతో (పాము చర్మం నమూనా) కనిపిస్తాయి.",
        "తేమ, దట్టమైన పంటలో పై ఆకులు మరియు వెన్నుల వరకు వ్యాపిస్తుంది.",
      ],
    },
    causes: {
      en: [
        "Caused by the soil-borne fungus Rhizoctonia solani.",
        "Survives as hardened sclerotia in soil, paddy straw, and bund weeds (e.g., barnyard grass).",
        "High humidity, dense planting, continuous deep flooding, and heavy nitrogen accelerate upward spread.",
      ],
      te: [
        "Rhizoctonia solani అనే మట్టి శిలీంధ్రం వల్ల వస్తుంది.",
        "మట్టి, వరి గడ్డి మరియు గట్లపై ఉన్న గడ్డి కలుపులో స్క్లెరోషియా రూపంలో నిల్వ ఉంటుంది.",
        "అధిక తేమ, దట్టమైన నాటు, నిరంతరం నిల్వ నీరు మరియు అధిక నత్రజని వ్యాప్తిని వేగవంతం చేస్తాయి.",
      ],
    },
    immediate: {
      en: [
        "Part thick tillers at active tillering/booting to inspect basal sheaths near the waterline.",
        "Drain standing water temporarily and stop excess urea top-dressing immediately.",
        "Angle spray nozzles downward onto lower basal stems/sheaths—not just over top leaves.",
      ],
      te: [
        "పిలక దశ / పొట్ట దశలో దట్టమైన పిలకలను విడదీసి నీటి మట్టం వద్ద తొడిమలను పరిశీలించండి.",
        "నిల్వ నీటిని తాత్కాలికంగా బయటకు పంపి అధిక యూరియా వేయడం వెంటనే ఆపండి.",
        "పై ఆకులకే కాకుండా కాండం మొదళ్ల వద్దకు నాజిల్‌ను కిందికి వంచి పిచికారీ చేయండి.",
      ],
    },
    prevention: {
      en: [
        "Maintain wider spacing and leave alleyways (1 empty row every 2 m) for canopy aeration.",
        "Clear grassy weeds on bunds and practice balanced potash with split nitrogen.",
        "Avoid planting back-to-back dense susceptible varieties in known endemic plots.",
      ],
      te: [
        "గాలి ప్రసరణ కోసం సరైన దూరం మరియు ప్రతి 2 మీటర్లకు ఒక కాలిబాట వదలండి.",
        "గట్లపై గడ్డి కలుపును శుభ్రపరచి సమతుల్య పొటాష్, విడతల వారీ నత్రజని వాడండి.",
        "తెగులు ఎక్కువగా వచ్చే పొలాల్లో వరుసగా దట్టమైన సున్నిత రకాలను వేయవద్దు.",
      ],
    },
    medicines: [
      {
        name: "Hexaconazole 5% + Validamycin 2.5% SC",
        purpose: { en: "Systemic fungicide specifically registered for Paddy Sheath Blight & Blast.", te: "వరి షీత్ బ్లైట్ మరియు అగ్గి తెగులు కోసం నమోదైన సిస్టమిక్ ఫంగిసైడ్." },
        approvedFor: { en: "Paddy (Rice): Sheath blight & Blast (PPQS primary package label)", te: "వరి: షీత్ బ్లైట్ & అగ్గి తెగులు (PPQS ప్రాథమిక లేబుల్)" },
        guidance: {
          en: "Follow exact dose on the CIB&RC-registered pack label; direct spray to basal leaf sheaths. Re-entry period: 24 hours.",
          te: "CIB&RC ప్యాకెట్ లేబుల్‌పై ఉన్న మోతాదు ప్రకారం కాండం మొదళ్ల వద్దకు పిచికారీ చేయండి. పొలంలోకి మళ్లీ ప్రవేశించే సమయం: 24 గంటలు.",
        },
        phi: { en: "Follow registered pack label.", te: "ప్యాకెట్ లేబుల్‌లోని PHI పాటించండి." },
        precautions: {
          en: "Toxic to fish and aquatic organisms — do NOT contaminate ponds, lakes, or streams. Do NOT spray when honeybees are actively foraging. Wear PPE and observe 24 h re-entry period.",
          te: "చేపలు మరియు జలచరాలకు విషపూరితం — చెరువులు, కాలువలలో కలపవద్దు. తేనెటీగలు తిరిగేటప్పుడు పిచికారీ చేయవద్దు. రక్షణ పరికరాలు ధరించి 24 గంటల రీ-ఎంట్రీ పాటించండి.",
        },
        source: "CIB&RC / PPQS Primary Package Label",
      },
      {
        name: "Azoxystrobin 23% SC",
        purpose: { en: "Alternative systemic fungicide for rotation onto lower sheaths.", te: "క్రింది తొడిమలపై మార్పిడి పిచికారీకి ప్రత్యామ్నాయ సిస్టమిక్ ఫంగిసైడ్." },
        approvedFor: { en: "Paddy (Rice): Sheath blight (verify exact strength & crop label on pack)", te: "వరి: షీత్ బ్లైట్ (ప్యాకెట్ లేబుల్‌పై మోతాదు & PHI నిర్ధారించుకోండి)" },
        guidance: {
          en: "500 ml/ha (~200 ml/acre, ~1 ml/L in 500 L/ha water) angled onto basal stems and wet waterline sheaths. Alternate FRAC groups to prevent resistance.",
          te: "హెక్టారుకు 500 మి.లీ (~ఎకరాకు 200 మి.లీ, లీటరుకు ~1 మి.లీ) కాండం మొదళ్లు మరియు తొడిమలపై పడేలా పిచికారీ చేయండి.",
        },
        phi: { en: "Confirm exact PHI printed on registered pack label (typically 28–30 days on paddy formulations).", te: "ప్యాకెట్ లేబుల్‌పై ఉన్న ఖచ్చితమైన PHI ని నిర్ధారించుకోండి (సాధారణంగా వరిలో 28–30 రోజులు)." },
        precautions: SAFETY_FUNGICIDE,
        source: "ICAR-IIRR / CIB&RC PPQS Fungicide MUP (30.09.2026)",
      },
    ],
    showFallbackNotice: false,
    whenExpert: {
      en: [
        "Lesions climb quickly above the middle leaves toward the flag leaf and panicle.",
        "Also check for hidden Brown Planthoppers (BPH) at the stem base before spraying.",
        "If disease continues spreading despite basal canopy spray and drainage.",
      ],
      te: [
        "మచ్చలు మధ్య ఆకులను దాటి పతాక ఆకు మరియు వెన్ను వైపు వేగంగా ఎక్కుతుంటే.",
        "పిచికారీకి ముందు కాండం మొదళ్ల వద్ద దోమపోటు (BPH) ఉందేమో కూడా తనిఖీ చేయండి.",
        "నీరు తీసి పిచికారీ చేసిన తర్వాత కూడా తెగులు ఆగకపోతే.",
      ],
    },
  },
};

export function getDiseaseGuide(predictionKey) {
  const key = String(predictionKey || "").trim();
  return DISEASE_GUIDE[key] || null;
}

export const ALL_GUIDE_KEYS = Object.keys(DISEASE_GUIDE);
