export interface MultilingualBlock {
  langLabel: string;
  scriptCode: string;
  heading: string;
  summary: string;
}

export interface SouthIndiaJobData {
  slug: string;
  path: string;
  roleName: string;
  cityLabel: string;
  stateLabel: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  badge: string;
  vacancyText: string;
  salaryDisplay: string;
  salaryMin: number;
  salaryMax: number;
  employmentType: "FULL_TIME";
  shiftText: string;
  eligibilityText: string;
  datePosted: string;
  validThrough: string;
  metaTitle: string;
  metaDescription: string;
  posterImage?: string;
  highlights: string[];
  responsibilities: string[];
  documentsRequired: string[];
  catchmentAreas: string[];
  multilingualBlocks: MultilingualBlock[];
  relatedB2BLink: { label: string; href: string };
}

export const SOUTH_INDIA_JOBS: SouthIndiaJobData[] = [
  {
    slug: "sri-city-female-packing-worker",
    path: "/jobs/sri-city-female-packing-worker",
    roleName: "Female Packing Worker",
    cityLabel: "Sri City, AP",
    stateLabel: "Andhra Pradesh",
    streetAddress: "Sri City Industrial Park (Satyavedu / Tada)",
    addressLocality: "Sri City, Tirupati District",
    addressRegion: "Andhra Pradesh",
    postalCode: "517646",
    badge: "Urgent Hiring — 100 Vacancies",
    vacancyText: "100 Women Vacancies (Direct Factory Hiring)",
    salaryDisplay: "₹13,608 – ₹16,177 / Month (Net + OT ₹63/hr)",
    salaryMin: 13608,
    salaryMax: 16177,
    employmentType: "FULL_TIME",
    shiftText: "8-Hour Shift (6 Days Working) + Overtime ₹63/hr",
    eligibilityText: "Women (18–35 Years) • Freshers Welcome",
    datePosted: "2026-12-18",
    validThrough: "2027-03-31T23:59:59+05:30",
    metaTitle: "Female Packing Worker Job in Sri City (100 Posts) | ACS Jobs",
    metaDescription:
      "Urgent direct factory hiring: 100 Female Packing Workers at Sri City (Tada / Satyavedu, AP). ₹13,608 net + OT ₹63/hr, PF + ESIC, Canteen, Zero Joining Fee. Apply on WhatsApp.",
    posterImage: "/images/careers/sri-city-female-packing-workers.webp",
    highlights: [
      "₹13,608 / month Net In-Hand bank salary",
      "Overtime paid extra at ₹63 / hour",
      "PF + ESIC medical coverage from Day 1",
      "Safe women-friendly factory + canteen facility",
      "Spot selection — zero fees & zero security deposit",
    ],
    responsibilities: [
      "Finished goods packing and carton box sealing",
      "Label pasting, batch sorting and dispatch checking",
      "Simple visual quality check on the production line",
      "Keeping the packing table neat and following safety guidelines",
    ],
    documentsRequired: [
      "Aadhaar Card (Original & Photocopy)",
      "Bank Passbook / Account Proof",
      "2 Passport Size Color Photographs",
    ],
    catchmentAreas: ["Sullurupeta", "Tada", "Satyavedu", "Varadaiahpalem", "Gummidipoondi", "Naidupeta"],
    multilingualBlocks: [
      {
        langLabel: "తెలుగు (Telugu)",
        scriptCode: "te",
        heading: "శ్రీసిటీ ఫ్యాక్టరీలో మహిళా ప్యాకింగ్ ఉద్యోగాలు (100 ఖాళీలు)",
        summary:
          "శ్రీసిటీ ఇండస్ట్రియల్ పార్క్ (తాడ / సత్యవేడు) లో నేరుగా ఫ్యాక్టరీ ఉద్యోగం. జీతం నెలకు ₹13,608 నెట్ ఇన్-హ్యాండ్ + ఓవర్‌టైమ్ గంటకు ₹63. PF, ESIC, క్యాంటీన్ సౌకర్యం ఉంది. ఎలాంటి ఫీజు లేదా డిపాజిట్ లేదు (100% ఉచిత జాయినింగ్). అర్హత: మహిళలు 18–35 సంవత్సరాలు, ఫ్రెషర్స్ దరఖాస్తు చేసుకోవచ్చు. ఆధార్, బ్యాంక్ పాస్‌బుక్, 2 ఫోటోలతో వాట్సాప్ ద్వారా వెంటనే దరఖాస్తు చేయండి.",
      },
      {
        langLabel: "தமிழ் (Tamil)",
        scriptCode: "ta",
        heading: "ஸ்ரீ சிட்டி தொழிற்சாலையில் பெண்கள் பேக்கிங் வேலை (100 காலிப்பணியிடங்கள்)",
        summary:
          "கும்மிடிப்பூண்டி, தடா, சத்யவேடு அருகிலுள்ள ஸ்ரீ சிட்டியில் நேரடி தொழிற்சாலை வேலை. மாதம் ₹13,608 நெட் சம்பளம் + ஓவர்டைம் ₹63/மணி. PF, ESIC, கேண்டீன் வசதி உண்டு. சேர எந்தக் கட்டணமும் இல்லை. வயது: 18–35 (பெண்கள் மட்டும், புதியவர்களும் விண்ணப்பிக்கலாம்). ஆதார், வங்கி பாஸ்புக், 2 புகைப்படங்களுடன் WhatsApp-ல் விண்ணப்பிக்கவும்.",
      },
    ],
    relatedB2BLink: {
      label: "For Factories: Hire Bulk Packing Teams in Sri City",
      href: "/sri-city/female-packing-factory-manpower-supplier",
    },
  },
  {
    slug: "bengaluru-loader-unloader-warehouse",
    path: "/jobs/bengaluru-loader-unloader-warehouse",
    roleName: "Loader / Unloader (Warehouse & Site)",
    cityLabel: "Chandapura, Bengaluru",
    stateLabel: "Karnataka",
    streetAddress: "Chandapura, Hosur Road",
    addressLocality: "Chandapura, Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560099",
    badge: "Urgent Hiring — 28 Vacancies",
    vacancyText: "28 Vacancies (Immediate Site & Warehouse Joining)",
    salaryDisplay: "₹20,000 – ₹25,999 / Month In-Hand",
    salaryMin: 20000,
    salaryMax: 25999,
    employmentType: "FULL_TIME",
    shiftText: "Day Shift (6 Days Working, Full-Time On-Site)",
    eligibilityText: "Below 10th • 0–0.5 Yrs Exp • Min Age 18+ Yrs",
    datePosted: "2026-12-19",
    validThrough: "2027-03-31T23:59:59+05:30",
    metaTitle: "Loader / Unloader Job in Chandapura, Bengaluru | ACS Jobs",
    metaDescription:
      "Urgent Loader/Unloader job in Chandapura, Bangalore. ₹20,000–₹25,999 in-hand salary, Below 10th, 0–0.5 yrs exp, 18+ yrs. Zero fee, PF & ESIC. Apply on WhatsApp.",
    highlights: [
      "₹20,000 – ₹25,999 / month in-hand salary",
      "Below 10th & freshers (0–0.5 yrs exp) can apply",
      "On-the-job safety & equipment handling training",
      "Direct ACS payroll with statutory PF / ESIC / insurance",
      "100% free joining — no broker fee or deposit",
    ],
    responsibilities: [
      "Load and unload construction and warehouse materials safely",
      "Operate and care for site equipment and machines",
      "Help equipment operators, carpenters, and skilled workers",
      "Prepare work areas by clearing obstacles and hazards",
      "Follow supervisor instructions and perform site clean-up",
    ],
    documentsRequired: [
      "Aadhaar Card (Age Proof — 18+ Yrs)",
      "Bank Passbook / Account Copy",
      "2 Passport Size Color Photographs",
    ],
    catchmentAreas: ["Chandapura", "Bommasandra", "Jigani", "Electronic City", "Anekal", "Attibele", "Hosur Road"],
    multilingualBlocks: [
      {
        langLabel: "ಕನ್ನಡ (Kannada)",
        scriptCode: "kn",
        heading: "ಚಂದಾಪುರ (ಬೆಂಗಳೂರು) ಲೋಡರ್ / ಅನ್‌ಲೋಡರ್ ತುರ್ತು ನೇಮಕಾತಿ",
        summary:
          "ಅಡ್ವಾನ್ಸ್ ಕಾರ್ಪೊರೇಟ್ ಸೆಕ್ಯೂರಿಟಿ (ACS) ವತಿಯಿಂದ ಚಂದಾಪುರ, ಬೆಂಗಳೂರಿನಲ್ಲಿ ಲೋಡರ್ / ಅನ್‌ಲೋಡರ್ ಕೆಲಸಕ್ಕೆ ತುರ್ತು ನೇಮಕಾತಿ. ಕೈಗೆ ಸಿಗುವ ಸಂಬಳ ತಿಂಗಳಿಗೆ ₹20,000 – ₹25,999. ವಿದ್ಯಾರ್ಹತೆ: 10ನೇ ತರಗತಿಗಿಂತ ಕಡಿಮೆ, 0–0.5 ವರ್ಷ ಅನುಭವ, ಕನಿಷ್ಠ ವಯಸ್ಸು 18+. ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ. ಆಧಾರ್ ಕಾರ್ಡ್, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು 2 ಫೋಟೋಗಳೊಂದಿಗೆ WhatsApp ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
      },
      {
        langLabel: "हिन्दी (Hindi)",
        scriptCode: "hi",
        heading: "चंदापुरा (बेंगलुरु) में लोडर / अनलोडर की सीधी भर्ती",
        summary:
          "बेंगलुरु के चंदापुरा में लोडिंग/अनलोडिंग और कंस्ट्रक्शन साइट हेल्पर के लिए तुरंत जॉइनिंग। इन-हैंड सैलरी ₹20,000 – ₹25,999 प्रति माह। योग्यता: 10वीं से कम, फ्रेशर भी आवेदन कर सकते हैं, उम्र 18+ वर्ष। कोई जॉइनिंग फीस नहीं, सीधा कंपनी पेरोल। आधार कार्ड, बैंक पासबुक और 2 फोटो लेकर WhatsApp पर मैसेज करें।",
      },
      {
        langLabel: "বাংলা (Bengali)",
        scriptCode: "bn",
        heading: "চন্দাপুরা (বেঙ্গালুরু)-তে লোডার / আনলোডার জরুরি নিয়োগ",
        summary:
          "বেঙ্গালুরুর চন্দাপুরাতে সরাসরি ACS পে-রোলে লোডার / আনলোডার নিয়োগ চলছে। হাতে বেতন মাসে ₹20,000 – ₹25,999। যোগ্যতা: দশম শ্রেণির নিচেও আবেদন করতে পারবেন, বয়স ১৮+। কোনো ফি বা ডিপোজিট নেই। আধার কার্ড, ব্যাংক পাসবুক ও ২ কপি ফটোসহ WhatsApp-এ আবেদন করুন।",
      },
    ],
    relatedB2BLink: {
      label: "For Warehouses: Hire Loaders & Hamali Crews in Bengaluru",
      href: "/bengaluru/warehouse-loaders-hamali-staffing",
    },
  },
  {
    slug: "chennai-factory-helper-operator",
    path: "/jobs/chennai-factory-helper-operator",
    roleName: "Factory Helper & Production Operator",
    cityLabel: "Chennai (Oragadam / Sriperumbudur)",
    stateLabel: "Tamil Nadu",
    streetAddress: "Oragadam & Sriperumbudur SIPCOT Industrial Belt",
    addressLocality: "Sriperumbudur, Kancheepuram District",
    addressRegion: "Tamil Nadu",
    postalCode: "602105",
    badge: "Active Talent Pool — Direct Payroll",
    vacancyText: "Auto, EV & Electronics Line Openings",
    salaryDisplay: "As per Shift & Skill (TN Gazette + OT + PF/ESIC)",
    salaryMin: 14500,
    salaryMax: 21000,
    employmentType: "FULL_TIME",
    shiftText: "8-Hour Rotational / Day Shift (6 Days Working)",
    eligibilityText: "10th / 12th / ITI (Freshers & Experienced, 18+ Yrs)",
    datePosted: "2026-12-23",
    validThrough: "2027-03-31T23:59:59+05:30",
    metaTitle: "Factory Helper & Operator Jobs Chennai Oragadam | ACS Jobs",
    metaDescription:
      "Register for Factory Helper, Assembly Operator & Warehouse jobs in Oragadam, Sriperumbudur & Gummidipoondi SIPCOT. Direct payroll, PF/ESIC, Zero Joining Fee.",
    highlights: [
      "Direct ACS payroll aligned with Tamil Nadu wage notifications",
      "PF + ESIC + safety PPE provided at plant",
      "Roles across Oragadam, Sriperumbudur, Gummidipoondi & Maraimalai Nagar",
      "Zero commission / zero joining deposit",
      "Fast WhatsApp screening for upcoming shift batches",
    ],
    responsibilities: [
      "Production-line material feeding and finished-goods sorting",
      "Basic assembly support and visual inspection checks",
      "Loading/unloading parts and keeping workstations 5S-clean",
      "Following plant safety and shift-supervisor instructions",
    ],
    documentsRequired: [
      "Aadhaar Card & PAN Card (if available)",
      "10th / 12th / ITI Certificate Copy",
      "Bank Passbook & 2 Passport Photos",
    ],
    catchmentAreas: ["Oragadam", "Sriperumbudur", "Gummidipoondi", "Maraimalai Nagar", "Tiruvallur", "Ambattur"],
    multilingualBlocks: [
      {
        langLabel: "தமிழ் (Tamil)",
        scriptCode: "ta",
        heading: "சென்னை (ஒரகடம் / ஸ்ரீபெரும்புதூர்) தொழிற்சாலை ஹெல்பர் & ஆபரேட்டர் வேலைகள்",
        summary:
          "ஒரகடம், ஸ்ரீபெரும்புதூர், கும்மிடிப்பூண்டி, மறைமலை நகர் தொழிற்சாலைகளில் ஹெல்பர் மற்றும் அசெம்பிளி ஆபரேட்டர் பணிகளுக்கு ACS நேரடி ஆட்சேர்ப்பு. PF, ESIC, பாதுகாப்பு உபகரணங்கள் மற்றும் நேரடி வங்கி சம்பளம். சேர எந்தக் கட்டணமும் இல்லை (100% இலவசம்). 10th / 12th / ITI (வயது 18+) நபர்கள் WhatsApp-ல் விவரம் அனுப்பவும்.",
      },
      {
        langLabel: "हिन्दी (Hindi)",
        scriptCode: "hi",
        heading: "चेन्नई (ओरगडम / श्रीपेरंबदूर) फैक्ट्री हेल्पर और ऑपरेटर भर्ती",
        summary:
          "चेन्नई के ओरगडम, श्रीपेरंबदूर और गुम्मिडिपोंडी इंडस्ट्रियल एरिया में फैक्ट्री हेल्पर व प्रोडक्शन ऑपरेटर के लिए सीधी जॉइनिंग रजिस्ट्रेशन। सीधा कंपनी पेरोल, PF और ESIC लाभ। कोई फीस नहीं। 10वीं / 12वीं / ITI उम्मीदवार WhatsApp पर आवेदन करें।",
      },
    ],
    relatedB2BLink: {
      label: "For Plants: Hire EV & Auto Manpower in Chennai",
      href: "/chennai/manufacturing-ev-auto-manpower-oragadam-sriperumbudur",
    },
  },
  {
    slug: "hyderabad-housekeeping-pharma-packing",
    path: "/jobs/hyderabad-housekeeping-pharma-packing",
    roleName: "Housekeeping & Pharma Packing Staff",
    cityLabel: "Hyderabad (Genome Valley / HITEC City)",
    stateLabel: "Telangana",
    streetAddress: "Genome Valley & Medchal Industrial Corridor",
    addressLocality: "Medchal, Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500078",
    badge: "Active Hiring Pool — Telangana",
    vacancyText: "Pharma Cleanroom, Packing & Corporate IFM Roles",
    salaryDisplay: "As per Role & Shift (Telangana Wages + PF/ESIC)",
    salaryMin: 14000,
    salaryMax: 19500,
    employmentType: "FULL_TIME",
    shiftText: "Day / Rotational 8-Hour Shifts (6 Days Working)",
    eligibilityText: "8th / 10th / 12th Pass • Men & Women (18+ Yrs)",
    datePosted: "2026-12-23",
    validThrough: "2027-03-31T23:59:59+05:30",
    metaTitle: "Housekeeping & Pharma Packing Jobs Hyderabad | ACS Jobs",
    metaDescription:
      "Pharma cleanroom housekeeping, secondary packing & corporate Soft IFM jobs in Genome Valley, Patancheru, Medchal & HITEC City, Hyderabad. Zero joining fee, PF/ESIC.",
    highlights: [
      "Direct ACS payroll with timely bank salary",
      "PF + ESIC statutory protection included",
      "Clean, safe pharma & corporate office sites",
      "Uniform and GMP / housekeeping SOP training provided",
      "Zero agency fee — direct WhatsApp registration",
    ],
    responsibilities: [
      "Cleanroom / office floor sanitization and washroom hygiene checks",
      "Secondary pharma packing, carton labelling and batch sorting",
      "Using floor scrubbers, microfiber tools and approved chemicals safely",
      "Logging shift checklists and reporting maintenance needs to supervisor",
    ],
    documentsRequired: [
      "Aadhaar Card (Age Proof — 18+ Yrs)",
      "Bank Passbook / Account Copy",
      "2 Passport Size Color Photographs",
    ],
    catchmentAreas: ["Genome Valley", "Patancheru", "Medchal", "Kukatpally", "Jeedimetla", "HITEC City", "Gachibowli"],
    multilingualBlocks: [
      {
        langLabel: "తెలుగు (Telugu)",
        scriptCode: "te",
        heading: "హైదరాబాద్ (జీనోమ్ వ్యాలీ / హైటెక్ సిటీ) హౌస్‌కీపింగ్ & ఫార్మా ప్యాకింగ్ ఉద్యోగాలు",
        summary:
          "హైదరాబాద్‌లోని జీనోమ్ వ్యాలీ, పటాన్‌చెరు, మేడ్చల్, కూకట్‌పల్లి మరియు హైటెక్ సిటీలో ఫార్మా క్లీన్‌రూమ్ హౌస్‌కీపింగ్, ప్యాకింగ్ మరియు ఆఫీస్ IFM ఉద్యోగాలకు ACS ద్వారా నేరుగా రిజిస్ట్రేషన్. PF, ESIC, యూనిఫాం మరియు సమయానికి బ్యాంక్ జీతం. ఎలాంటి ఫీజు లేదా డిపాజిట్ లేదు. ఆధార్ మరియు బ్యాంక్ పాస్‌బుక్ ఉన్న 18+ అభ్యర్థులు WhatsApp ద్వారా వెంటనే సంప్రదించండి.",
      },
    ],
    relatedB2BLink: {
      label: "For Pharma & Offices: Hire IFM Teams in Hyderabad",
      href: "/hyderabad/pharma-cleanroom-housekeeping-genome-valley",
    },
  },
  {
    slug: "iti-electrician-hvac-mep-technician-south-india",
    path: "/jobs/iti-electrician-hvac-mep-technician-south-india",
    roleName: "ITI Electrician / HVAC / MEP Technician",
    cityLabel: "Bengaluru, Chennai & Hyderabad",
    stateLabel: "Karnataka / Tamil Nadu / Telangana",
    streetAddress: "HSR Layout Sector 6, Outer Ring Road",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560102",
    badge: "Skilled Technical Drive — South India",
    vacancyText: "IT Parks, Factories, Data Centers & Pharma Sites",
    salaryDisplay: "₹18,000 – ₹32,000 / Month (Based on Trade & Exp)",
    salaryMin: 18000,
    salaryMax: 32000,
    employmentType: "FULL_TIME",
    shiftText: "Rotational / Day Shifts (8-Hr Facility Roster)",
    eligibilityText: "ITI / Diploma (Electrical, RAC/HVAC, Fitter, Wireman)",
    datePosted: "2026-12-23",
    validThrough: "2027-03-31T23:59:59+05:30",
    metaTitle: "ITI Electrician, HVAC & MEP Technician Jobs South India | ACS",
    metaDescription:
      "Skilled ITI Electrician, Wireman, HVAC/Chiller & MEP technician jobs in Bengaluru, Chennai & Hyderabad. Direct payroll, PF/ESIC, zero fee. Apply on WhatsApp.",
    highlights: [
      "₹18,000 – ₹32,000 / month based on trade licence & experience",
      "Deployments in IT parks, GCCs, pharma plants & factories",
      "Direct payroll with PF, ESIC / WC insurance & overtime",
      "Career growth to Senior Technician & Site Lead",
      "Zero placement fees or deposits",
    ],
    responsibilities: [
      "HT/LT electrical panel checks, DG set monitoring & UPS logging",
      "HVAC, AHU, VRV/VRF and chiller plant preventive maintenance",
      "Commercial plumbing, STP/WTP pump and utility checks",
      "Safe LOTO compliance and daily shift handover logbooks",
    ],
    documentsRequired: [
      "ITI / Diploma / Wireman Certificate",
      "Aadhaar Card & PAN Card",
      "Bank Passbook & Experience Proof (if any)",
      "2 Passport Size Photographs",
    ],
    catchmentAreas: ["Bengaluru (ORR / Whitefield / Peenya)", "Chennai (OMR / Oragadam / Guindy)", "Hyderabad (HITEC City / Gachibowli / Genome Valley)"],
    multilingualBlocks: [
      {
        langLabel: "हिन्दी (Hindi)",
        scriptCode: "hi",
        heading: "दक्षिण भारत (बेंगलुरु, चेन्नई, हैदराबाद) में ITI इलेक्ट्रिशियन / HVAC / MEP भर्ती",
        summary:
          "IT पार्क, फैक्ट्री और फार्मा साइट्स के लिए अनुभवी व फ्रेशर ITI इलेक्ट्रिशियन, वायरमैन, HVAC/चिलर और MEP टेक्नीशियन की सीधी भर्ती। वेतन ₹18,000 – ₹32,000 (अनुभव अनुसार) + PF/ESIC। कोई जॉइनिंग फीस नहीं। अपने ट्रेड और शहर के साथ WhatsApp पर आवेदन करें।",
      },
      {
        langLabel: "বাংলা (Bengali)",
        scriptCode: "bn",
        heading: "বেঙ্গালুরু, চেন্নাই ও হায়দ্রাবাদে ITI ইলেকট্রিশিয়ান / HVAC / MEP নিয়োগ",
        summary:
          "দক্ষিণ ভারতের IT পার্ক, ফ্যাক্টরি ও ফার্মা প্ল্যান্টে সরাসরি ACS পে-রোলে ITI ইলেকট্রিশিয়ান, ওয়্যারম্যান, HVAC ও MEP টেকনিশিয়ান নিয়োগ। বেতন মাসে ₹18,000 – ₹32,000 (অভিজ্ঞতা অনুযায়ী) + PF/ESIC। কোনো ফি নেই। WhatsApp-এ সরাসরি আবেদন করুন।",
      },
      {
        langLabel: "ಕನ್ನಡ (Kannada)",
        scriptCode: "kn",
        heading: "ಬೆಂಗಳೂರು, ಚೆನ್ನೈ, ಹೈದರಾಬಾದ್ ITI ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ / HVAC / MEP ಹುದ್ದೆಗಳು",
        summary:
          "ಐಟಿ ಪಾರ್ಕ್ ಮತ್ತು ಫ್ಯಾಕ್ಟರಿಗಳಲ್ಲಿ HT/LT ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, HVAC ಮತ್ತು MEP ಟೆಕ್ನಿಷಿಯನ್ ನೇಮಕಾತಿ. ಸಂಬಳ ₹18,000 – ₹32,000 + PF/ESIC. ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ. WhatsApp ಮೂಲಕ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
      },
    ],
    relatedB2BLink: {
      label: "For Corporates & Plants: Hire Certified ITI / MEP Teams",
      href: "/iti-technical-manpower",
    },
  },
];

export function getSouthIndiaJobBySlug(slug: string): SouthIndiaJobData | undefined {
  return SOUTH_INDIA_JOBS.find((j) => j.slug === slug);
}
