export const siteConfig = {
  brandName: "STEMBotica",
  subdomainUrl: "https://stemboticacontact.github.io/STEMBotica",
  mainSiteUrl: "https://stembotica.co.in",
  tagline: "Learn Robotics, IoT, Arduino, Coding & AI by Building Real Projects",
  brandTagline: "From Roots to Rockets",
  location: {
    city: "Muradnagar, Ghaziabad",
    state: "Uttar Pradesh",
    country: "India",
    addressPlaceholder:
      "Muradnagar, Ghaziabad, Uttar Pradesh, India",
  },
  contact: {
    phonePlaceholder: "+91 [Add phone number]",
    emailPlaceholder: "learn@stembotica.co.in [Verify email]",
    whatsappUrl: "https://wa.me/919520559669",
    whatsappDisplayNumber: "+91 95205 59669",
    supportHours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
  },
  socialLinks: [
    { label: "X", href: "https://x.com/stembotica" },
    { label: "YouTube", href: "https://www.youtube.com/@stembotica" },
    { label: "Instagram", href: "https://www.instagram.com/stembotica/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/stembotica/" },
  ],
  navLinks: [
    { key: "home", href: "/" },
    { key: "courses", href: "/courses" },
    { key: "kits", href: "/kits" },
    { key: "schools", href: "/for-schools" },
    { key: "about", href: "/about" },
    { key: "contact", href: "/contact" },
  ] as const,
};
