
/* ==========================================
   AASHIRWAD HOSPITAL - WEBSITE JAVASCRIPT
   ========================================== */

// 1. WEBSITE CONFIGURATION
const SITE_CONFIG = {
  whatsappNumber: "91XXXXXXXXXX",
  phoneDisplay: "Phone number to be confirmed"
};


// 2. ENGLISH AND HINDI TRANSLATIONS
const translations = {
  en: {
    announcement: "Here for you and your family — connect with our care team.",
    navAbout: "About",
    navCare: "Maternity Care",
    navDoctors: "Our Doctors",
    navContact: "Contact",
    bookVisit: "Book a Visit",

    heroEyebrow: "MATERNITY & WOMEN'S CARE · NALAGARH",
    heroTitle: "A caring place<br>for <em>every new</em><br>beginning.",
    heroText: "Thoughtful care, a reassuring team and support through every step of your journey. We're here to listen and help you plan your visit.",
    heroCta: "Talk to our team",
    discoverMore: "Discover more",
    heroNote: "Compassionate conversations. Care centred around you.",
    stickerTitle: "Care with<br>compassion",
    stickerSub: "Aashirwad Hospital",
    scrollExplore: "SCROLL TO EXPLORE ↓",

    aboutKicker: "A LITTLE ABOUT US",
    aboutTitle: "Care should feel<br><em>personal.</em>",
    aboutText: "At Aashirwad Hospital, our aim is to make every interaction feel welcoming, respectful and clear. We want patients and families to feel heard, informed and supported when they reach out to us.",
    getInTouch: "Get in touch",

    value1: "A warm welcome",
    value1Text: "A respectful, approachable experience from the first conversation.",
    value2: "Clear communication",
    value2Text: "Helping you understand the next steps and how to reach us.",
    value3: "Family-aware care",
    value3Text: "Making space for the questions and concerns that matter to you.",

    careKicker: "OUR AREA OF FOCUS",
    careTitle: "Maternity care,<br><em>with you</em> at heart.",
    careText: "Every pregnancy and every family has its own story. Connect with our team to discuss your needs, ask questions and understand the care options available at the hospital.",
    careCta: "Make an enquiry",
    careCaption: "A thoughtful conversation<br>can be the first step.",
    careFoot: "Have a question? Our team is a message away.",

    doctorsKicker: "THE PEOPLE WHO CARE",
    doctorsTitle: "Meet our <em>doctors.</em>",
    doctorsText: "Get to know the medical professionals at Aashirwad Hospital. Doctor profiles can be updated here with verified qualifications and consultation details.",
    profilePending: "PROFILE TO BE ADDED",
    doctorOne: "Doctor profile",
    doctorOneRole: "Maternity / Women's Care",
    doctorTwo: "Doctor profile",
    doctorTwoRole: "Specialist profile to be confirmed",
    moreDoctors: "More doctors",
    moreDoctorsText: "Additional verified profiles can be added as details are shared.",
    doctorNote: "Doctor names, qualifications and schedules are intentionally awaiting confirmation.",

    appointmentKicker: "LET'S CONNECT",
    appointmentTitle: "Your next step<br>starts with a <em>hello.</em>",
    appointmentText: "Share a few details and we'll open WhatsApp with your enquiry, ready for you to send to the hospital.",
    preferCall: "Prefer to call?",
    formTitle: "APPOINTMENT ENQUIRY",
    nameLabel: "Your name",
    namePlaceholder: "Enter your name",
    phoneLabel: "Phone number",
    phonePlaceholder: "Your mobile number",
    visitLabel: "Enquiry for",
    messageLabel: "Anything you'd like us to know? (optional)",
    messagePlaceholder: "Write your message...",
    sendWhatsapp: "Continue on WhatsApp",
    formDisclaimer: "This is an enquiry request, not a confirmed appointment. Please do not share sensitive medical information in this form.",

    contactKicker: "FIND YOUR WAY",
    contactTitle: "We're right<br><em>here for you.</em>",
    contactText: "Visit or contact Aashirwad Hospital in Nalagarh. For directions, open the location in Google Maps.",
    addressLabel: "ADDRESS",
    openMaps: "Open in Google Maps ↗",
    footerLine: "Care with compassion. Here when you need us.",
    backTop: "Back to top ↑",
    quickEnquiry: "Enquire"
  },

  hi: {
    announcement: "आपके और आपके परिवार के लिए — हमारी केयर टीम से जुड़ें।",
    navAbout: "हमारे बारे में",
    navCare: "मातृत्व देखभाल",
    navDoctors: "हमारे डॉक्टर",
    navContact: "संपर्क",
    bookVisit: "मुलाकात बुक करें",

    heroEyebrow: "मातृत्व एवं महिला स्वास्थ्य · नालागढ़",
    heroTitle: "हर नई शुरुआत<br>के लिए <em>अपनापन</em><br>और देखभाल।",
    heroText: "संवेदनशील देखभाल, सहयोगी टीम और आपकी यात्रा के हर कदम पर साथ। हम आपकी बात सुनने और विज़िट की योजना बनाने में मदद के लिए यहाँ हैं।",
    heroCta: "हमारी टीम से बात करें",
    discoverMore: "और जानें",
    heroNote: "अपनापन भरी बातचीत। आपकी ज़रूरतों पर केंद्रित देखभाल।",
    stickerTitle: "अपनापन और<br>देखभाल",
    stickerSub: "आशीर्वाद हॉस्पिटल",
    scrollExplore: "आगे जानने के लिए स्क्रॉल करें ↓",

    aboutKicker: "हमारे बारे में",
    aboutTitle: "देखभाल हो<br><em>आपके अपनेपन जैसी।</em>",
    aboutText: "आशीर्वाद हॉस्पिटल में हमारा उद्देश्य हर बातचीत को सहज, सम्मानजनक और स्पष्ट बनाना है। हम चाहते हैं कि अस्पताल से संपर्क करने पर मरीज़ और परिवार अपनी बात सुनी हुई, जानकारी से अवगत और सहयोग प्राप्त महसूस करें।",
    getInTouch: "संपर्क करें",

    value1: "अपनापन भरा स्वागत",
    value1Text: "पहली बातचीत से ही सम्मानजनक और सहज अनुभव।",
    value2: "स्पष्ट जानकारी",
    value2Text: "अगले कदम और हमसे संपर्क करने का तरीका समझने में मदद।",
    value3: "परिवार का ध्यान",
    value3Text: "आपके सवालों और चिंताओं को समझने के लिए समय।",

    careKicker: "हमारा मुख्य क्षेत्र",
    careTitle: "मातृत्व देखभाल,<br><em>आपके साथ</em> हर कदम पर।",
    careText: "हर गर्भावस्था और हर परिवार की अपनी कहानी होती है। अपनी ज़रूरतों पर बात करने, सवाल पूछने और अस्पताल में उपलब्ध देखभाल के विकल्प समझने के लिए हमारी टीम से संपर्क करें।",
    careCta: "पूछताछ करें",
    careCaption: "एक संवेदनशील बातचीत<br>पहला कदम हो सकती है।",
    careFoot: "कोई सवाल है? हमारी टीम से संदेश के ज़रिए जुड़ें।",

    doctorsKicker: "देखभाल करने वाले लोग",
    doctorsTitle: "हमारे <em>डॉक्टरों</em> से मिलें।",
    doctorsText: "आशीर्वाद हॉस्पिटल के मेडिकल प्रोफेशनल्स के बारे में जानें। सत्यापित योग्यता और परामर्श संबंधी जानकारी मिलने पर डॉक्टर प्रोफाइल यहाँ अपडेट किए जा सकते हैं।",
    profilePending: "प्रोफाइल जोड़ी जानी है",
    doctorOne: "डॉक्टर प्रोफाइल",
    doctorOneRole: "मातृत्व / महिला स्वास्थ्य",
    doctorTwo: "डॉक्टर प्रोफाइल",
    doctorTwoRole: "विशेषज्ञ की जानकारी की पुष्टि बाकी",
    moreDoctors: "अन्य डॉक्टर",
    moreDoctorsText: "जानकारी मिलने पर अन्य सत्यापित प्रोफाइल जोड़ी जा सकती हैं।",
    doctorNote: "डॉक्टरों के नाम, योग्यता और समय की पुष्टि होना बाकी है।",

    appointmentKicker: "आइए बात करें",
    appointmentTitle: "आपका अगला कदम<br>एक <em>बातचीत</em> से शुरू हो।",
    appointmentText: "कुछ जानकारी भरें। आपकी पूछताछ WhatsApp में खुल जाएगी, जहाँ से आप इसे अस्पताल को भेज सकते हैं।",
    preferCall: "फोन करना चाहेंगे?",
    formTitle: "अपॉइंटमेंट पूछताछ",
    nameLabel: "आपका नाम",
    namePlaceholder: "अपना नाम लिखें",
    phoneLabel: "फोन नंबर",
    phonePlaceholder: "अपना मोबाइल नंबर लिखें",
    visitLabel: "किस बारे में पूछताछ है",
    messageLabel: "क्या आप कुछ और बताना चाहेंगे? (वैकल्पिक)",
    messagePlaceholder: "अपना संदेश लिखें...",
    sendWhatsapp: "WhatsApp पर आगे बढ़ें",
    formDisclaimer: "यह केवल पूछताछ है, कन्फर्म अपॉइंटमेंट नहीं। इस फॉर्म में संवेदनशील मेडिकल जानकारी साझा न करें।",

    contactKicker: "हम तक पहुँचें",
    contactTitle: "हम हैं<br><em>आपके पास।</em>",
    contactText: "नालागढ़ में आशीर्वाद हॉस्पिटल आएँ या संपर्क करें। रास्ता देखने के लिए Google Maps खोलें।",
    addressLabel: "पता",
    openMaps: "Google Maps में खोलें ↗",
    footerLine: "अपनापन और देखभाल। ज़रूरत के समय हम आपके साथ।",
    backTop: "ऊपर जाएँ ↑",
    quickEnquiry: "पूछताछ"
  }
};


