import { coursesData, type CourseItem } from "./courses";
import { kitsData } from "./kits";
import { release, type Publication } from "./release";

interface Lesson {
  publicationStatus: Publication;
  featuredOrder: number;
  featured: boolean;
  freeLessonAvailable: boolean;
  certificateEligible: boolean;
  hardwareRequirement:
    | "No Hardware Kit Required"
    | "Hardware Kit Optional"
    | "Hardware Required for Physical Build";
  compatibleKitIds: string[];
  learningStages: string[];
  projectKeywords: string[];
  searchAliases: string[];
  prerequisites: string;
  deviceRequirements: string;
  publishedPrice?: number;
  publishedBundlePrice?: number;
  shortDescription: string;
  question: string;
  choices: [string, string];
  correct: number;
  explanation: string;
}

// Publication here covers only the existing public introductions and their
// practice activities. The full curriculum, prices and kit offers stay separate.
const intro = {
  featured: true,
  freeLessonAvailable: true,
  certificateEligible: false,
  prerequisites: "No previous experience needed",
  deviceRequirements: "Phone, tablet or computer with internet access",
  hardwareRequirement: "No Hardware Kit Required",
} as const;
const lessons: Record<string, Lesson> = {
  "course-arduino-ldr": {
    ...intro,
    publicationStatus: "published",
    featuredOrder: 1,
    learningStages: ["Foundation", "Creator"],
    compatibleKitIds: ["kit-arduino-starter"],
    hardwareRequirement: "Hardware Required for Physical Build",
    projectKeywords: ["electronics", "light sensor", "LDR", "breadboard", "LED", "Arduino Uno"],
    searchAliases: ["automatic light", "night lamp", "streetlight"],
    shortDescription: "Plan a street light that switches itself on at dusk using a light sensor.",
    question: "Which part tells the controller how bright the street is?",
    choices: ["The LED", "The light sensor"],
    correct: 1,
    explanation:
      "The light sensor provides an input. The controller compares it with a threshold and sets the LED output.",
  },
  "course-intro-robotics": {
    ...intro,
    publicationStatus: "published",
    featuredOrder: 2,
    learningStages: ["Explorer", "Creator"],
    compatibleKitIds: ["kit-2wd-rover"],
    hardwareRequirement: "Hardware Required for Physical Build",
    projectKeywords: ["obstacle-avoiding rover", "ultrasonic sensor", "motor", "wheels"],
    searchAliases: ["robot car", "robotics kit", "robot buggy", "introduction to robotics"],
    shortDescription: "Test a rover’s distance sensor and make the motors stop before a collision.",
    question: "The rover stops at 20 cm or closer. What happens at exactly 20 cm?",
    choices: ["It stops", "It keeps moving"],
    correct: 0,
    explanation: "The rule includes 20 cm. Compare 20 cm and 21 cm in the simulator to see the difference.",
  },
  "course-coding-python": {
    ...intro,
    publicationStatus: "published",
    featuredOrder: 3,
    compatibleKitIds: [],
    learningStages: ["Foundation", "Creator"],
    projectKeywords: ["game programming", "quiz", "variables"],
    searchAliases: ["make a game", "python programming", "code a game"],
    shortDescription: "Trace a line of Python and predict how a game updates the player’s score.",
    question: "Start with score = 2. Run score = score + 3 twice. What does print(score) show?",
    choices: ["5", "8"],
    correct: 1,
    explanation:
      "Python uses the current score each time. The first update stores 5 and the second stores 8.",
  },
  "course-rgb-pwm": {
    ...intro,
    publicationStatus: "published",
    featuredOrder: 4,
    learningStages: ["Explorer"],
    compatibleKitIds: ["kit-rgb-mood-lamp"],
    hardwareRequirement: "Hardware Kit Optional",
    projectKeywords: ["electronics", "RGB LED", "colour mixer", "PWM"],
    searchAliases: ["color", "mood light"],
    shortDescription: "Mix red, green and blue light to choose a colour for a mood lamp.",
    question: "With blue off, which two light channels can you mix to make yellow?",
    choices: ["Red and green", "Green and blue"],
    correct: 0,
    explanation:
      "Light mixes additively. Red and green light combine to look yellow. Adding blue moves the colour towards white.",
  },
  "course-iot-beginners": {
    ...intro,
    publicationStatus: "published",
    featuredOrder: 5,
    learningStages: ["Creator"],
    compatibleKitIds: ["kit-iot-builder"],
    hardwareRequirement: "Hardware Required for Physical Build",
    projectKeywords: ["Wi-Fi", "sensor", "internet of things"],
    searchAliases: ["smart home", "wifi"],
    shortDescription: "Follow a sensor reading from a connected device to an online dashboard.",
    question: "A sensor keeps measuring while Wi-Fi is disconnected. Which value might be out of date?",
    choices: ["The latest local measurement", "The reading on the remote dashboard"],
    correct: 1,
    explanation:
      "The sensor can measure locally without Wi-Fi. The dashboard needs a connection to receive the new reading.",
  },
  "course-ai-basics": {
    ...intro,
    publicationStatus: "published",
    featuredOrder: 6,
    compatibleKitIds: [],
    learningStages: ["Explorer"],
    projectKeywords: ["artificial intelligence", "machine learning", "data"],
    searchAliases: ["image classifier", "image recognition"],
    shortDescription: "Design a fair test for an image classifier using photos it has never seen.",
    question: "Which photos best test whether a model can recognise new examples?",
    choices: ["Photos saved for testing", "The same photos it trained on"],
    correct: 0,
    explanation:
      "A model can memorise training images. Set aside different examples before training to test how well it generalises.",
  },
};
export type PublicCourse = Lesson &
  Pick<CourseItem, "id" | "slug" | "title" | "category" | "level" | "thumbnailLabel"> & {
    duration: string;
    projectCount: number;
    hasKit: boolean;
  };
