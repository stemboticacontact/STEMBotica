import type { LocaleDictionary } from "./types";

/**
 * Hindi (Devanagari) translation dictionary.
 * Key global UI labels are translated; page-level sections can be expanded here
 * without changing any component code.
 */
export const hi: LocaleDictionary = {
  languageName: "हिन्दी",
  nav: {
    courses: "कोर्स",
    kits: "किट्स",
    schools: "स्कूलों के लिए",
    about: "हमारे बारे में",
    contact: "संपर्क",
    login: "लॉगिन",
    dashboard: "मेरे कोर्स",
    searchPlaceholder: "कोर्स खोजें (Arduino, Robotics, Python, IoT...)",
    backToMainSite: "मुख्य वेबसाइट पर जाएं",
    cart: "कार्ट",
    openMenu: "मेनू खोलें",
    closeMenu: "मेनू बंद करें",
  },
  common: {
    exploreCourses: "कोर्स देखें",
    forSchools: "स्कूलों के लिए",
    viewCourse: "कोर्स विवरण",
    addToCart: "कार्ट में जोड़ें",
    enrolNow: "अभी नामांकन करें",
    kitIncluded: "किट उपलब्ध",
    courseOnly: "केवल कोर्स",
    coursePlusKit: "कोर्स + किट",
    placeholderNotice: "नमूना सामग्री — लॉन्च से पहले वास्तविक जानकारी जोड़ें।",
  },
  footer: {
    description:
      "कक्षा 4 से 12 के छात्रों के लिए रोबोटिक्स, IoT, Arduino, कोडिंग और AI के प्रोजेक्ट-आधारित ऑनलाइन कोर्स — घर पर डिलीवर होने वाली हैंड्स-ऑन किट के साथ।",
    quickLinksTitle: "लिंक्स",
    programsTitle: "प्रोग्राम",
    legalTitle: "नियम और नीतियां",
    backToMainSite: "मुख्य वेबसाइट (stembotica.co.in)",
    rights: "STEMBotica. सर्वाधिकार सुरक्षित।",
    affiliationNote: "KIET Group of Institutions, मुरादनगर, गाज़ियाबाद से संबद्ध।",
  },
  whatsapp: {
    tooltip: "WhatsApp पर बात करें",
    ariaLabel: "WhatsApp पर STEMBotica से चैट करें",
  },
};
