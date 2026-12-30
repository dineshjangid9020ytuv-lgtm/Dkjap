import { createClient } from "@supabase/supabase-js";
import "./style.css";

const root = document.querySelector("#app");
const DB_NAME = "bhakti-naam-jap";
const DB_VERSION = 1;
const MALASIZE = 108;
const TZ_DEFAULT = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

const MANTRAS = [
  { id: "om-shanti", en: "Om Shanti", hi: "ॐ शान्तिः" },
  { id: "mool-mantar", en: "Mool Mantar", hi: "ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ" },
  { id: "navkar-mantra", en: "Navkar Mantra", hi: "णमो अरिहंताणं, णमो सिद्धाणं, णमो आयरियाणं, णमो उवज्झायाणं, णमो लोए सव्वसाहूणं" },
  { id: "om-mani-padme-hum", en: "Om Mani Padme Hum", hi: "ॐ मणि पद्मे हूँ" },
  { id: "om-sai-ram", en: "Om Sai Ram", hi: "ॐ साईं राम" },
  { id: "shani-mantra", en: "Om Sham Shanaishcharaya Namah", hi: "ॐ शं शनैश्चराय नमः" },
  { id: "rudra-mantra", en: "Om Namo Bhagavate Rudraya", hi: "ॐ नमो भगवते रुद्राय" },
  { id: "saraswati-beej", en: "Om Aim Saraswatyai Namah", hi: "ॐ ऐं सरस्वत्यै नमः" },
  { id: "swaminarayan", en: "Swaminarayan", hi: "स्वामिनारायण" },
  { id: "radha", en: "Radha", hi: "राधा" },
  { id: "shri-radha", en: "Shri Radha", hi: "श्री राधा" },
  { id: "radhe-radhe", en: "Radhe Radhe", hi: "राधे राधे" },
  { id: "shiv", en: "Shiv", hi: "शिव" },
  { id: "samb-sadashiv", en: "Samb Sadashiv", hi: "संब सदाशिव" },
  { id: "mahadev", en: "Mahadev", hi: "महादेव" },
  { id: "har-har-mahadev", en: "Har Har Mahadev", hi: "हर हर महादेव" },
  { id: "hanuman", en: "Hanuman", hi: "हनुमान" },
  { id: "shri-ram", en: "Shri Ram", hi: "श्री राम" },
  { id: "ram", en: "Ram", hi: "राम" },
  { id: "sita-ram", en: "Sita Ram", hi: "सीता राम" },
  { id: "jai-shri-ram", en: "Jai Shri Ram", hi: "जय श्री राम" },
  { id: "krishna", en: "Krishna", hi: "कृष्ण" },
  { id: "radhe-krishna", en: "Radhe Krishna", hi: "राधे कृष्ण" },
  { id: "govind", en: "Govind", hi: "गोविंद" },
  { id: "gopal", en: "Gopal", hi: "गोपाल" },
  { id: "vishnu", en: "Vishnu", hi: "विष्णु" },
  { id: "narayan", en: "Narayan", hi: "नारायण" },
  { id: "ganesh", en: "Ganesh", hi: "गणेश" },
  { id: "durga", en: "Durga", hi: "दुर्गा" },
  { id: "kali", en: "Kali", hi: "काली" },
  { id: "lakshmi", en: "Lakshmi", hi: "लक्ष्मी" },
  { id: "saraswati", en: "Saraswati", hi: "सरस्वती" },
  { id: "jagannath", en: "Jagannath", hi: "जगन्नाथ" },

  // Additional traditional options retained from the starter app.
  { id: "hare-ram", en: "Hare Ram Hare Ram, Ram Ram Hare Hare", hi: "हरे राम हरे राम, राम राम हरे हरे" },
  { id: "hare-krishna", en: "Hare Krishna Hare Krishna, Krishna Krishna Hare Hare", hi: "हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे" },
  { id: "om-namah-shivaya", en: "Om Namah Shivaya", hi: "ॐ नमः शिवाय" },
  { id: "shri-ram-jai-ram", en: "Shri Ram Jai Ram Jai Jai Ram", hi: "श्री राम जय राम जय जय राम" }
];

const THEME_PRESETS = {
  prabhat: "light",
  shyam: "dark",
  ratri: "dark",
  kashi: "light",
  tulsi: "dark",
  "keli-kunj": "light",
  bhagwa: "light"
};

const DEFAULT_PREFS = {
  language: "en",
  theme: "shyam",
  mantra: "radha",
  customMantra: "",
  target: 108,
  timezone: TZ_DEFAULT,
  countdownMinutes: 15,
  haptics: false,
  snakeSpeed: 5,
  snakeColor: "#c98342",
  updatedAt: "1970-01-01T00:00:00.000Z",
  targetHistory: []
};

