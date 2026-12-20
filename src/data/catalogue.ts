import { hardwareLabels, validateCatalogue, type Hardware } from "@/lib/products";
import type { CourseItem } from "./courses";
import { identities } from "./courseIdentity";
import { kitsData } from "./kits";
import { release, type Publication } from "./release";

interface Listing {
  listedOn: string;
  additionalCategories?: CourseItem["category"][];
  accessMonths?: number;
  fullCourse?: {
    lessonCount?: number;
    certificateRequirements?: string;
    duration?: string;
    projectCount?: number;
    certificateEligible?: boolean;
  };
  publicationStatus: Publication;
  featuredOrder: number;
  featured: boolean;
  hardware: Hardware;
  hardwareExplanation: string;
  recommendedKitIds: string[];
  expansionKitIds: string[];
  requiredComponents: string[];
  academicReview?: boolean;
  compatibleKitIds: string[];
  learningStages: string[];
  projectKeywords: string[];
  searchAliases: string[];
  prerequisites: string;
  deviceRequirements: string;
  publishedPrice?: number;

  shortDescription: string;
}

// Publication here covers only the existing public introductions and their
// course outlines. The full curriculum, prices and kit offers stay separate.
const intro = {
  featured: true,
  prerequisites: "No previous experience needed",
  deviceRequirements: "Phone, tablet or computer with internet access",
  hardware: "none",
  hardwareExplanation: "The project runs digitally without a hardware kit.",
  recommendedKitIds: [] as string[],
  expansionKitIds: [] as string[],
  requiredComponents: [] as string[],
} as const;
const listings: Record<string, Listing> = {
  "course-arduino-ldr": {
    ...intro,
    listedOn: "2026-12-18",
    publicationStatus: "published",
    additionalCategories: ["STEM Basics"],
    featuredOrder: 1,
    learningStages: ["Foundation", "Creator"],
    compatibleKitIds: ["kit-arduino-starter"],
    recommendedKitIds: ["kit-arduino-starter"],
    hardware: "optional",
    academicReview: true,
    hardwareExplanation:
      "Test the light-control rule in a simulation. Use compatible parts to test the circuit physically.",
    requiredComponents: [
      "Arduino Uno compatible board and USB cable",
      "LDR, 10 kΩ resistor and breadboard",
      "One LED, 220 Ω resistor and jumper wires",
    ],
    projectKeywords: [
      "electronics",
      "light sensor",
      "LDR",
      "light dependent resistor",
      "breadboard",
      "LED",
      "Arduino Uno",
    ],
    searchAliases: [
      "Arduino Basics: Build a Smart Street Light (LDR)",
      "automatic light",
      "night lamp",
      "streetlight",
    ],
    shortDescription: "Plan a street light that switches itself on at dusk using a light sensor.",
  },
  "course-intro-robotics": {
    ...intro,
    listedOn: "2026-12-18",
    publicationStatus: "published",
    additionalCategories: ["Arduino"],
    featuredOrder: 2,
    learningStages: ["Explorer", "Creator"],
    compatibleKitIds: ["kit-2wd-rover"],
    recommendedKitIds: ["kit-2wd-rover"],
    hardware: "optional",
    academicReview: true,
    hardwareExplanation:
      "Test the obstacle rule virtually. Assembling a real rover requires a chassis, motors and sensor.",
    requiredComponents: [
      "Two-wheel chassis, two motors and wheels",
      "Arduino Uno compatible board, L298N driver and HC-SR04 sensor",
      "Compatible motor supply, holder and jumper wires",
    ],
    projectKeywords: ["obstacle-avoiding rover", "ultrasonic sensor", "motor", "wheels"],
    searchAliases: ["Intro to Robotics", "robot car", "robotics kit", "robot buggy", "Arduino Uno"],
    shortDescription: "Test a rover’s distance sensor and make the motors stop before a collision.",
  },
  "course-coding-python": {
    ...intro,
    listedOn: "2026-12-18",
    publicationStatus: "published",
    featuredOrder: 3,
    compatibleKitIds: [],
    learningStages: ["Foundation", "Creator"],
    projectKeywords: ["game programming", "quiz", "variables"],
    searchAliases: ["Coding for Kids with Python", "make a game", "python programming", "code a game"],
    shortDescription: "Trace a line of Python and predict how a game updates the player’s score.",
  },
  "course-rgb-pwm": {
    ...intro,
    listedOn: "2026-12-18",
    publicationStatus: "published",
    featuredOrder: 4,
    learningStages: ["Explorer"],
    compatibleKitIds: ["kit-rgb-mood-lamp"],
    recommendedKitIds: ["kit-rgb-mood-lamp"],
    hardware: "required",
    academicReview: true,
    hardwareExplanation: "Physical lamp assembly requires real components.",
    requiredComponents: [
      "Microcontroller and USB cable",
      "Common-cathode RGB LED, current-limiting resistors and breadboard",
      "Potentiometer and connecting wires",
    ],
    projectKeywords: ["electronics", "RGB LED", "colour mixer", "PWM", "pulse width modulation"],
    searchAliases: ["RGB LED and PWM Mood Lamp", "color", "mood light"],
    shortDescription: "Mix red, green and blue light to choose a colour for a mood lamp.",
  },
  "course-iot-beginners": {
    ...intro,
    listedOn: "2026-12-18",
    publicationStatus: "published",
    featuredOrder: 5,
    learningStages: ["Creator"],
    compatibleKitIds: ["kit-iot-builder"],
    recommendedKitIds: ["kit-iot-builder"],
    hardware: "required",
    academicReview: true,
    hardwareExplanation:
      "Measuring real room conditions and transmitting readings requires a physical sensor and Wi-Fi board.",
    requiredComponents: [
      "ESP8266 or ESP32 board and USB cable",
      "Compatible DHT11 sensor, breadboard and jumper wires",
      "Wi-Fi connection",
    ],
    projectKeywords: ["Wi-Fi", "sensor", "internet of things"],
    searchAliases: ["IoT for Beginners", "smart home", "wifi"],
    shortDescription: "Follow a sensor reading from a connected device to an online dashboard.",
  },
  "course-ai-basics": {
    ...intro,
    listedOn: "2026-12-18",
    publicationStatus: "published",
    featuredOrder: 6,
    compatibleKitIds: [],
    learningStages: ["Explorer"],
    projectKeywords: ["artificial intelligence", "machine learning", "data"],
    searchAliases: ["AI Basics for Students", "image classifier", "image recognition"],
    shortDescription: "Design a fair test for an image classifier using photos it has never seen.",
  },
};
export type PublicCourse = Listing &
  Pick<CourseItem, "id" | "slug" | "title" | "category" | "level" | "thumbnailLabel"> & {
    hasKit: boolean;
    hardwareRequirement: string;
  };