// 3. LANGUAGE SWITCHER

let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang =
    language === "hi" ? "hi" : "en";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[language][key]) {
      element.innerHTML = translations[language][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  document.getElementById("languageToggle").textContent =
    language === "en" ? "हिंदी" : "English";
}

document.getElementById("languageToggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "hi" : "en");
});


// 4. DYNAMIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// 5. HOSPITAL PHONE NUMBER

document.querySelectorAll("[data-contact-phone]").forEach(element => {
  element.textContent = SITE_CONFIG.phoneDisplay;
});


// 6. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// 7. SCROLL REVEAL ANIMATIONS

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});


// 8. WHATSAPP APPOINTMENT BOOKING

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const error = document.getElementById("formError");

  const patientPhone = String(data.get("phone")).replace(/\D/g, "");

  // Validate patient mobile number
  if (!/^\d{10}$/.test(patientPhone)) {
    error.textContent = currentLanguage === "hi"
      ? "कृपया 10 अंकों का मोबाइल नंबर लिखें।"
      : "Please enter a valid 10-digit mobile number.";

    return;
  }

  // Validate hospital WhatsApp number
  if (!/^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber.replace(/\D/g, ""))) {
    error.textContent = currentLanguage === "hi"
      ? "अस्पताल का सत्यापित WhatsApp नंबर जोड़ना बाकी है। कृपया अस्पताल से सीधे संपर्क करें।"
      : "The hospital WhatsApp number has not been configured yet. Please contact the hospital directly.";

    return;
  }

  error.textContent = "";

  // Prepare WhatsApp message
  const message = currentLanguage === "hi"
    ? `नमस्ते आशीर्वाद हॉस्पिटल,

मुझे अपॉइंटमेंट/जानकारी चाहिए।

नाम: ${data.get("name")}
फोन: ${data.get("phone")}
पूछताछ: ${data.get("visit")}
संदेश: ${data.get("message") || "कोई अतिरिक्त संदेश नहीं"}`
    : `Hello Aashirwad Hospital,

I would like to enquire about an appointment.

Name: ${data.get("name")}
Phone: ${data.get("phone")}
Enquiry: ${data.get("visit")}
Message: ${data.get("message") || "No additional message"}`;

  const whatsappURL =
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener");
});