const TEXT = {
  en: {
    app: "Bhakti Naam Jap",
    tagline: "A quiet place for your daily practice",
    home: "Home",
    chant: "Naam Jap",
    stats: "Statistics",
    games: "Game Mode",
    settings: "Settings",
    more: "More",
    language: "Language",
    theme: "Theme",
    mantra: "Mantra",
    day: "Day",
    night: "Night",
    system: "System",
    welcome: "Welcome to your practice",
    welcomeSub: "Take a peaceful moment. Each tap is counted and saved on this device.",
    today: "Today",
    total: "Total",
    malas: "Malas",
    mala: "Mala",
    progress: "Daily progress",
    target: "Daily target",
    remaining: "Remaining",
    startChant: "Start Naam Jap",
    continueChant: "Continue Chanting",
    tapHint: "Tap the mala or anywhere in this area",
    tapCount: "Tap to count",
    currentMala: "Current mala",
    elapsed: "Time",
    recent: "Recent chanting",
    noHistory: "Your chanting history will appear here.",
    timer: "Timer",
    timers: "Timers",
    countUp: "Count up",
    countdown: "Countdown",
    minutes: "Minutes",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    finish: "Finish",
    reset: "Reset",
    timerDone: "Timer complete. Take a peaceful breath.",
    fullscreen: "Fullscreen",
    fullscreenBack: "Exit fullscreen",
    completed: "completed",
    weekly: "Last seven days",
    longest: "Longest timer session",
    sessions: "Timer sessions",
    targetHistory: "Target changes",
    gamesTitle: "Devotional games",
    gamesSub: "Game scores stay separate from actual Naam Jap totals.",
    bubbleTitle: "Naam Bubble Pop",
    bubbleDesc: "Tap mantra bubbles as they appear. Reach 20 to complete a round.",
    snakeTitle: "Naam Snake",
    snakeDesc: "Collect mantra tags, wrap around every edge and avoid your own body.",
    play: "Play",
    score: "Score",
    best: "Best score",
    collected: "Mantras collected",
    instructionsBubble: "Tap the mantra bubbles. A pop adds one game point and never changes your chanting count.",
    instructionsSnake: "Use arrow keys, WASD, swipe, or the direction pad. The snake wraps around all four edges.",
    pauseGame: "Pause game",
    resumeGame: "Resume game",
    restart: "Play again",
    exitGame: "Exit game",
    gameOver: "Game Over",
    roundComplete: "Round complete",
    up: "Up",
    down: "Down",
    left: "Left",
    right: "Right",
    profile: "Profile",
    login: "Login / Register",
    logout: "Log out",
    guest: "Guest mode",
    guestInfo: "Guest activity is saved in this browser on this device.",
    account: "Account",
    data: "Data management",
    export: "Export my data",
    deleteAccount: "Delete account and cloud data",
    clearGuest: "Delete guest data on this device",
    merge: "Merge this device’s guest activity after login",
    cloudReady: "Cloud account available",
    cloudMissing: "Cloud accounts require Supabase setup. Guest mode works without it.",
    syncLocal: "Saved on this device",
    syncPending: "Saved locally; waiting to sync",
    syncing: "Syncing securely…",
    synced: "Cloud data up to date",
    offline: "Offline — activity is saved locally",
    syncError: "Sync could not finish. Local data is safe; it will retry.",
    save: "Save settings",
    timezone: "Time zone",
    targetSaved: "Daily target saved.",
    themeChanged: "Theme updated.",
    languageChanged: "Language updated.",
    about: "About",
    aboutText: "Bhakti Naam Jap is a calm devotional space for mantra repetition, a traditional 108-bead mala, personal targets and mindful progress.",
    aboutDetail: "The two optional games are a light devotional activity. Their scores never contribute to actual chanting totals.",
    contact: "Contact Us",
    creator: "Created by",
    instagram: "Instagram",
    youtube: "YouTube",
    privacy: "Privacy",
    terms: "Terms",
    help: "Help",
    privacyText: "Guest chanting records and preferences are stored locally in this browser. If you configure an account, records sync to your Supabase account. Export or delete your data from Data Management.",
    termsText: "Use this application as a personal devotional tool. Game activity is separate from actual chanting. Keep your own backups of important exported records.",
    helpText: "Tap the mala or Tap to Count. One successful tap adds one chant. The 108th tap completes a mala. Timers do not add chants. Game scores never affect chanting totals.",
    noTarget: "Set a daily target in Settings to see your progress.",
    noGames: "No game sessions yet.",
    email: "Email",
    password: "Password",
    name: "Display name",
    forgot: "Forgot password?",
    signUp: "Create account",
    signIn: "Sign in",
    sendReset: "Send reset email",
    updatePassword: "Set new password",
    continueGuest: "Continue as guest",
    loginMergeInfo: "Guest history can be merged into this account. Stable record IDs prevent duplicate sync.",
    cloudSetup: "To enable accounts and cloud backup, configure Supabase values in .env and run the included SQL schema.",
    loginSuccess: "Signed in.",
    signupSent: "Account request sent. Check your email if confirmation is enabled.",
    resetSent: "Password reset email requested.",
    logoutSuccess: "Logged out.",
    authError: "Authentication could not be completed. Check your details and network.",
    targetComplete: "Daily target reached. Beautiful practice.",
    malaComplete: "One complete mala. May your practice bring peace.",
    exportDone: "Your data export is ready.",
    deleteConfirm: "This permanently deletes this account and its cloud records. Continue?",
    clearConfirm: "This permanently deletes guest records on this device. Continue?",
    deleteFailed: "Could not delete the account. Data has not been cleared.",
    deleteSuccess: "Account deletion requested and local account records cleared.",
    clearSuccess: "Guest records cleared from this device.",
    storageError: "Local storage could not save this action. Check browser storage.",
    install: "Install app",
    installHelp: "Use your browser’s Install or Add to Home Screen option.",
    startError: "Choose a valid timer duration.",
    noAccount: "Guest",
    chartCount: "chants",
    titlePrivacy: "Privacy information",
    titleTerms: "Terms of use",
    titleHelp: "Help",
    scoreSeparate: "Game scores are never included in chanting totals.",
    close: "Close",
    themes: "Themes",
    moreSettings: "More settings",
    haptics: "Haptics",
    hapticsDesc: "A short vibration on each count when supported.",
    on: "On",
    off: "Off",
    customName: "Custom mantra or name",
    customHint: "Enter a name or mantra. It is displayed as text, never as HTML.",
    saveCustom: "Use custom name",
    snakeSettings: "Snake settings",
    speed: "Speed",
    slow: "Slow",
    fast: "Fast",
    snakeColor: "Snake color",
    dataBackup: "Data backup",
    full: "Full",
    undo: "Undo",
    target108: "Set daily target to 108",
    resetTimer: "Reset timer",
    target108Set: "Daily target set to 108.",
    undoDone: "Last chant undone.",
    undoEmpty: "There is no chant to undo.",
    customSaved: "Custom mantra selected.",
    supportEmailMissing: "Support email is not configured. Set VITE_SUPPORT_EMAIL in .env.",
    resultCount: "Session mantras",
    bestScore: "Best score",
    sessionCount: "Timer session",
    installNotAvailable: "Installation is not available in this browser yet."
  },
  hi: {
    app: "भक्ति नाम जप",
    tagline: "आपकी दैनिक साधना के लिए शांत स्थान",
    home: "मुखपृष्ठ",
    chant: "नाम जप",
    stats: "आँकड़े",
    games: "खेल",
    settings: "सेटिंग्स",
    more: "और",
    language: "भाषा",
    theme: "थीम",
    mantra: "मंत्र",
    day: "दिन",
    night: "रात",
    system: "सिस्टम",
    welcome: "आपकी साधना में आपका स्वागत है",
    welcomeSub: "शांत मन से जप करें। हर स्पर्श गिना जाता है और इस डिवाइस पर सहेजा जाता है।",
    today: "आज",
    total: "कुल",
    malas: "मालाएँ",
    mala: "माला",
    progress: "दैनिक प्रगति",
    target: "दैनिक लक्ष्य",
    remaining: "बाकी",
    startChant: "नाम जप शुरू करें",
    continueChant: "जप जारी रखें",
    tapHint: "माला या इस क्षेत्र में कहीं भी स्पर्श करें",
    tapCount: "जप के लिए स्पर्श करें",
    currentMala: "वर्तमान माला",
    elapsed: "समय",
    recent: "हाल का जप",
    noHistory: "आपका जप इतिहास यहाँ दिखाई देगा।",
    timer: "टाइमर",
    timers: "टाइमर",
    countUp: "आगे गिनें",
    countdown: "उलटी गिनती",
    minutes: "मिनट",
    start: "शुरू करें",
    pause: "रोकें",
    resume: "फिर शुरू करें",
    finish: "समाप्त करें",
    reset: "रीसेट",
    timerDone: "टाइमर पूरा हुआ। एक शांत साँस लें।",
    fullscreen: "पूर्ण स्क्रीन",
    fullscreenBack: "पूर्ण स्क्रीन से बाहर",
    completed: "पूर्ण",
    weekly: "पिछले सात दिन",
    longest: "सबसे लंबा टाइमर सत्र",
    sessions: "टाइमर सत्र",
    targetHistory: "लक्ष्य में बदलाव",
    gamesTitle: "भक्ति खेल",
    gamesSub: "खेल के अंक वास्तविक नाम जप से अलग रखे जाते हैं।",
    bubbleTitle: "नाम बबल पॉप",
    bubbleDesc: "मंत्र बुलबुलों को स्पर्श करें। 20 तक पहुँचने पर राउंड पूरा होगा।",
    snakeTitle: "नाम स्नेक",
    snakeDesc: "मंत्र टैग इकट्ठा करें, किनारों से दूसरी ओर जाएँ और अपने शरीर से न टकराएँ।",
    play: "खेलें",
    score: "अंक",
    best: "सर्वश्रेष्ठ अंक",
    collected: "एकत्र मंत्र",
    instructionsBubble: "मंत्र बुलबुलों को स्पर्श करें। हर पॉप एक खेल अंक जोड़ता है, जप की गिनती नहीं।",
    instructionsSnake: "तीर कुंजियाँ, WASD, स्वाइप या दिशा बटन उपयोग करें। साँप चारों किनारों से दूसरी ओर जाता है।",
    pauseGame: "खेल रोकें",
    resumeGame: "खेल जारी रखें",
    restart: "फिर खेलें",
    exitGame: "खेल छोड़ें",
    gameOver: "खेल समाप्त",
    roundComplete: "राउंड पूरा हुआ",
    up: "ऊपर",
    down: "नीचे",
    left: "बाएँ",
    right: "दाएँ",
    profile: "प्रोफ़ाइल",
    login: "लॉगिन / पंजीकरण",
    logout: "लॉग आउट",
    guest: "अतिथि मोड",
    guestInfo: "अतिथि गतिविधि इसी ब्राउज़र के इस डिवाइस पर सहेजी जाती है।",
    account: "खाता",
    data: "डेटा प्रबंधन",
    export: "मेरा डेटा निर्यात करें",
    deleteAccount: "खाता और क्लाउड डेटा हटाएँ",
    clearGuest: "इस डिवाइस का अतिथि डेटा हटाएँ",
    merge: "लॉगिन के बाद इस डिवाइस का अतिथि जप जोड़ें",
    cloudReady: "क्लाउड खाता उपलब्ध",
    cloudMissing: "क्लाउड खाते के लिए Supabase सेटअप चाहिए। अतिथि मोड बिना इसके चलता है।",
    syncLocal: "इस डिवाइस पर सहेजा गया",
    syncPending: "स्थानीय रूप से सहेजा; सिंक की प्रतीक्षा में",
    syncing: "सुरक्षित रूप से सिंक हो रहा है…",
    synced: "क्लाउड डेटा अपडेट है",
    offline: "ऑफ़लाइन — गतिविधि स्थानीय रूप से सहेजी गई",
    syncError: "सिंक पूरा नहीं हुआ। स्थानीय डेटा सुरक्षित है; फिर प्रयास होगा।",
    save: "सेटिंग्स सहेजें",
    timezone: "समय क्षेत्र",
    targetSaved: "दैनिक लक्ष्य सहेजा गया।",
    themeChanged: "थीम बदल गई।",
    languageChanged: "भाषा बदल गई।",
    about: "परिचय",
    aboutText: "भक्ति नाम जप मंत्र दोहराने, पारंपरिक 108-मोती माला, व्यक्तिगत लक्ष्य और शांत प्रगति के लिए एक सरल भक्ति स्थान है।",
    aboutDetail: "दो वैकल्पिक खेल हल्की भक्ति गतिविधि हैं। उनके अंक वास्तविक जप में नहीं जुड़ते।",
    contact: "संपर्क करें",
    creator: "निर्माता",
    instagram: "इंस्टाग्राम",
    youtube: "यूट्यूब",
    privacy: "गोपनीयता",
    terms: "नियम",
    help: "सहायता",
    privacyText: "अतिथि जप और पसंद इस ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं। खाता सेट करने पर रिकॉर्ड आपके Supabase खाते में सिंक होते हैं। डेटा प्रबंधन से डेटा निर्यात या हटाएँ।",
    termsText: "इस ऐप का उपयोग व्यक्तिगत भक्ति के साधन के रूप में करें। खेल गतिविधि वास्तविक जप से अलग है। महत्वपूर्ण निर्यात किए गए रिकॉर्ड का अपना बैकअप रखें।",
    helpText: "माला या जप बटन स्पर्श करें। हर सफल स्पर्श एक जप जोड़ता है। 108वाँ स्पर्श माला पूरी करता है। टाइमर जप नहीं जोड़ते। खेल के अंक जप में नहीं जुड़ते।",
    noTarget: "प्रगति देखने के लिए सेटिंग्स में दैनिक लक्ष्य रखें।",
    noGames: "अभी कोई खेल सत्र नहीं।",
    email: "ईमेल",
    password: "पासवर्ड",
    name: "प्रदर्शित नाम",
    forgot: "पासवर्ड भूल गए?",
    signUp: "खाता बनाएँ",
    signIn: "साइन इन",
    sendReset: "रीसेट ईमेल भेजें",
    updatePassword: "नया पासवर्ड रखें",
    continueGuest: "अतिथि के रूप में जारी रखें",
    loginMergeInfo: "अतिथि इतिहास इस खाते में जोड़ा जा सकता है। स्थिर रिकॉर्ड ID डुप्लिकेट रोकती हैं।",
    cloudSetup: ".env में Supabase मान रखें और दिया हुआ SQL स्कीमा चलाएँ।",
    loginSuccess: "साइन इन हो गया।",
    signupSent: "खाता अनुरोध भेजा गया। पुष्टि चालू हो तो ईमेल देखें।",
    resetSent: "पासवर्ड रीसेट ईमेल का अनुरोध किया गया।",
    logoutSuccess: "लॉग आउट हो गया।",
    authError: "प्रमाणीकरण पूरा नहीं हुआ। विवरण और नेटवर्क जाँचें।",
    targetComplete: "दैनिक लक्ष्य पूरा हुआ। सुंदर साधना।",
    malaComplete: "एक माला पूरी हुई। आपकी साधना शांति लाए।",
    exportDone: "आपका डेटा निर्यात तैयार है।",
    deleteConfirm: "यह खाता और क्लाउड रिकॉर्ड स्थायी रूप से हटाएगा। जारी रखें?",
    clearConfirm: "यह डिवाइस का अतिथि डेटा स्थायी रूप से हटाएगा। जारी रखें?",
    deleteFailed: "खाता हटाया नहीं जा सका। डेटा साफ़ नहीं किया गया।",
    deleteSuccess: "खाता हटाने का अनुरोध हुआ और स्थानीय खाता रिकॉर्ड साफ़ हुए।",
    clearSuccess: "इस डिवाइस से अतिथि रिकॉर्ड साफ़ हुए।",
    storageError: "स्थानीय स्टोरेज यह क्रिया सहेज नहीं सका। ब्राउज़र स्टोरेज जाँचें।",
    install: "ऐप इंस्टॉल करें",
    installHelp: "ब्राउज़र का Install या Add to Home Screen विकल्प उपयोग करें।",
    startError: "टाइमर की सही अवधि चुनें।",
    noAccount: "अतिथि",
    chartCount: "जप",
    titlePrivacy: "गोपनीयता जानकारी",
    titleTerms: "उपयोग की शर्तें",
    titleHelp: "सहायता",
    scoreSeparate: "खेल के अंक जप की गिनती में नहीं जुड़ते।",
    close: "बंद करें",
    themes: "थीम",
    moreSettings: "और सेटिंग्स",
    haptics: "हैप्टिक स्पर्श",
    hapticsDesc: "उपलब्ध होने पर हर जप पर छोटा कंपन।",
    on: "चालू",
    off: "बंद",
    customName: "कस्टम मंत्र या नाम",
    customHint: "नाम या मंत्र लिखें। इसे केवल पाठ की तरह दिखाया जाएगा।",
    saveCustom: "कस्टम नाम चुनें",
    snakeSettings: "स्नेक सेटिंग्स",
    speed: "गति",
    slow: "धीमी",
    fast: "तेज़",
    snakeColor: "साँप का रंग",
    dataBackup: "डेटा बैकअप",
    full: "पूर्ण",
    undo: "पूर्ववत",
    target108: "दैनिक लक्ष्य 108 रखें",
    resetTimer: "टाइमर रीसेट करें",
    target108Set: "दैनिक लक्ष्य 108 रखा गया।",
    undoDone: "पिछला जप पूर्ववत किया गया।",
    undoEmpty: "पूर्ववत करने के लिए कोई जप नहीं है।",
    customSaved: "कस्टम मंत्र चुना गया।",
    supportEmailMissing: ".env में VITE_SUPPORT_EMAIL रखें।",
    resultCount: "सत्र मंत्र",
    bestScore: "सर्वश्रेष्ठ अंक",
    sessionCount: "टाइमर सत्र",
    installNotAvailable: "इस ब्राउज़र में इंस्टॉल अभी उपलब्ध नहीं है।"
  }
};

const state = {
  ready: false,
  page: "home",
  lang: "en",
  prefs: { ...DEFAULT_PREFS },
  timer: null,
  user: null,
  profileKey: "guest",
  events: [],
  games: [],
  timerSessions: [],
  chantSessionId: null,
  game: null,
  moreOpen: false,
  fullscreen: false,
  syncStatus: "local",
  syncBusy: false,
  mergeOnLogin: false,
  authMode: "login",
  finishingTimer: false
};

const t = (key) => TEXT[state.lang]?.[key] || TEXT.en[key] || key;
const esc = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[character]));

const uuid = () => {
  if (crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
    const random = Math.random() * 16 | 0;
    return (character === "x" ? random : (random & 3 | 8)).toString(16);
  });
};

const supportCandidate = String(import.meta.env.VITE_SUPPORT_EMAIL || "").trim();
const SUPPORT_EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(supportCandidate)
  ? supportCandidate
  : "";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
const cloudConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const supabase = cloudConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

class LocalDB {
  constructor() {
    this.db = null;
  }

  open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const database = request.result;

        for (const name of ["meta", "events", "games", "timers", "queue"]) {
          if (!database.objectStoreNames.contains(name)) {
            const store = database.createObjectStore(name, {
              keyPath: name === "meta" ? "key" : "id"
            });

            if (name !== "meta" && name !== "queue") {
              store.createIndex("by_user", "user_id");
            }
          }
        }
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onerror = () => reject(request.error);
    });
  }

  get(storeName, key) {
    return new Promise((resolve, reject) => {
      const request = this.db.transaction(storeName)
        .objectStore(storeName)
        .get(key);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  all(storeName) {
    return new Promise((resolve, reject) => {
      const request = this.db.transaction(storeName)
        .objectStore(storeName)
        .getAll();

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  put(storeName, record) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, "readwrite");
      transaction.objectStore(storeName).put(record);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  delete(storeName, key) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, "readwrite");
      transaction.objectStore(storeName).delete(key);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async meta(key, fallback = null) {
    const row = await this.get("meta", key);
    return row ? row.value : fallback;
  }

  setMeta(key, value) {
    return this.put("meta", { key, value });
  }

  saveQueued(storeName, record, kind) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName, "queue"], "readwrite");
      transaction.objectStore(storeName).put(record);
      transaction.objectStore("queue").put({
        id: `${kind}:${record.id}`,
        kind,
        record_id: record.id,
        queued_at: new Date().toISOString()
      });
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  deleteEventForUndo(eventId, queueCloudDelete) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(["events", "queue"], "readwrite");
      transaction.objectStore("events").delete(eventId);

      const queue = transaction.objectStore("queue");
      queue.delete(`event:${eventId}`);

      if (queueCloudDelete) {
        queue.put({
          id: `delete-event:${eventId}`,
          kind: "delete-event",
          record_id: eventId,
          queued_at: new Date().toISOString()
        });
      }

      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  deleteGuestRecords() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(
        ["events", "games", "timers", "queue"],
        "readwrite"
      );

      for (const storeName of ["events", "games", "timers"]) {
        const store = transaction.objectStore(storeName);
        const request = store.getAll();

        request.onsuccess = () => {
          request.result
            .filter((record) => !record.user_id)
            .forEach((record) => store.delete(record.id));
        };
      }

      const queueStore = transaction.objectStore("queue");
      const queueRequest = queueStore.getAll();

      queueRequest.onsuccess = () => {
        queueRequest.result
          .filter((item) => item.kind && item.record_id)
          .forEach((item) => queueStore.delete(item.id));
      };

      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  }

  deleteUserRecords(userId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(
        ["events", "games", "timers", "queue"],
        "readwrite"
      );

      for (const storeName of ["events", "games", "timers"]) {
        const store = transaction.objectStore(storeName);
        const request = store.getAll();

        request.onsuccess = () => {
          request.result
            .filter((record) => record.user_id === userId)
            .forEach((record) => store.delete(record.id));
        };
      }

      const queueStore = transaction.objectStore("queue");
      const queueRequest = queueStore.getAll();

      queueRequest.onsuccess = () => {
        queueRequest.result
          .filter((item) => item.kind && item.record_id)
          .forEach((item) => queueStore.delete(item.id));
      };

      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  }
}