const coursesData = Object.values(identities);
export const catalogue: PublicCourse[] = coursesData
  .flatMap(({ id, slug, title, category, level, thumbnailLabel }) => {
    const item = listings[id];
    if (!release.publishLessons || item?.publicationStatus !== "published") return [];
    return [
      {
        id,
        slug,
        title,
        category,
        level,
        thumbnailLabel,
        ...item,
        hardwareRequirement: hardwareLabels[item.hardware],
        hasKit: item.compatibleKitIds.length > 0,
      },
    ];
  })
  .sort((a, b) => a.featuredOrder - b.featuredOrder);
for (const id of Object.keys(listings)) {
  if (!coursesData.some((c) => c.id === id)) throw Error("Unknown course: " + id);
}
validateCatalogue(
  Object.entries(listings).map(([id, c]) => ({ id, ...c })),
  kitsData,
);
export const guides = kitsData
  .filter((k) => k.publicationStatus === "published" && k.productType !== "Components & Accessories")
  .sort((a, b) => a.displayOrder - b.displayOrder);
export const kitFilters = Array.from(new Set(guides.flatMap((k) => [k.category,...(k.additionalCategories??[]), k.productType])));
export const matchingCourses = (kitId: string) =>
  catalogue.filter((c) => [...c.compatibleKitIds, ...c.expansionKitIds].includes(kitId));
export const recommended = (course: PublicCourse) =>
  guides.filter((k) => course.recommendedKitIds.includes(k.id));
export function relevance(c: PublicCourse, query: string) {
  const fields = [
    c.title,
    c.category,
    ...c.projectKeywords,
    ...c.searchAliases,
    "course overview",
    c.shortDescription,
  ].map((s) => s.toLowerCase());
  const phrase = query
    .toLowerCase()
    .trim()
    .replace(/\boverviews\b/g, "overview");
  if (!phrase) return 1;
  const index = fields.findIndex((s) => s.includes(phrase));
  if (index !== -1) return index === 0 ? 110 : index === 1 ? 105 : 100;
  return phrase.split(/\s+/).every((word) => fields.some((s) => s.includes(word))) ? 1 : 0;
}
