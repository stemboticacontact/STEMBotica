export const siteConfig = {
  brandName: "STEMBotica",
  subdomainUrl: "https://learn.stembotica.co.in",
  mainSiteUrl: "https://stembotica.co.in",
  tagline: "Learn Robotics, IoT, Arduino, Coding & AI by Building Real Projects",
  affiliation: "Affiliated with KIET Group of Institutions, Ghaziabad",
  location: {
    city: "Muradnagar, Ghaziabad",
    state: "Uttar Pradesh",
    country: "India",
    addressPlaceholder:
      "STEMBotica Learning Lab, KIET Group of Institutions Campus, Delhi-NCR, Meerut Road (NH-58), Muradnagar, Ghaziabad, UP 201206 [Verify exact room/lab address]",
  },
  contact: {
    phonePlaceholder: "+91 [Add phone number]",
    emailPlaceholder: "learn@stembotica.co.in [Verify email]",
    whatsappNumberPlaceholder: "910000000000", // TODO: Replace with real WhatsApp number without + (e.g. 9198XXXXXXXX)
    whatsappDisplayPlaceholder: "+91 [WhatsApp number]",
    supportHours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
  },
  socialLinks: [
    { label: "YouTube", href: "#youtube-placeholder" },
    { label: "Instagram", href: "#instagram-placeholder" },
    { label: "LinkedIn", href: "#linkedin-placeholder" },
  ],
  navLinks: [
    { key: "courses", href: "/courses" },
    { key: "kits", href: "/kits" },
    { key: "schools", href: "/for-schools" },
    { key: "about", href: "/about" },
    { key: "contact", href: "/contact" },
  ] as const,
};