const db = new LocalDB();
const toastHost = document.createElement("div");
toastHost.id = "toastHost";
toastHost.setAttribute("aria-live", "polite");
toastHost.setAttribute("aria-atomic", "false");
document.body.append(toastHost);

let timerPulse = null;
let syncDebounce = null;
let bubbleInterval = null;
let bubbleFieldRef = null;
let snakeRAF = null;
let snakeCanvasRef = null;
let snakeAccumulator = 0;
let snakeLastFrame = 0;
let swipeStart = null;
let installPrompt = null;

function profileKey(user = state.user) {
  return user?.id || "guest";
}

function prefsKey() {
  return `prefs:${state.profileKey}`;
}

function timerKey() {
  return `timer:${state.profileKey}`;
}

function sessionKey() {
  return `chant-session:${state.profileKey}`;
}

function locale() {
  return state.lang === "hi" ? "hi-IN" : "en-US";
}

function cleanMantra(value) {
  return String(value || "")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, 100);
}

function normalizePrefs(raw = {}) {
  const prefs = { ...DEFAULT_PREFS, ...(raw || {}) };

  if (!["en", "hi"].includes(prefs.language)) prefs.language = "en";

  if (!["light", "dark", "system", ...Object.keys(THEME_PRESETS)].includes(prefs.theme)) {
    prefs.theme = "shyam";
  }

  if (prefs.mantra !== "custom" && !MANTRAS.some((item) => item.id === prefs.mantra)) {
    prefs.mantra = DEFAULT_PREFS.mantra;
  }

  prefs.customMantra = cleanMantra(prefs.customMantra);
  prefs.target = Math.max(0, Math.min(10000000, Number(prefs.target) || 0));
  prefs.countdownMinutes = Math.max(1, Math.min(720, Number(prefs.countdownMinutes) || 15));
  prefs.snakeSpeed = Math.max(1, Math.min(10, Number(prefs.snakeSpeed) || 5));

  if (!/^#[0-9a-fA-F]{6}$/.test(String(prefs.snakeColor))) {
    prefs.snakeColor = DEFAULT_PREFS.snakeColor;
  }

  try {
    new Intl.DateTimeFormat("en", { timeZone: prefs.timezone }).format();
  } catch {
    prefs.timezone = TZ_DEFAULT;
  }

  if (!Array.isArray(prefs.targetHistory)) prefs.targetHistory = [];

  return prefs;
}

