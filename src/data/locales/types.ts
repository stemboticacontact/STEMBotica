export type LanguageCode = "en" | "hi";

export interface LocaleDictionary {
  languageName: string;
  nav: {
    home: string;
    courses: string;
    kits: string;
    schools: string;
    about: string;
    contact: string;
    login: string;
    dashboard: string;
    searchPlaceholder: string;
    backToMainSite: string;
    cart: string;
    openMenu: string;
    closeMenu: string;
  };
  common: {
    exploreCourses: string;
    forSchools: string;
    viewCourse: string;
    addToCart: string;
    enrolNow: string;
    kitIncluded: string;
    courseOnly: string;
    coursePlusKit: string;
    placeholderNotice: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    programsTitle: string;
    legalTitle: string;
    backToMainSite: string;
    rights: string;
    affiliationNote: string;
  };
  whatsapp: {
    tooltip: string;
    ariaLabel: string;
  };
}