export const catalogue: PublicCourse[] = coursesData
  .flatMap(({ id, slug, title, category, level, thumbnailLabel }) => {
    const item = lessons[id];
    if (!release.publishLessons || item?.publicationStatus !== "published" || !item.freeLessonAvailable)
      return [];
    return [
      {
        id,
        slug,
        title,
        category,
        level,
        thumbnailLabel,
        ...item,
        hasKit: item.compatibleKitIds.length > 0,
        duration: "About 5 min",
        projectCount: 1,
      },
    ];
  })
  .sort((a, b) => a.featuredOrder - b.featuredOrder);
export const freeLesson = catalogue.find((c) => c.slug === "intro-to-robotics") ?? catalogue[0];
export const guides = kitsData.filter((kit) => catalogue.some((c) => c.compatibleKitIds.includes(kit.id)));
export const kitCategories: Record<string, string> = {
  "kit-2wd-rover": "Robotics",
  "kit-arduino-starter": "Electronics",
  "kit-rgb-mood-lamp": "Electronics",
  "kit-iot-builder": "IoT",
};
export function relevance(c: PublicCourse, query: string) {
  const fields = [
    c.title,
    c.category,
    ...c.projectKeywords,
    ...c.searchAliases,
    "free lesson",
    c.shortDescription,
  ].map((s) => s.toLowerCase());
  const phrase = query
    .toLowerCase()
    .trim()
    .replace(/^free lessons$/, "free lesson");
  if (phrase === "free lesson") return c.freeLessonAvailable ? 100 : 0;
  if (!phrase) return 1;
  const index = fields.findIndex((s) => s.includes(phrase));
  if (index !== -1) return index === 0 ? 110 : index === 1 ? 105 : 100;
  return phrase.split(/\s+/).every((word) => fields.some((s) => s.includes(word))) ? 1 : 0;
}