function currentTheme() {
  if (THEME_PRESETS[state.prefs.theme]) return THEME_PRESETS[state.prefs.theme];
  if (state.prefs.theme === "light" || state.prefs.theme === "dark") return state.prefs.theme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function currentPalette() {
  if (THEME_PRESETS[state.prefs.theme]) return state.prefs.theme;
  return currentTheme() === "dark" ? "shyam" : "prabhat";
}

function currentMantra() {
  if (state.prefs.mantra === "custom") {
    const value = cleanMantra(state.prefs.customMantra);
    const fallback = state.lang === "hi" ? "कस्टम मंत्र" : "Custom mantra";

    return {
      id: "custom",
      en: value || fallback,
      hi: value || fallback,
      text: value || fallback
    };
  }

  const selected = MANTRAS.find((item) => item.id === state.prefs.mantra) || MANTRAS[0];

  return {
    ...selected,
    text: state.lang === "hi" ? selected.hi : selected.en
  };
}

function eventMantraText(event) {
  const saved = String(event.mantra || "");
  const item = MANTRAS.find((mantra) =>
    mantra.id === saved || mantra.en === saved || mantra.hi === saved
  );

  if (!item) return event.mantra_text || saved;
  return state.lang === "hi" ? item.hi : item.en;
}

function safeSnakeColor() {
  const value = String(state.prefs.snakeColor || "");
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#c98342";
}

function lightenHex(hex, amount = 0.3) {
  const value = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#c98342";
  const channel = (index) => {
    const number = parseInt(value.slice(index, index + 2), 16);
    return Math.round(number + (255 - number) * amount);
  };

  return `rgb(${channel(1)}, ${channel(3)}, ${channel(5)})`;
}

function snakeStepInterval() {
  const speed = Math.max(1, Math.min(10, Number(state.prefs.snakeSpeed) || 5));
  return Math.max(60, 240 - (speed - 1) * 20);
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString(locale());
}

function formatDuration(milliseconds) {
  const seconds = Math.max(0, Math.floor((milliseconds || 0) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  const pad = (number) => String(number).padStart(2, "0");

  return hours
    ? `${pad(hours)}:${pad(minutes)}:${pad(remainder)}`
    : `${pad(minutes)}:${pad(remainder)}`;
}

function dateKey(dateValue, timezone = state.prefs.timezone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(dateValue));

  const get = (type) => parts.find((part) => part.type === type)?.value || "00";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function dateOffsetKey(offset) {
  const [year, month, day] = dateKey(Date.now()).split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day - offset, 12));

  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function formatDate(value) {
  return new Intl.DateTimeFormat(locale(), {
    dateStyle: "medium",
    timeZone: state.prefs.timezone
  }).format(new Date(value));
}

function isActiveOwner(record) {
  return state.user
    ? record.user_id === state.user.id
    : !record.user_id;
}

function getTimerElapsed() {
  const timer = state.timer;
  if (!timer) return 0;

  if (timer.status === "running" && timer.lastActiveAt) {
    return timer.elapsedMs + Math.max(0, Date.now() - timer.lastActiveAt);
  }

  return timer.elapsedMs || 0;
}

function stats() {
  const todayDate = dateKey(Date.now());
  const today = state.events.filter((event) => dateKey(event.created_at) === todayDate).length;
  const total = state.events.length;
  const target = Number(state.prefs.target) || 0;
  const loggedTime = state.timerSessions.reduce(
    (sum, session) => sum + (Number(session.duration_ms) || 0),
    0
  );
  const activeTime = loggedTime + getTimerElapsed();
  const countsByDay = new Map();

  for (const event of state.events) {
    const key = dateKey(event.created_at);
    countsByDay.set(key, (countsByDay.get(key) || 0) + 1);
  }

  const week = Array.from({ length: 7 }, (_, index) => {
    const key = dateOffsetKey(6 - index);
    const date = new Date(`${key}T12:00:00Z`);

    return {
      key,
      label: new Intl.DateTimeFormat(locale(), {
        weekday: "short",
        timeZone: "UTC"
      }).format(date),
      count: countsByDay.get(key) || 0
    };
  });

  return {
    today,
    total,
    malas: Math.floor(total / MALASIZE),
    malaProgress: total % MALASIZE,
    todayMalas: Math.floor(today / MALASIZE),
    target,
    remaining: Math.max(0, target - today),
    percent: target ? Math.min(100, Math.round(today / target * 100)) : 0,
    activeTime,
    week
  };
}

function toast(message) {
  if (!toastHost) return;

  const node = document.createElement("div");
  node.className = "toast";
  node.setAttribute("role", "status");
  node.textContent = message;
  toastHost.append(node);

  setTimeout(() => node.remove(), 3600);
}

function setSyncBadge() {
  const badge = document.querySelector("#syncBadge");
  if (!badge) return;

  let message = t("syncLocal");

  if (!navigator.onLine) message = t("offline");
  else if (state.syncStatus === "busy") message = t("syncing");
  else if (state.syncStatus === "error") message = t("syncError");
  else if (state.user && cloudConfigured && state.syncStatus === "ok") message = t("synced");
  else if (state.user && cloudConfigured) message = t("syncPending");

  badge.textContent = message;
  badge.dataset.status = state.syncStatus;
}

function defaultTimer() {
  return {
    mode: "up",
    status: "idle",
    durationMs: (Number(state.prefs.countdownMinutes) || 15) * 60000,
    elapsedMs: 0,
    lastActiveAt: null,
    startedAt: null,
    recordId: null
  };
}

function renderHeader() {
  const active = (page) => state.page === page ? "active" : "";
  const menu = `
    <a href="#profile" data-nav="profile">${t("profile")}</a>
    <a href="#settings" data-nav="settings">${t("settings")}</a>
    <a href="#stats" data-nav="stats">${t("stats")}</a>
    <a href="#data" data-nav="data">${t("data")}</a>
    <a href="#about" data-nav="about">${t("about")}</a>
    <a href="#contact" data-nav="contact">${t("contact")}</a>
    <a href="#help" data-nav="help">${t("help")}</a>
    <a href="#privacy" data-nav="privacy">${t("privacy")}</a>
    <a href="#terms" data-nav="terms">${t("terms")}</a>
    ${state.user
      ? `<button class="menu-logout" data-action="logout">${t("logout")}</button>`
      : `<a href="#auth" data-nav="auth">${t("login")}</a>`}`;

  return `
    <header class="site-header">
      <div class="header-main">
        <a class="brand" href="#home" data-nav="home" aria-label="${t("app")}">
          <span class="brand-mark" aria-hidden="true">ॐ</span>
          <span>
            <strong>${t("app")}</strong>
            <small>${t("tagline")}</small>
          </span>
        </a>

        <div class="header-controls">
          <label class="mantra-picker">
            <span>${t("mantra")}</span>
            <select id="mantraSelect" aria-label="${t("mantra")}">
              ${MANTRAS.map((mantra) => `
                <option value="${mantra.id}" ${state.prefs.mantra === mantra.id ? "selected" : ""}>
                  ${esc(state.lang === "hi" ? mantra.hi : `${mantra.en} · ${mantra.hi}`)}
                </option>
              `).join("")}
              <option value="custom" ${state.prefs.mantra === "custom" ? "selected" : ""}>
                ${t("customName")}
              </option>
            </select>
          </label>

          <button class="icon-button" data-action="toggle-language"
            aria-label="${t("language")}" title="${t("language")}">
            ${state.lang === "hi" ? "हिंदी" : "EN"}
          </button>

          <button class="icon-button theme-button" data-action="toggle-theme"
            aria-label="${t("theme")}" title="${t("theme")}">
            ${currentTheme() === "dark" ? "☾" : "☀"}
          </button>

          <details class="more-menu">
            <summary aria-label="${t("more")}" title="${t("more")}">•••</summary>
            <div class="menu-panel">${menu}</div>
          </details>
        </div>
      </div>

      <nav class="main-nav" aria-label="${t("app")}">
        <a class="${active("home")}" href="#home" data-nav="home">${t("home")}</a>
        <a class="${active("chant")}" href="#chant" data-nav="chant">${t("chant")}</a>
        <a class="${active("stats")}" href="#stats" data-nav="stats">${t("stats")}</a>
        <a class="${active("games")}" href="#games" data-nav="games">${t("games")}</a>
        <a class="${active("settings")}" href="#settings" data-nav="settings">${t("settings")}</a>
        <span class="nav-account">${state.user ? esc(state.user.email || t("account")) : t("guest")}</span>
      </nav>

      <div id="syncBadge" class="sync-badge" role="status"></div>
    </header>`;
}

function renderStatsStrip(data) {
  return `
    <section class="stat-strip" aria-label="${t("stats")}">
      <article class="mini-stat">
        <span>${t("today")}</span>
        <strong>${formatNumber(data.today)}</strong>
        <small>${t("chartCount")}</small>
      </article>
      <article class="mini-stat">
        <span>${t("mala")}</span>
        <strong>${formatNumber(data.todayMalas)}</strong>
        <small>${t("completed")}</small>
      </article>
      <article class="mini-stat">
        <span>${t("total")}</span>
        <strong>${formatNumber(data.total)}</strong>
        <small>${t("chartCount")}</small>
      </article>
      <article class="mini-stat">
        <span>${t("time")}</span>
        <strong id="timeStatValue">${formatDuration(data.activeTime)}</strong>
        <small>${t("timer")}</small>
      </article>
    </section>`;
}

function renderMala(total) {
  const remainder = total % MALASIZE;
  const progress = total === 0 ? 0 : (remainder === 0 ? MALASIZE : remainder);
  const malaNumber = Math.max(1, Math.ceil(total / MALASIZE));

  const beads = Array.from({ length: MALASIZE }, (_, index) => `
    <span class="bead ${index < progress ? "active" : ""}"
      style="--a:${index * 360 / MALASIZE}deg"
      aria-hidden="true"></span>
  `).join("");

  return `
    <div class="mala-ring" role="img"
      aria-label="${formatNumber(progress)} ${t("of")} 108, ${t("currentMala")} ${formatNumber(malaNumber)}">
      ${beads}
      <div class="mala-center">
        <span class="mala-lotus" aria-hidden="true">❋</span>
        <strong class="chant-total">${formatNumber(progress)}</strong>
        <span class="mala-of">${t("of")} 108</span>
        <small>${t("mala")} ${formatNumber(malaNumber)}</small>
        <div class="mala-divider" aria-hidden="true"><span>❋</span></div>
        <span class="mala-mantra">${esc(currentMantra().text)}</span>
      </div>
    </div>`;
}

function renderChant() {
  const data = stats();

  return `
    <div class="page-wrap chant-page">
      <section class="chant-stage" id="chantView">
        <button class="button secondary fullscreen-back" data-action="fullscreen-back" hidden>
          ${t("fullscreenBack")}
        </button>

        <div class="chant-hit-area" data-chant-area tabindex="0"
          role="group" aria-label="${t("tapHint")}">
          <p class="tap-hint">${t("tapHint")}</p>

          ${renderMala(data.total)}

          <button id="tapCount" class="button count-button" data-action="chant"
            aria-label="${t("tapCount")}">
            <span class="count-button-mark" aria-hidden="true">◉</span>
            ${t("tapCount")}
          </button>

          <p class="mala-caption">${formatNumber(data.malaProgress)} ${t("of")} 108</p>
        </div>
      </section>

      ${renderStatsStrip(data)}

      <section class="chant-control-row" aria-label="${t("settings")}">
        <button class="control-button" data-action="fullscreen">
          <span class="control-icon" aria-hidden="true">⛶</span>
          <span>${t("full")}</span>
        </button>

        <button class="control-button" data-action="undo" ${state.events.length ? "" : "disabled"}>
          <span class="control-icon" aria-hidden="true">↶</span>
          <span>${t("undo")}</span>
        </button>

        <button class="control-button target-control" data-action="set-target-108"
          aria-label="${t("target108")}" title="${t("target108")}">
          <span class="control-icon" aria-hidden="true">◎</span>
          <span>108</span>
        </button>

        <button class="control-button" data-action="timer-reset"
          aria-label="${t("resetTimer")}" title="${t("resetTimer")}">
          <span class="control-icon" aria-hidden="true">↻</span>
          <span>${t("reset")}</span>
        </button>

        <button class="control-button" data-action="open-more" aria-haspopup="dialog">
          <span class="control-icon" aria-hidden="true">•••</span>
          <span>${t("more")}</span>
        </button>
      </section>
    </div>`;
}

function renderTimer() {
  const timer = state.timer || defaultTimer();
  const elapsed = getTimerElapsed();
  const remaining = Math.max(0, (timer.durationMs || 0) - elapsed);
  const shown = timer.mode === "down" ? remaining : elapsed;
  const running = timer.status === "running";
  const paused = timer.status === "paused";
  const complete = timer.status === "complete";
  const progress = timer.mode === "down" && timer.durationMs
    ? Math.min(100, Math.round(elapsed / timer.durationMs * 100))
    : 0;

  return `
    <section class="card timer-card">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${t("timers")}</p>
          <h3>${t("timer")}</h3>
        </div>
        <span class="timer-status">${complete ? t("timerDone") : paused ? t("pause") : ""}</span>
      </div>

      <div class="timer-modes" role="group" aria-label="${t("timer")}">
        <button class="${timer.mode === "up" ? "selected" : ""}"
          data-action="timer-mode" data-mode="up"
          ${running || paused ? "disabled" : ""}>
          ${t("countUp")}
        </button>
        <button class="${timer.mode === "down" ? "selected" : ""}"
          data-action="timer-mode" data-mode="down"
          ${running || paused ? "disabled" : ""}>
          ${t("countdown")}
        </button>
      </div>

      ${timer.mode === "down" ? `
        <label class="duration-field">
          ${t("minutes")}
          <input id="timerMinutes" type="number" min="1" max="720"
            value="${Math.max(1, Math.round((timer.durationMs || 900000) / 60000))}"
            ${running || paused ? "disabled" : ""}>
        </label>
      ` : ""}

      <div class="timer-readout" id="timerValue" aria-live="polite">
        ${formatDuration(shown)}
      </div>

      ${timer.mode === "down"
        ? `<div class="progress-track"><span id="timerProgress" style="width:${progress}%"></span></div>`
        : ""}

      <div class="timer-actions">
        ${running
          ? `<button class="button secondary" data-action="timer-pause">${t("pause")}</button>`
          : paused
            ? `<button class="button primary" data-action="timer-resume">${t("resume")}</button>`
            : `<button class="button primary" data-action="timer-start">${t("start")}</button>`}

        ${(running || paused)
          ? `<button class="button secondary" data-action="timer-finish">${t("finish")}</button>`
          : ""}

        <button class="button quiet" data-action="timer-reset">${t("reset")}</button>
      </div>
    </section>`;
}

function renderHome() {
  const data = stats();
  const recent = [...state.events]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 5);

  return `
    <div class="page-wrap">
      <section class="welcome-panel">
        <div class="welcome-copy">
          <p class="eyebrow">${t("app")}</p>
          <h1>${t("welcome")}</h1>
          <p>${t("welcomeSub")}</p>
          <p class="hero-mantra">${esc(currentMantra().text)}</p>
          <div class="hero-actions">
            <a class="button primary" href="#chant" data-nav="chant">${t("startChant")}</a>
            <a class="button secondary" href="#games" data-nav="games">${t("gamesTitle")}</a>
          </div>
        </div>
        <div class="welcome-mark" aria-hidden="true"><span>ॐ</span><i></i><i></i><i></i></div>
      </section>

      <section class="dashboard-grid">
        <article class="card daily-card">
          <div class="section-heading">
            <div><p class="eyebrow">${t("progress")}</p><h2>${t("today")}</h2></div>
            <span class="today-count">${formatNumber(data.today)}</span>
          </div>

          ${data.target
            ? `<div class="progress-track large"><span style="width:${data.percent}%"></span></div>
               <div class="progress-copy">
                 <span>${data.percent}%</span>
                 <span>${formatNumber(data.remaining)} ${t("remaining")}</span>
               </div>
               <p class="subtle">${t("target")}: ${formatNumber(data.target)}</p>`
            : `<p class="subtle">${t("noTarget")}</p>`}

          <a class="text-link" href="#settings" data-nav="settings">${t("settings")} →</a>
        </article>

        <article class="card lifetime-card">
          <p class="eyebrow">${t("total")}</p>
          <strong class="lifetime-number">${formatNumber(data.total)}</strong>
          <div class="lifetime-foot">
            <span>${formatNumber(data.malas)} ${t("malas")}</span>
            <span>${formatNumber(data.malaProgress)} / 108</span>
          </div>
          <a class="text-link" href="#stats" data-nav="stats">${t("stats")} →</a>
        </article>
      </section>

      <section class="dashboard-grid lower-grid">
        <article class="card timer-summary">
          <p class="eyebrow">${t("timer")}</p>
          <h2>${formatDuration(data.activeTime)}</h2>
          <p class="subtle">${t("helpText")}</p>
          <button class="button secondary" data-action="open-more">${t("timers")}</button>
        </article>

        <article class="card recent-card">
          <div class="section-heading">
            <div><p class="eyebrow">${t("recent")}</p><h3>${t("recent")}</h3></div>
            <a class="text-link" href="#stats" data-nav="stats">${t("stats")} →</a>
          </div>

          ${recent.length
            ? `<ul class="recent-list">${recent.map((event) => `
                <li>
                  <span class="recent-dot"></span>
                  <span>${esc(eventMantraText(event))}</span>
                  <time>${new Intl.DateTimeFormat(locale(), {
                    hour: "numeric",
                    minute: "2-digit",
                    timeZone: state.prefs.timezone
                  }).format(new Date(event.created_at))}</time>
                </li>
              `).join("")}</ul>`
            : `<p class="empty-state">${t("noHistory")}</p>`}
        </article>
      </section>

      ${renderStatsStrip(data)}
    </div>`;
}

function renderStats() {
  const data = stats();
  const maximum = Math.max(1, ...data.week.map((day) => day.count));
  const longest = Math.max(0, ...state.timerSessions.map((item) => Number(item.duration_ms) || 0));
  const targetHistory = (state.prefs.targetHistory || []).slice(-6).reverse();
  const games = [...state.games]
    .sort((a, b) => (b.started_at || "").localeCompare(a.started_at || ""))
    .slice(0, 8);

  return `
    <div class="page-wrap">
      <section class="page-intro">
        <p class="eyebrow">${t("stats")}</p>
        <h1>${t("stats")}</h1>
      </section>

      ${renderStatsStrip(data)}

      <section class="dashboard-grid stats-main-grid">
        <article class="card">
          <div class="section-heading">
            <div><p class="eyebrow">${t("progress")}</p><h2>${t("today")}</h2></div>
            <strong>${formatNumber(data.percent)}%</strong>
          </div>
          ${data.target
            ? `<div class="progress-track large"><span style="width:${data.percent}%"></span></div>
               <p>${formatNumber(data.today)} / ${formatNumber(data.target)} ·
               ${formatNumber(data.remaining)} ${t("remaining")}</p>`
            : `<p>${t("noTarget")}</p>`}
        </article>

        <article class="card">
          <p class="eyebrow">${t("currentMala")}</p>
          <h2>${formatNumber(data.malaProgress)} / 108</h2>
          <div class="progress-track">
            <span style="width:${Math.round(data.malaProgress / 108 * 100)}%"></span>
          </div>
          <p>${formatNumber(data.malas)} ${t("malas")}</p>
        </article>
      </section>

      <article class="card chart-card">
        <div class="section-heading">
          <div><p class="eyebrow">${t("weekly")}</p><h2>${t("weekly")}</h2></div>
        </div>

        <div class="week-chart" role="img" aria-label="${t("weekly")}">
          ${data.week.map((day) => `
            <div class="chart-column"
              title="${esc(day.label)}: ${formatNumber(day.count)} ${t("chartCount")}">
              <span class="chart-value">${day.count ? formatNumber(day.count) : ""}</span>
              <div class="chart-bar-wrap">
                <span class="chart-bar"
                  style="height:${Math.max(day.count ? 7 : 0, day.count / maximum * 100)}%">
                </span>
              </div>
              <span class="chart-label">${esc(day.label)}</span>
            </div>
          `).join("")}
        </div>
      </article>

      <section class="dashboard-grid">
        <article class="card">
          <p class="eyebrow">${t("elapsed")}</p>
          <h2>${formatDuration(data.activeTime)}</h2>
          <div class="detail-row"><span>${t("sessions")}</span>
            <strong>${formatNumber(state.timerSessions.length)}</strong></div>
          <div class="detail-row"><span>${t("longest")}</span>
            <strong>${formatDuration(longest)}</strong></div>
        </article>

        <article class="card">
          <p class="eyebrow">${t("targetHistory")}</p>
          <h2>${t("target")}</h2>
          ${targetHistory.length
            ? `<ul class="plain-list">${targetHistory.map((item) => `
                <li>${formatNumber(item.target)} · ${esc(formatDate(item.changed_at))}</li>
              `).join("")}</ul>`
            : `<p class="empty-state">${t("noTarget")}</p>`}
        </article>
      </section>

      <article class="card">
        <div class="section-heading">
          <div><p class="eyebrow">${t("games")}</p><h2>${t("gamesTitle")}</h2></div>
        </div>
        <p class="subtle">${t("scoreSeparate")}</p>
        ${games.length
          ? `<ul class="plain-list game-history">${games.map((item) => `
              <li>
                <span>${item.game === "bubble" ? t("bubbleTitle") : t("snakeTitle")}</span>
                <strong>${formatNumber(item.score)} · ${t("score")}</strong>
                <time>${esc(formatDate(item.started_at))}</time>
              </li>
            `).join("")}</ul>`
          : `<p class="empty-state">${t("noGames")}</p>`}
      </article>
    </div>`;
}

function renderGames() {
  return `
    <div class="page-wrap">
      <section class="page-intro">
        <p class="eyebrow">${t("games")}</p>
        <h1>${t("gamesTitle")}</h1>
        <p>${t("gamesSub")}</p>
      </section>

      <div class="game-cards">
        <article class="card game-card bubble-card">
          <span class="game-emblem" aria-hidden="true">ॐ</span>
          <p class="eyebrow">01</p>
          <h2>${t("bubbleTitle")}</h2>
          <p>${t("bubbleDesc")}</p>
          <button class="button primary" data-action="start-game" data-game="bubble">${t("play")}</button>
        </article>

        <article class="card game-card snake-card">
          <span class="game-emblem" aria-hidden="true">〰</span>
          <p class="eyebrow">02</p>
          <h2>${t("snakeTitle")}</h2>
          <p>${t("snakeDesc")}</p>
          <button class="button primary" data-action="start-game" data-game="snake">${t("play")}</button>
        </article>
      </div>

      <p class="separation-note">${t("scoreSeparate")}</p>
    </div>`;
}

function bestScore(kind) {
  return Math.max(
    0,
    ...state.games.filter((game) => game.game === kind).map((game) => Number(game.score) || 0),
    state.game?.kind === kind ? Number(state.game.score) || 0 : 0
  );
}

function renderPlay() {
  const game = state.game;
  if (!game) return renderGames();

  const isBubble = game.kind === "bubble";
  const best = bestScore(game.kind);

  const receipt = game.over
    ? `<div class="game-overlay">
         <article class="game-receipt" role="status">
           <p class="eyebrow">${isBubble && game.record.result === "complete" ? t("roundComplete") : t("gameOver")}</p>
           <h2>${isBubble && game.record.result === "complete" ? t("roundComplete") : t("gameOver")}</h2>
           <div class="receipt-score">
             <strong>${formatNumber(game.score)}</strong>
             <span>${isBubble ? t("score") : t("resultCount")}</span>
           </div>
           <p>${t("bestScore")}: <strong>${formatNumber(best)}</strong></p>
           <p class="subtle">${t("scoreSeparate")}</p>
           <div class="receipt-actions">
             <a class="button primary" href="#chant" data-nav="chant">${t("continueChant")}</a>
             <button class="button secondary" data-action="restart-game">${t("restart")}</button>
             <a class="button quiet" href="#games" data-nav="games">${t("gamesTitle")}</a>
           </div>
         </article>
       </div>`
    : "";

  return `
    <div class="page-wrap play-page">
      <div class="play-heading">
        <div>
          <p class="eyebrow">${isBubble ? t("bubbleTitle") : t("snakeTitle")}</p>
          <h1>${esc(currentMantra().text)}</h1>
        </div>
        <a class="button quiet" href="#games" data-nav="games">${t("exitGame")}</a>
      </div>

      <div class="game-toolbar card">
        <span>${t("score")}: <strong id="gameScore">${formatNumber(game.score)}</strong></span>
        <span>${t("best")}: <strong id="gameBest">${formatNumber(best)}</strong></span>
        <div class="toolbar-actions">
          ${game.over ? "" : `
            <button class="button secondary" data-action="pause-game">
              ${game.paused ? t("resumeGame") : t("pause")}
            </button>
          `}
          <button class="button quiet" data-action="restart-game">${t("restart")}</button>
        </div>
      </div>

      ${isBubble
        ? `<p class="game-instructions">${t("instructionsBubble")}</p>
           <div class="bubble-field-wrap">
             <div class="bubble-field ${game.paused ? "paused" : ""}" id="bubbleField"
               aria-label="${t("bubbleTitle")}">
               ${receipt}
               ${game.paused && !game.over ? `<div class="pause-overlay">${t("pauseGame")}</div>` : ""}
             </div>
           </div>`
        : `<p class="game-instructions">${t("instructionsSnake")}</p>
           <div class="snake-wrap">
             <div class="snake-board">
               <canvas id="snakeCanvas" width="480" height="480"
                 aria-label="${t("snakeTitle")}"></canvas>
               <div class="food-pill" id="snakeFood"
                 aria-label="${esc(currentMantra().text)}">${esc(currentMantra().text)}</div>
               ${receipt}
               ${game.paused && !game.over ? `<div class="pause-overlay">${t("pauseGame")}</div>` : ""}
             </div>
           </div>

           <div class="direction-pad" aria-label="${t("instructionsSnake")}">
             <button data-action="snake-dir" data-dir="up" aria-label="${t("up")}">↑</button>
             <div>
               <button data-action="snake-dir" data-dir="left" aria-label="${t("left")}">←</button>
               <button data-action="snake-dir" data-dir="down" aria-label="${t("down")}">↓</button>
               <button data-action="snake-dir" data-dir="right" aria-label="${t("right")}">→</button>
             </div>
           </div>

           <div class="snake-score-pop" role="status" aria-live="polite">
             <span>${t("score")}</span>
             <strong id="snakeScoreFloat">${formatNumber(game.score)}</strong>
             <span>${t("collected")}</span>
           </div>`
      }
    </div>`;
}

function renderThemeChoices() {
  const themes = [
    ["prabhat", "themePrabhat"],
    ["shyam", "themeShyam"],
    ["ratri", "themeRatri"],
    ["kashi", "themeKashi"],
    ["tulsi", "themeTulsi"],
    ["keli-kunj", "themeKeliKunj"],
    ["bhagwa", "themeBhagwa"],
    ["system", "system"]
  ];

  return `
    <div class="theme-grid">
      ${themes.map(([id, label]) => `
        <button class="theme-chip ${state.prefs.theme === id ? "selected" : ""}"
          data-action="set-theme" data-theme="${id}"
          aria-pressed="${state.prefs.theme === id}">
          ${id === "system" ? t("system") : t(label)}
        </button>
      `).join("")}
    </div>`;
}

function renderMoreSheet() {
  if (!state.moreOpen) return "";

  return `
    <div class="sheet-backdrop" data-action="close-more">
      <section class="more-sheet" role="dialog" aria-modal="true"
        aria-labelledby="moreSheetTitle" data-no-count>
        <div class="sheet-handle" aria-hidden="true"></div>

        <header class="sheet-head">
          <div>
            <p class="eyebrow">${t("settings")}</p>
            <h2 id="moreSheetTitle">${t("moreSettings")}</h2>
          </div>
          <button class="sheet-close" data-action="close-more"
            aria-label="${t("close")}">×</button>
        </header>

        <div class="sheet-content">
          <section class="more-section">
            <h3>${t("themes")}</h3>
            ${renderThemeChoices()}
          </section>

          <section class="more-section setting-row">
            <div>
              <h3>${t("haptics")}</h3>
              <p>${t("hapticsDesc")}</p>
            </div>
            <button class="settings-toggle" data-action="toggle-haptics"
              aria-pressed="${Boolean(state.prefs.haptics)}">
              ${state.prefs.haptics ? t("on") : t("off")}
            </button>
          </section>

          <section class="more-section">
            <h3>${t("customName")}</h3>
            <p class="subtle">${t("customHint")}</p>
            <div class="custom-mantra-row">
              <input id="customMantraInput" type="text" maxlength="100"
                value="${esc(state.prefs.customMantra || "")}"
                placeholder="${t("customName")}" aria-label="${t("customName")}">
              <button class="button secondary" data-action="save-custom-mantra">
                ${t("saveCustom")}
              </button>
            </div>
          </section>

          <section class="more-section">
            <h3>${t("snakeSettings")}</h3>
            <div class="snake-personal-grid">
              <label class="speed-setting">
                <span>${t("speed")}: <strong id="snakeSpeedValue">${formatNumber(state.prefs.snakeSpeed)}</strong></span>
                <input id="snakeSpeed" type="range" min="1" max="10" step="1"
                  value="${state.prefs.snakeSpeed}">
                <span class="range-labels">
                  <span>${t("slow")}</span><span>${t("fast")}</span>
                </span>
              </label>

              <label class="color-setting">
                <span>${t("snakeColor")}</span>
                <input id="snakeColor" type="color" value="${safeSnakeColor()}">
              </label>
            </div>
          </section>

          <section class="more-section">
            <h3>${t("timers")}</h3>
            ${renderTimer()}
          </section>

          <section class="more-section backup-section">
            <div>
              <h3>${t("dataBackup")}</h3>
              <p>${t("guestInfo")}</p>
            </div>
            <button class="button primary" data-action="export">${t("export")}</button>
          </section>
        </div>
      </section>
    </div>`;
}

function renderSettings() {
  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro">
        <p class="eyebrow">${t("settings")}</p>
        <h1>${t("settings")}</h1>
      </section>

      <form id="settingsForm" class="card form-card">
        <label>
          ${t("target")}
          <input name="target" type="number" min="0" max="10000000" step="1"
            value="${Number(state.prefs.target) || 0}">
        </label>

        <p class="field-hint">${t("noTarget")}</p>

        <label>
          ${t("timezone")}
          <input name="timezone" type="text" maxlength="80"
            value="${esc(state.prefs.timezone)}" autocomplete="off">
        </label>

        <label>
          ${t("minutes")}
          <input name="countdownMinutes" type="number" min="1" max="720"
            value="${state.prefs.countdownMinutes}">
        </label>

        <button class="button primary" type="submit">${t("save")}</button>
      </form>

      <article class="card">
        <p class="eyebrow">${t("themes")}</p>
        <h2>${t("theme")}</h2>
        ${renderThemeChoices()}
      </article>

      <article class="card install-card">
        <div>
          <p class="eyebrow">PWA</p>
          <h2>${t("install")}</h2>
          <p>${t("installHelp")}</p>
        </div>
        <button class="button secondary" data-action="install">${t("install")}</button>
      </article>

      <article class="card">
        <p class="eyebrow">${t("account")}</p>
        <h2>${state.user ? esc(state.user.email || t("account")) : t("guest")}</h2>
        <p>${cloudConfigured ? t("cloudReady") : t("cloudMissing")}</p>
        ${state.user
          ? `<a class="button secondary" href="#profile" data-nav="profile">${t("profile")}</a>`
          : `<a class="button secondary" href="#auth" data-nav="auth">${t("login")}</a>`}
      </article>
    </div>`;
}

function renderProfile() {
  if (!state.user) {
    return `
      <div class="page-wrap narrow-page">
        <section class="page-intro"><p class="eyebrow">${t("profile")}</p><h1>${t("guest")}</h1></section>
        <article class="card">
          <p>${t("guestInfo")}</p>
          <a class="button primary" href="#auth" data-nav="auth">${t("login")}</a>
        </article>
      </div>`;
  }

  const displayName = state.user.user_metadata?.display_name || state.user.email || t("account");

  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("profile")}</p><h1>${t("profile")}</h1></section>
      <article class="card profile-card">
        <div class="avatar">${esc(displayName.slice(0, 1).toUpperCase())}</div>
        <div>
          <h2>${esc(displayName)}</h2>
          <p>${esc(state.user.email || "")}</p>
        </div>
      </article>

      <article class="card danger-card">
        <h2>${t("deleteAccount")}</h2>
        <p>${t("deleteConfirm")}</p>
        <button class="button danger" data-action="delete-account">${t("deleteAccount")}</button>
      </article>
    </div>`;
}

function renderAuth() {
  const mode = state.authMode;
  const title = mode === "signup"
    ? t("signUp")
    : mode === "forgot"
      ? t("forgot")
      : mode === "update"
        ? t("updatePassword")
        : t("signIn");

  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("account")}</p><h1>${title}</h1></section>

      <article class="card auth-card">
        ${!cloudConfigured ? `<p class="notice">${t("cloudSetup")}</p>` : ""}

        <form id="authForm" data-mode="${esc(mode)}">
          ${mode === "signup" ? `
            <label>${t("name")}
              <input name="displayName" maxlength="80" autocomplete="name">
            </label>
          ` : ""}

          ${mode !== "update" ? `
            <label>${t("email")}
              <input name="email" type="email" maxlength="254" required autocomplete="email">
            </label>
          ` : ""}

          ${mode !== "forgot" ? `
            <label>${t("password")}
              <input name="password" type="password" minlength="8" required
                autocomplete="${mode === "signup" ? "new-password" : "current-password"}">
            </label>
          ` : ""}

          ${mode === "login" ? `
            <label class="check-row">
              <input name="merge" type="checkbox" checked>
              <span>${t("merge")}</span>
            </label>
            <p class="field-hint">${t("loginMergeInfo")}</p>
          ` : ""}

          <button class="button primary full-width" type="submit" ${cloudConfigured ? "" : "disabled"}>
            ${mode === "signup" ? t("signUp")
              : mode === "forgot" ? t("sendReset")
                : mode === "update" ? t("updatePassword")
                  : t("signIn")}
          </button>
        </form>

        <div class="auth-links">
          ${mode === "login" ? `
            <button class="text-link" data-action="auth-mode" data-mode="signup">${t("signUp")}</button>
            <button class="text-link" data-action="auth-mode" data-mode="forgot">${t("forgot")}</button>
          ` : `
            <button class="text-link" data-action="auth-mode" data-mode="login">${t("signIn")}</button>
          `}
        </div>

        <a class="button quiet" href="#home" data-nav="home">${t("continueGuest")}</a>
      </article>
    </div>`;
}

function renderData() {
  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("data")}</p><h1>${t("data")}</h1></section>

      <article class="card">
        <p>${state.user ? t("syncPending") : t("guestInfo")}</p>
        <p class="subtle">${t("privacyText")}</p>
        <button class="button primary" data-action="export">${t("export")}</button>

        ${state.user
          ? `<button class="button danger" data-action="delete-account">${t("deleteAccount")}</button>`
          : `<button class="button danger" data-action="clear-guest">${t("clearGuest")}</button>`}
      </article>

      <article class="card">
        <p class="eyebrow">${t("account")}</p>
        <p>${cloudConfigured ? t("cloudReady") : t("cloudMissing")}</p>
        ${state.user ? `<button class="button secondary" data-action="sync-now">${t("syncing")}</button>` : ""}
      </article>
    </div>`;
}

function renderSimplePage(page) {
  const content = {
    about: `
      <p>${t("aboutText")}</p>
      <p>${t("aboutDetail")}</p>
      <ul class="plain-list">
        <li>108-bead mala and daily targets</li>
        <li>Offline-first local chanting</li>
        <li>${t("bubbleTitle")} · ${t("snakeTitle")}</li>
      </ul>
    `,
    contact: `
      <p>${t("creator")}: <strong>Dinesh Suthar</strong></p>
      <div class="contact-links">
        <a class="button secondary" href="https://www.instagram.com/dk_suthar_004/"
          target="_blank" rel="noopener noreferrer">
          ${t("instagram")} · @dk_suthar_004 ↗
        </a>
        <a class="button secondary" href="https://www.youtube.com/@dk_suthar_004"
          target="_blank" rel="noopener noreferrer">
          ${t("youtube")} · @dk_suthar_004 ↗
        </a>
      </div>
    `,
    privacy: `<p>${t("privacyText")}</p>`,
    terms: `<p>${t("termsText")}</p>`,
    help: `
      <p>${t("helpText")}</p>
      <p class="support-email">
        <strong>${t("email")}:</strong>
        ${SUPPORT_EMAIL
          ? `<a href="mailto:${esc(SUPPORT_EMAIL)}">${esc(SUPPORT_EMAIL)}</a>`
          : `<span>${t("supportEmailMissing")}</span>`}
      </p>
    `
  };

  const titles = {
    about: t("about"),
    contact: t("contact"),
    privacy: t("titlePrivacy"),
    terms: t("titleTerms"),
    help: t("titleHelp")
  };

  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro">
        <p class="eyebrow">${t("app")}</p>
        <h1>${titles[page] || t("app")}</h1>
      </section>
      <article class="card prose">${content[page] || ""}</article>
    </div>`;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <span>© ${new Date().getFullYear()} ${t("app")}</span>
      <span>${t("creator")}: <a href="#contact" data-nav="contact">Dinesh Suthar</a></span>
      <span>
        <a href="#privacy" data-nav="privacy">${t("privacy")}</a> ·
        <a href="#terms" data-nav="terms">${t("terms")}</a>
      </span>
    </footer>`;
}

function allowedPage(page) {
  const pages = new Set([
    "home", "chant", "stats", "games", "play", "settings",
    "profile", "auth", "data", "about", "contact", "privacy", "terms", "help"
  ]);

  return pages.has(page) ? page : "home";
}

function render() {
  if (!state.ready) return;

  state.page = allowedPage(state.page);
  if (state.page === "play" && !state.game) state.page = "games";

  state.lang = state.prefs.language;
  document.documentElement.lang = state.lang;
  document.body.dataset.theme = currentTheme();
  document.body.dataset.palette = currentPalette();

  let view;

  if (state.page === "home") view = renderHome();
  else if (state.page === "chant") view = renderChant();
  else if (state.page === "stats") view = renderStats();
  else if (state.page === "games") view = renderGames();
  else if (state.page === "play") view = renderPlay();
  else if (state.page === "settings") view = renderSettings();
  else if (state.page === "profile") view = renderProfile();
  else if (state.page === "auth") view = renderAuth();
  else if (state.page === "data") view = renderData();
  else view = renderSimplePage(state.page);

  root.innerHTML = `
    ${renderHeader()}
    <main id="mainContent">${view}</main>
    ${renderFooter()}
    ${renderMoreSheet()}
  `;

  setSyncBadge();
  mountGame();
}

function savePrefs(patch, rerender = true) {
  state.prefs = normalizePrefs({
    ...state.prefs,
    ...patch,
    updatedAt: new Date().toISOString()
  });

  state.lang = state.prefs.language;

  db.setMeta(prefsKey(), state.prefs)
    .then(() => scheduleSync())
    .catch(() => toast(t("storageError")));

  if (rerender) render();
}

async function refreshActiveData() {
  const [events, games, timers, timer, sessionId] = await Promise.all([
    db.all("events"),
    db.all("games"),
    db.all("timers"),
    db.meta(timerKey(), null),
    db.meta(sessionKey(), null)
  ]);

  state.events = events.filter(isActiveOwner).sort(
    (a, b) => a.created_at.localeCompare(b.created_at)
  );

  state.games = games.filter(isActiveOwner).sort(
    (a, b) => (a.started_at || "").localeCompare(b.started_at || "")
  );

  state.timerSessions = timers.filter(isActiveOwner);
  state.timer = timer || defaultTimer();
  state.chantSessionId = sessionId || uuid();
}

async function migrateGuestRecords(userId) {
  for (const [storeName, kind] of [
    ["events", "event"],
    ["games", "game"],
    ["timers", "timer"]
  ]) {
    const records = await db.all(storeName);

    for (const record of records.filter((item) => !item.user_id)) {
      record.user_id = userId;
      await db.saveQueued(storeName, record, kind);
    }
  }
}

async function activateUser(user, mergeGuest = false) {
  const nextId = user?.id || null;

  if (state.ready && (state.user?.id || null) === nextId) return;

  const guestPrefs = state.prefs;
  state.user = user || null;
  state.profileKey = profileKey(user);

  if (user && mergeGuest) {
    try {
      await migrateGuestRecords(user.id);
    } catch {
      toast(t("storageError"));
    }
  }

  let storedPrefs = await db.meta(prefsKey(), null);

  if (!storedPrefs && user && mergeGuest) {
    storedPrefs = guestPrefs;
  }

  state.prefs = normalizePrefs(storedPrefs || DEFAULT_PREFS);
  state.timer = await db.meta(timerKey(), null) || defaultTimer();
  state.chantSessionId = await db.meta(sessionKey(), uuid());

  await refreshActiveData();
  state.ready = true;
  render();

  if (user && supabase) {
    if (mergeGuest && storedPrefs === guestPrefs) {
      await db.setMeta(prefsKey(), state.prefs).catch(() => {});
    }
    scheduleSync(200);
  } else {
    state.syncStatus = "local";
    setSyncBadge();
  }
}

function scheduleSync(delay = 1500) {
  clearTimeout(syncDebounce);
  syncDebounce = setTimeout(() => void syncNow(), delay);

  if (state.user && cloudConfigured) {
    state.syncStatus = navigator.onLine ? "pending" : "offline";
    setSyncBadge();
  }
}

function toCloudRow(kind, record, userId) {
  if (kind === "event") {
    return {
      id: record.id,
      user_id: userId,
      mantra: record.mantra,
      created_at: record.created_at,
      timezone: record.timezone,
      local_date: record.local_date,
      session_id: record.session_id
    };
  }

  if (kind === "game") {
    return {
      id: record.id,
      user_id: userId,
      game: record.game,
      score: record.score,
      mantra: record.mantra,
      started_at: record.started_at,
      ended_at: record.ended_at || null,
      duration_ms: record.duration_ms || 0,
      result: record.result || null
    };
  }

  return {
    id: record.id,
    user_id: userId,
    mode: record.mode,
    duration_ms: record.duration_ms,
    started_at: record.started_at,
    ended_at: record.ended_at,
    result: record.result || null
  };
}

async function syncTable(kind, storeName, tableName, userId) {
  const localRecords = (await db.all(storeName))
    .filter((record) => record.user_id === userId);

  for (let offset = 0; offset < localRecords.length; offset += 200) {
    const batch = localRecords
      .slice(offset, offset + 200)
      .map((record) => toCloudRow(kind, record, userId));

    const { error } = await supabase.from(tableName).upsert(batch, { onConflict: "id" });
    if (error) throw error;
  }

  let offset = 0;

  while (true) {
    const { data, error } = await supabase
      .from(tableName)
      .select("*")
      .eq("user_id", userId)
      .order("id", { ascending: true })
      .range(offset, offset + 499);

    if (error) throw error;

    for (const record of data || []) {
      await db.put(storeName, record);
    }

    if (!data || data.length < 500) break;
    offset += 500;
  }

  const queued = await db.all("queue");

  for (const item of queued.filter((row) => row.kind === kind)) {
    const record = await db.get(storeName, item.record_id);

    if (record?.user_id === userId) {
      await db.delete("queue", item.id);
    }
  }
}

async function syncEventDeletions(userId) {
  const queue = await db.all("queue");

  for (const item of queue.filter((row) => row.kind === "delete-event")) {
    const { error } = await supabase
      .from("chant_events")
      .delete()
      .eq("id", item.record_id)
      .eq("user_id", userId);

    if (error) throw error;
    await db.delete("queue", item.id);
  }
}

async function syncSettings(userId) {
  const { data: remote, error } = await supabase
    .from("user_settings")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  const localTimestamp = Date.parse(state.prefs.updatedAt || 0);
  const cloudTimestamp = remote?.updated_at ? Date.parse(remote.updated_at) : 0;

  if (remote && cloudTimestamp > localTimestamp) {
    state.prefs = normalizePrefs({
      ...remote.data,
      updatedAt: remote.updated_at
    });
    await db.setMeta(prefsKey(), state.prefs);
    return;
  }

  const { error: saveError } = await supabase
    .from("user_settings")
    .upsert({
      user_id: userId,
      data: state.prefs,
      updated_at: state.prefs.updatedAt || new Date(0).toISOString()
    }, { onConflict: "user_id" });

  if (saveError) throw saveError;
}

async function syncNow() {
  if (!supabase || !state.user || state.syncBusy) return;

  if (!navigator.onLine) {
    state.syncStatus = "offline";
    setSyncBadge();
    return;
  }

  state.syncBusy = true;
  state.syncStatus = "busy";
  setSyncBadge();

  try {
    const userId = state.user.id;

    await syncSettings(userId);
    await syncEventDeletions(userId);
    await syncTable("event", "events", "chant_events", userId);
    await syncTable("game", "games", "game_sessions", userId);
    await syncTable("timer", "timers", "timer_sessions", userId);

    await refreshActiveData();
    state.syncStatus = "ok";
  } catch (error) {
    console.error("Cloud sync failed", error);
    state.syncStatus = "error";
  } finally {
    state.syncBusy = false;
    setSyncBadge();

    if (state.page !== "play") render();
  }
}

function saveEvent(record) {
  state.events.push(record);
  render();

  db.saveQueued("events", record, "event")
    .then(() => scheduleSync())
    .catch(() => {
      state.events = state.events.filter((item) => item.id !== record.id);
      render();
      toast(t("storageError"));
    });
}

function chant() {
  const previous = stats();
  const now = new Date();

  const record = {
    id: uuid(),
    user_id: state.user?.id || null,
    mantra: currentMantra().text,
    created_at: now.toISOString(),
    timezone: state.prefs.timezone,
    local_date: dateKey(now),
    session_id: state.chantSessionId
  };

  saveEvent(record);
  db.setMeta(sessionKey(), state.chantSessionId).catch(() => {});

  if (state.prefs.haptics && navigator.vibrate) {
    navigator.vibrate(12);
  }

  if ((previous.total + 1) % MALASIZE === 0) {
    toast(t("malaComplete"));
  }

  if (previous.target && previous.today < previous.target && previous.today + 1 >= previous.target) {
    toast(t("targetComplete"));
  }
}

async function undoLastChant() {
  const record = [...state.events].sort(
    (a, b) => b.created_at.localeCompare(a.created_at)
  )[0];

  if (!record) {
    toast(t("undoEmpty"));
    return;
  }

  try {
    await db.deleteEventForUndo(record.id, Boolean(record.user_id));
    state.events = state.events.filter((item) => item.id !== record.id);
    render();

    if (record.user_id) scheduleSync(100);
    toast(t("undoDone"));
  } catch {
    toast(t("storageError"));
  }
}

async function saveTimerState() {
  await db.setMeta(timerKey(), state.timer);
  scheduleSync();
}

function updateTimerUI() {
  if (!state.timer) return;

  const elapsed = getTimerElapsed();
  const shown = state.timer.mode === "down"
    ? Math.max(0, (state.timer.durationMs || 0) - elapsed)
    : elapsed;

  const timerOutput = document.querySelector("#timerValue");
  if (timerOutput) timerOutput.textContent = formatDuration(shown);

  const progress = document.querySelector("#timerProgress");
  if (progress && state.timer.durationMs) {
    progress.style.width = `${Math.min(100, elapsed / state.timer.durationMs * 100)}%`;
  }

  const timeStat = document.querySelector("#timeStatValue");
  if (timeStat) {
    const completed = state.timerSessions.reduce(
      (sum, item) => sum + (Number(item.duration_ms) || 0),
      0
    );
    timeStat.textContent = formatDuration(completed + getTimerElapsed());
  }
}

async function saveTimerSession(timer, duration, result) {
  if (!timer.startedAt || duration <= 0) return;

  const record = {
    id: timer.recordId || uuid(),
    user_id: state.user?.id || null,
    mode: timer.mode,
    duration_ms: Math.max(0, Math.floor(duration)),
    started_at: timer.startedAt,
    ended_at: new Date().toISOString(),
    result
  };

  state.timerSessions.push(record);
  await db.saveQueued("timers", record, "timer");
}

async function finishTimer(result = "finished") {
  if (!state.timer || state.finishingTimer) return;

  state.finishingTimer = true;

  const original = { ...state.timer };
  const elapsed = Math.floor(getTimerElapsed());

  state.timer = {
    ...original,
    status: "complete",
    elapsedMs: elapsed,
    lastActiveAt: null,
    startedAt: null,
    recordId: null
  };

  try {
    await saveTimerSession(original, elapsed, result);
    await db.setMeta(timerKey(), state.timer);
    scheduleSync();
  } catch {
    toast(t("storageError"));
  }

  state.finishingTimer = false;

  if (result === "complete") toast(t("timerDone"));
  render();
}

async function startTimer() {
  const timer = state.timer || defaultTimer();

  if (timer.status === "running") return;

  if (timer.status === "paused") {
    state.timer = {
      ...timer,
      status: "running",
      lastActiveAt: Date.now()
    };
  } else {
    const field = document.querySelector("#timerMinutes");
    const minutes = Number(field?.value || state.prefs.countdownMinutes || 15);

    if (timer.mode === "down" && (!Number.isInteger(minutes) || minutes < 1 || minutes > 720)) {
      toast(t("startError"));
      return;
    }

    if (timer.mode === "down") {
      state.prefs.countdownMinutes = minutes;
      state.prefs.updatedAt = new Date().toISOString();
      await db.setMeta(prefsKey(), state.prefs).catch(() => {});
    }

    state.timer = {
      mode: timer.mode,
      status: "running",
      durationMs: timer.mode === "down" ? minutes * 60000 : 0,
      elapsedMs: 0,
      lastActiveAt: Date.now(),
      startedAt: new Date().toISOString(),
      recordId: uuid()
    };
  }

  await db.setMeta(timerKey(), state.timer).catch(() => toast(t("storageError")));
  render();
}

async function setTimerMode(mode) {
  if (!["up", "down"].includes(mode)) return;
  if (["running", "paused"].includes(state.timer?.status)) return;

  state.timer = {
    ...defaultTimer(),
    mode,
    durationMs: (Number(state.prefs.countdownMinutes) || 15) * 60000
  };

  await db.setMeta(timerKey(), state.timer).catch(() => {});
  render();
}

async function resetTimer() {
  const timer = { ...state.timer };

  if (["running", "paused"].includes(timer.status) && getTimerElapsed() > 0) {
    try {
      await saveTimerSession(timer, getTimerElapsed(), "reset");
    } catch {
      toast(t("storageError"));
    }
  }

  state.timer = {
    ...defaultTimer(),
    mode: timer.mode,
    durationMs: timer.mode === "down"
      ? (Number(state.prefs.countdownMinutes) || 15) * 60000
      : 0
  };

  await db.setMeta(timerKey(), state.timer).catch(() => {});
  render();
}

function commitTimerForVisibility() {
  if (state.timer?.status !== "running") return;

  state.timer = {
    ...state.timer,
    elapsedMs: getTimerElapsed(),
    lastActiveAt: Date.now()
  };

  db.setMeta(timerKey(), state.timer).catch(() => {});
}

function pulseTimer() {
  if (state.timer?.status !== "running") return;

  const elapsed = getTimerElapsed();
  updateTimerUI();

  if (state.timer.mode === "down" && elapsed >= state.timer.durationMs) {
    void finishTimer("complete");
  }
}

function persistGame() {
  const game = state.game;
  if (!game) return;

  game.record.score = game.score;
  game.record.mantra = currentMantra().text;
  game.record.duration_ms = Math.max(
    0,
    Date.now() - Date.parse(game.record.started_at)
  );

  db.saveQueued("games", game.record, "game")
    .then(() => scheduleSync())
    .catch(() => toast(t("storageError")));
}

function finishGame(result) {
  const game = state.game;
  if (!game || game.record.ended_at) return;

  game.over = true;
  game.record.score = game.score;
  game.record.result = result;
  game.record.ended_at = new Date().toISOString();
  game.record.duration_ms = Math.max(
    0,
    Date.parse(game.record.ended_at) - Date.parse(game.record.started_at)
  );

  persistGame();
  render();
}

function stopGameRuntime() {
  clearInterval(bubbleInterval);
  bubbleInterval = null;
  bubbleFieldRef = null;

  if (snakeRAF) cancelAnimationFrame(snakeRAF);
  snakeRAF = null;
  snakeCanvasRef = null;
  snakeAccumulator = 0;
}

function abandonGame() {
  if (!state.game) return;

  if (!state.game.record.ended_at) {
    state.game.record.ended_at = new Date().toISOString();
    state.game.record.result = "abandoned";
    state.game.record.score = state.game.score;
    persistGame();
  }

  state.game = null;
  stopGameRuntime();
}

function startGame(kind) {
  if (!["bubble", "snake"].includes(kind)) return;

  if (state.game && !state.game.record.ended_at) {
    abandonGame();
  }

  const record = {
    id: uuid(),
    user_id: state.user?.id || null,
    game: kind,
    score: 0,
    mantra: currentMantra().text,
    started_at: new Date().toISOString(),
    ended_at: null,
    duration_ms: 0,
    result: null
  };

  state.games.push(record);

  state.game = {
    id: record.id,
    kind,
    score: 0,
    paused: false,
    over: false,
    record,
    target: kind === "bubble" ? 20 : null,
    snake: [
      { x: 12, y: 12 },
      { x: 11, y: 12 },
      { x: 10, y: 12 }
    ],
    direction: "right",
    nextDirection: "right",
    food: null
  };

  db.saveQueued("games", record, "game")
    .then(() => scheduleSync())
    .catch(() => toast(t("storageError")));

  if (location.hash === "#play") {
    state.page = "play";
    render();
  } else {
    location.hash = "#play";
  }
}

function updateGameScore() {
  const game = state.game;
  if (!game) return;

  game.score += 1;
  game.record.score = game.score;

  const score = document.querySelector("#gameScore");
  if (score) score.textContent = formatNumber(game.score);

  const best = document.querySelector("#gameBest");
  if (best) best.textContent = formatNumber(bestScore(game.kind));

  const floatingScore = document.querySelector("#snakeScoreFloat");
  if (floatingScore) {
    floatingScore.textContent = formatNumber(game.score);
    floatingScore.classList.remove("score-bump");
    requestAnimationFrame(() => floatingScore.classList.add("score-bump"));
  }

  persistGame();
}

function randomBubblePosition(field, existing) {
  const rect = field.getBoundingClientRect();
  const minimumDistance = 92;

  for (let attempt = 0; attempt < 25; attempt += 1) {
    const candidate = {
      x: 12 + Math.random() * 76,
      y: 12 + Math.random() * 74
    };

    const hasSpace = existing.every((bubble) => {
      const xDistance = (candidate.x - Number(bubble.style.left.replace("%", ""))) * rect.width / 100;
      const yDistance = (candidate.y - Number(bubble.style.top.replace("%", ""))) * rect.height / 100;
      return Math.hypot(xDistance, yDistance) > minimumDistance;
    });

    if (hasSpace) return candidate;
  }

  return { x: 20 + Math.random() * 60, y: 20 + Math.random() * 55 };
}

function spawnBubble() {
  const game = state.game;
  const field = document.querySelector("#bubbleField");

  if (!game || !field || game.kind !== "bubble" || game.over || game.paused) return;
  if (game.score >= game.target) return;

  const existing = [...field.querySelectorAll(".bubble")];

  for (const bubble of existing) {
    if (Date.now() - Number(bubble.dataset.born) > 10000) bubble.remove();
  }

  if (field.querySelectorAll(".bubble").length >= 7) return;

  const position = randomBubblePosition(field, [...field.querySelectorAll(".bubble")]);
  const bubble = document.createElement("button");

  bubble.className = "bubble";
  bubble.dataset.action = "pop-bubble";
  bubble.dataset.born = String(Date.now());
  bubble.style.left = `${position.x}%`;
  bubble.style.top = `${position.y}%`;
  bubble.style.setProperty("--bubble-size", `${82 + Math.random() * 38}px`);
  bubble.setAttribute("aria-label", currentMantra().text);
  bubble.textContent = currentMantra().text;

  field.append(bubble);
}

function popBubble(target) {
  const bubble = target.closest(".bubble");
  const game = state.game;

  if (!bubble || !game || game.kind !== "bubble" || game.paused || game.over) return;

  bubble.classList.add("popping");
  setTimeout(() => bubble.remove(), 180);
  updateGameScore();

  if (game.score >= game.target) {
    setTimeout(() => finishGame("complete"), 180);
  }
}

const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

function setSnakeDirection(direction) {
  const game = state.game;

  if (!game || game.kind !== "snake" || game.over || game.paused) return;

  const next = DIRECTIONS[direction];
  const previous = DIRECTIONS[game.nextDirection || game.direction];

  if (!next || (next.x === -previous.x && next.y === -previous.y)) return;
  game.nextDirection = direction;
}

function placeFood() {
  const game = state.game;
  if (!game) return null;

  for (let attempt = 0; attempt < 1000; attempt += 1) {
    const candidate = {
      x: Math.floor(Math.random() * 24),
      y: Math.floor(Math.random() * 24)
    };

    if (!game.snake.some((part) => part.x === candidate.x && part.y === candidate.y)) {
      return candidate;
    }
  }

  return { x: 1, y: 1 };
}

function drawSnake() {
  const canvas = document.querySelector("#snakeCanvas");
  const game = state.game;

  if (!canvas || !game || game.kind !== "snake") return;

  const context = canvas.getContext("2d");
  const cell = canvas.width / 24;
  const dark = currentTheme() === "dark";

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = dark ? "#211d1a" : "#fbf5e9";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = dark
    ? "rgba(255,255,255,.04)"
    : "rgba(106,71,42,.05)";
  context.lineWidth = 1;

  for (let number = 1; number < 24; number += 1) {
    context.beginPath();
    context.moveTo(number * cell, 0);
    context.lineTo(number * cell, canvas.height);
    context.stroke();

    context.beginPath();
    context.moveTo(0, number * cell);
    context.lineTo(canvas.width, number * cell);
    context.stroke();
  }

  const bodyColor = safeSnakeColor();
  const headColor = lightenHex(bodyColor, 0.32);

  game.snake.forEach((part, index) => {
    context.fillStyle = index === 0 ? headColor : bodyColor;
    const radius = index === 0 ? 7 : 5;

    context.beginPath();
    context.roundRect(
      part.x * cell + 2,
      part.y * cell + 2,
      cell - 4,
      cell - 4,
      radius
    );
    context.fill();
  });

  const food = document.querySelector("#snakeFood");

  if (food && game.food) {
    food.style.left = `${(game.food.x + 0.5) / 24 * 100}%`;
    food.style.top = `${(game.food.y + 0.5) / 24 * 100}%`;
    food.textContent = currentMantra().text;
    food.setAttribute("aria-label", currentMantra().text);
  }
}

function snakeStep() {
  const game = state.game;
  if (!game || game.over || game.paused) return;

  game.direction = game.nextDirection;
  const movement = DIRECTIONS[game.direction];
  const oldHead = game.snake[0];

  // Modulo on each axis gives seamless left/right and top/bottom wrapping.
  const head = {
    x: (oldHead.x + movement.x + 24) % 24,
    y: (oldHead.y + movement.y + 24) % 24
  };

  const eating = Boolean(game.food && head.x === game.food.x && head.y === game.food.y);
  const collisionBody = eating ? game.snake : game.snake.slice(0, -1);

  if (collisionBody.some((part) => part.x === head.x && part.y === head.y)) {
    finishGame("self-collision");
    return;
  }

  game.snake = [
    head,
    ...game.snake.slice(0, eating ? game.snake.length : game.snake.length - 1)
  ];

  if (eating) {
    updateGameScore();
    game.food = placeFood();
  }

  drawSnake();
}

function snakeFrame(timestamp) {
  const game = state.game;

  if (!game || game.kind !== "snake" || game.paused || game.over) return;

  if (!snakeLastFrame) snakeLastFrame = timestamp;
  snakeAccumulator += Math.min(250, timestamp - snakeLastFrame);
  snakeLastFrame = timestamp;

  let interval = snakeStepInterval();

  while (snakeAccumulator >= interval) {
    snakeAccumulator -= interval;
    snakeStep();

    if (!state.game || state.game.over || state.game.paused) break;
    interval = snakeStepInterval();
  }

  drawSnake();

  if (state.game && !state.game.over && !state.game.paused) {
    snakeRAF = requestAnimationFrame(snakeFrame);
  }
}

function startSnakeRuntime() {
  if (!state.game || state.game.kind !== "snake" || state.game.paused || state.game.over) return;

  if (!state.game.food) state.game.food = placeFood();

  drawSnake();
  snakeAccumulator = 0;
  snakeLastFrame = 0;
  snakeRAF = requestAnimationFrame(snakeFrame);
}

function mountGame() {
  if (state.page !== "play" || !state.game) {
    stopGameRuntime();
    return;
  }

  if (state.game.kind === "bubble") {
    const field = document.querySelector("#bubbleField");

    if (field !== bubbleFieldRef) {
      clearInterval(bubbleInterval);
      bubbleInterval = null;
      bubbleFieldRef = field;

      if (field && !state.game.paused && !state.game.over) {
        spawnBubble();
        bubbleInterval = setInterval(spawnBubble, 760);
      }
    } else if (state.game.paused || state.game.over) {
      clearInterval(bubbleInterval);
      bubbleInterval = null;
    } else if (!bubbleInterval) {
      spawnBubble();
      bubbleInterval = setInterval(spawnBubble, 760);
    }

    return;
  }

  const canvas = document.querySelector("#snakeCanvas");

  if (canvas !== snakeCanvasRef) {
    if (snakeRAF) cancelAnimationFrame(snakeRAF);
    snakeRAF = null;
    snakeCanvasRef = canvas;

    if (canvas) drawSnake();
    if (canvas && !state.game.paused && !state.game.over) startSnakeRuntime();
  } else if (state.game.paused || state.game.over) {
    if (snakeRAF) cancelAnimationFrame(snakeRAF);
    snakeRAF = null;
  } else if (canvas && !snakeRAF) {
    startSnakeRuntime();
  }
}

async function toggleFullscreen() {
  const stage = document.querySelector("#chantView");
  if (!stage) return;

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (stage.requestFullscreen) {
      await stage.requestFullscreen();
    } else {
      stage.classList.toggle("fallback-fullscreen");
      updateFullscreenUI();
    }
  } catch {
    stage.classList.add("fallback-fullscreen");
    updateFullscreenUI();
  }
}

function updateFullscreenUI() {
  const stage = document.querySelector("#chantView");
  const isFullscreen = Boolean(document.fullscreenElement) ||
    Boolean(stage?.classList.contains("fallback-fullscreen"));

  state.fullscreen = isFullscreen;

  const back = document.querySelector(".fullscreen-back");
  if (back) back.hidden = !isFullscreen;
}

async function exportData() {
  const payload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    profile: state.user
      ? { id: state.user.id, email: state.user.email }
      : { mode: "guest" },
    preferences: state.prefs,
    chantingEvents: state.events,
    gameSessions: state.games,
    timerSessions: state.timerSessions
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `bhakti-naam-jap-${dateKey(Date.now())}.json`;
  link.click();

  URL.revokeObjectURL(url);
  toast(t("exportDone"));
}

async function clearGuestData() {
  if (state.user || !confirm(t("clearConfirm"))) return;

  try {
    await db.deleteGuestRecords();
    state.events = [];
    state.games = [];
    state.timerSessions = [];
    state.timer = defaultTimer();
    await db.setMeta(timerKey(), state.timer);
    render();
    toast(t("clearSuccess"));
  } catch {
    toast(t("storageError"));
  }
}

async function deleteAccount() {
  if (!state.user || !supabase || !confirm(t("deleteConfirm"))) return;

  const userId = state.user.id;

  try {
    const { error } = await supabase.functions.invoke("delete-account");
    if (error) throw error;

    await db.deleteUserRecords(userId);
    await supabase.auth.signOut().catch(() => {});
    await activateUser(null);
    toast(t("deleteSuccess"));
    location.hash = "#home";
  } catch (error) {
    console.error("Account deletion failed", error);
    toast(t("deleteFailed"));
  }
}

async function submitAuth(form) {
  if (!supabase) {
    toast(t("cloudSetup"));
    return;
  }

  const data = new FormData(form);
  const mode = form.dataset.mode;
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");

  try {
    if (mode === "signup") {
      const displayName = String(data.get("displayName") || "").trim().slice(0, 80);
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } }
      });

      if (error) throw error;
      toast(t("signupSent"));
      state.authMode = "login";
      render();
      return;
    }

    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${location.origin}/#auth`
      });

      if (error) throw error;
      toast(t("resetSent"));
      return;
    }

    if (mode === "update") {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;

      toast(t("loginSuccess"));
      state.authMode = "login";
      render();
      return;
    }

    state.mergeOnLogin = Boolean(data.get("merge"));

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      state.mergeOnLogin = false;
      throw error;
    }

    toast(t("loginSuccess"));
  } catch (error) {
    console.error("Authentication error", error);
    toast(t("authError"));
  }
}

async function saveSettings(form) {
  const data = new FormData(form);
  const target = Number(data.get("target"));
  const minutes = Number(data.get("countdownMinutes"));
  const timezone = String(data.get("timezone") || "").trim();

  if (!Number.isInteger(target) || target < 0 || target > 10000000 ||
      !Number.isInteger(minutes) || minutes < 1 || minutes > 720) {
    toast(t("startError"));
    return;
  }

  try {
    new Intl.DateTimeFormat("en", { timeZone: timezone }).format();
  } catch {
    toast(t("startError"));
    return;
  }

  const history = [...(state.prefs.targetHistory || [])];

  if (target !== Number(state.prefs.target)) {
    history.push({
      id: uuid(),
      target,
      changed_at: new Date().toISOString()
    });
  }

  savePrefs({
    target,
    timezone,
    countdownMinutes: minutes,
    targetHistory: history.slice(-100)
  });

  toast(t("targetSaved"));
}

function navigate(page) {
  page = allowedPage(page);
  state.moreOpen = false;

  if (state.page === "play" && page !== "play") {
    abandonGame();
  }

  if (location.hash === `#${page}`) {
    state.page = page;
    render();
  } else {
    location.hash = `#${page}`;
  }
}

function pageFromHash() {
  return allowedPage((location.hash || "#home").slice(1).split("?")[0]);
}

async function handleClick(event) {
  const target = event.target instanceof Element ? event.target : event.target?.parentElement;
  if (!target) return;

  const nav = target.closest("[data-nav]");

  if (nav) {
    event.preventDefault();
    navigate(nav.dataset.nav);
    nav.closest("details")?.removeAttribute("open");
    return;
  }

  const actionElement = target.closest("[data-action]");

  if (actionElement?.dataset.action === "close-more") {
    if (target === actionElement || target.closest(".sheet-close")) {
      state.moreOpen = false;
      render();
    }
    return;
  }

  if (actionElement) {
    event.preventDefault();
    const action = actionElement.dataset.action;

    if (action === "chant") {
      chant();
      return;
    }

    if (action === "toggle-language") {
      savePrefs({ language: state.lang === "hi" ? "en" : "hi" });
      toast(t("languageChanged"));
      return;
    }

    if (action === "toggle-theme") {
      const next = currentTheme() === "dark" ? "prabhat" : "shyam";
      savePrefs({ theme: next });
      toast(t("themeChanged"));
      return;
    }

    if (action === "set-theme") {
      savePrefs({ theme: actionElement.dataset.theme });
      toast(t("themeChanged"));
      return;
    }

    if (action === "open-more") {
      state.moreOpen = true;
      render();
      requestAnimationFrame(() => document.querySelector(".sheet-close")?.focus());
      return;
    }

    if (action === "toggle-haptics") {
      savePrefs({ haptics: !state.prefs.haptics });
      return;
    }

    if (action === "save-custom-mantra") {
      const field = document.querySelector("#customMantraInput");
      const customMantra = cleanMantra(field?.value);

      if (!customMantra) {
        toast(t("customName"));
        return;
      }

      savePrefs({ mantra: "custom", customMantra });

      if (state.game) {
        state.game.record.mantra = customMantra;
        persistGame();
      }

      toast(t("customSaved"));
      return;
    }

    if (action === "set-target-108") {
      savePrefs({ target: 108 });
      toast(t("target108Set"));
      return;
    }

    if (action === "undo") {
      await undoLastChant();
      return;
    }

    if (action === "fullscreen" || action === "fullscreen-back") {
      await toggleFullscreen();
      return;
    }

    if (action === "timer-mode") {
      await setTimerMode(actionElement.dataset.mode);
      return;
    }

    if (action === "timer-start" || action === "timer-resume") {
      await startTimer();
      return;
    }

    if (action === "timer-pause") {
      state.timer = {
        ...state.timer,
        elapsedMs: getTimerElapsed(),
        status: "paused",
        lastActiveAt: null
      };

      await db.setMeta(timerKey(), state.timer).catch(() => toast(t("storageError")));
      render();
      return;
    }

    if (action === "timer-finish") {
      await finishTimer("finished");
      return;
    }

    if (action === "timer-reset") {
      await resetTimer();
      return;
    }

    if (action === "start-game") {
      startGame(actionElement.dataset.game);
      return;
    }

    if (action === "pop-bubble") {
      popBubble(actionElement);
      return;
    }

    if (action === "pause-game") {
      if (state.game) {
        state.game.paused = !state.game.paused;
        render();
      }
      return;
    }

    if (action === "restart-game") {
      const kind = state.game?.kind;
      if (!kind) return;

      if (state.game && !state.game.record.ended_at) {
        state.game.record.ended_at = new Date().toISOString();
        state.game.record.result = "restarted";
        persistGame();
      }

      state.game = null;
      startGame(kind);
      return;
    }

    if (action === "snake-dir") {
      setSnakeDirection(actionElement.dataset.dir);
      return;
    }

    if (action === "auth-mode") {
      state.authMode = actionElement.dataset.mode;
      render();
      return;
    }

    if (action === "export") {
      await exportData();
      return;
    }

    if (action === "clear-guest") {
      await clearGuestData();
      return;
    }

    if (action === "delete-account") {
      await deleteAccount();
      return;
    }

    if (action === "logout") {
      if (supabase) await supabase.auth.signOut();
      toast(t("logoutSuccess"));
      navigate("home");
      return;
    }

    if (action === "sync-now") {
      await syncNow();
      return;
    }

    if (action === "install") {
      if (installPrompt) {
        await installPrompt.prompt();
        installPrompt = null;
      } else {
        toast(t("installNotAvailable"));
      }
      return;
    }
  }

  const chantArea = target.closest("[data-chant-area]");

  if (chantArea && !target.closest("button,a,input,select,summary,[data-no-count]")) {
    chant();
  }
}

root.addEventListener("click", (event) => {
  void handleClick(event);
});

root.addEventListener("change", (event) => {
  if (event.target.id === "mantraSelect") {
    const selectedMantra = event.target.value;

    if (selectedMantra === "custom") {
      savePrefs({ mantra: "custom" });
      state.moreOpen = true;
      render();
      requestAnimationFrame(() => document.querySelector("#customMantraInput")?.focus());
      return;
    }

    savePrefs({ mantra: selectedMantra }, false);

    if (state.game) {
      state.game.record.mantra = currentMantra().text;

      document.querySelectorAll(".bubble").forEach((bubble) => {
        bubble.textContent = currentMantra().text;
        bubble.setAttribute("aria-label", currentMantra().text);
      });

      const food = document.querySelector("#snakeFood");

      if (food) {
        food.textContent = currentMantra().text;
        food.setAttribute("aria-label", currentMantra().text);
      }

      persistGame();
    }

    render();
  }

  if (event.target.id === "snakeSpeed") {
    const snakeSpeed = Math.max(1, Math.min(10, Number(event.target.value) || 5));
    savePrefs({ snakeSpeed }, false);

    const label = document.querySelector("#snakeSpeedValue");
    if (label) label.textContent = formatNumber(snakeSpeed);
  }

  if (event.target.id === "snakeColor") {
    const snakeColor = String(event.target.value || "");

    if (/^#[0-9a-fA-F]{6}$/.test(snakeColor)) {
      savePrefs({ snakeColor }, false);
      drawSnake();
    }
  }
});

root.addEventListener("input", (event) => {
  if (event.target.id === "snakeSpeed") {
    const label = document.querySelector("#snakeSpeedValue");
    if (label) label.textContent = formatNumber(Number(event.target.value) || 5);
  }
});

root.addEventListener("submit", (event) => {
  event.preventDefault();

  if (event.target.id === "settingsForm") {
    void saveSettings(event.target);
  }

  if (event.target.id === "authForm") {
    void submitAuth(event.target);
  }
});

root.addEventListener("keydown", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const chantArea = target?.closest("[data-chant-area]");

  if (chantArea && (event.key === " " || event.key === "Enter")) {
    event.preventDefault();
    chant();
    return;
  }

  if (state.page !== "play" || state.game?.kind !== "snake") return;
  if (target?.matches("input,textarea,select")) return;

  const direction = {
    arrowup: "up",
    w: "up",
    arrowdown: "down",
    s: "down",
    arrowleft: "left",
    a: "left",
    arrowright: "right",
    d: "right"
  }[event.key.toLowerCase()];

  if (direction) {
    event.preventDefault();
    setSnakeDirection(direction);
  }

  if (event.key === "Escape" && state.moreOpen) {
    state.moreOpen = false;
    render();
  }
});

root.addEventListener("pointerdown", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const board = target?.closest(".snake-board");

  if (!board || state.game?.kind !== "snake" || state.game.over) return;
  if (target.closest(".game-overlay")) return;

  swipeStart = {
    x: event.clientX,
    y: event.clientY,
    pointerId: event.pointerId,
    board
  };

  try {
    board.setPointerCapture(event.pointerId);
  } catch {
    // Pointer capture is not supported in every browser.
  }
});

root.addEventListener("pointerup", (event) => {
  if (!swipeStart || event.pointerId !== swipeStart.pointerId) return;

  const start = swipeStart;
  swipeStart = null;

  const deltaX = event.clientX - start.x;
  const deltaY = event.clientY - start.y;

  if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 18) return;

  const direction = Math.abs(deltaX) > Math.abs(deltaY)
    ? (deltaX > 0 ? "right" : "left")
    : (deltaY > 0 ? "down" : "up");

  setSnakeDirection(direction);
});

root.addEventListener("pointercancel", () => {
  swipeStart = null;
});

window.addEventListener("hashchange", () => {
  const next = pageFromHash();

  if (state.page === "play" && next !== "play") {
    abandonGame();
  }

  state.moreOpen = false;
  state.page = next;
  render();
});

document.addEventListener("fullscreenchange", updateFullscreenUI);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    commitTimerForVisibility();
  } else {
    pulseTimer();
    if (navigator.onLine) scheduleSync(100);
  }
});

window.addEventListener("pagehide", commitTimerForVisibility);

window.addEventListener("online", () => {
  state.syncStatus = "pending";
  setSyncBadge();
  scheduleSync(100);
});

window.addEventListener("offline", () => {
  state.syncStatus = "offline";
  setSyncBadge();
  toast(t("offline"));
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => toast(t("install")));

async function init() {
  try {
    await db.open();

    state.profileKey = "guest";
    state.prefs = normalizePrefs(await db.meta("prefs:guest", DEFAULT_PREFS));
    state.timer = await db.meta("timer:guest", null) || defaultTimer();
    state.chantSessionId = await db.meta("chant-session:guest", uuid());

    if (supabase) {
      supabase.auth.onAuthStateChange((_event, session) => {
        const mergeGuest = state.mergeOnLogin;
        state.mergeOnLogin = false;

        queueMicrotask(() => {
          void activateUser(session?.user || null, mergeGuest);
        });
      });

      const { data } = await supabase.auth.getSession();
      await activateUser(data.session?.user || null);
    } else {
      await refreshActiveData();
      state.ready = true;
      render();
    }

    if (!timerPulse) {
      timerPulse = setInterval(pulseTimer, 250);
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .catch((error) => console.warn("Service worker unavailable", error));
    }
  } catch (error) {
    console.error("Application initialization failed", error);

    root.innerHTML = `
      <main class="fatal-error">
        <h1>Bhakti Naam Jap</h1>
        <p>
          Local storage could not be opened. Use a current browser and run this app
          from localhost or HTTPS.
        </p>
      </main>`;
  }
}

if (!location.hash) {
  history.replaceState(null, "", "#home");
}

state.page = pageFromHash();
void init();
