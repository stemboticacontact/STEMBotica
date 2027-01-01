import type { PhysicalProduct } from "@/lib/products";

export type Kit = PhysicalProduct & {
  category: string;
  additionalCategories?: string[];
  technologies?: string[];
  gallery?: { image: string; caption: string }[];
  giftOptions?: string[];
  delivery?: string;
  returns?: string;
  faq?: [string, string][];
  quantities?: Record<string, number>;
  productType:
    | "Course Kits"
    | "Standalone STEM Kits"
    | "STEM Activity Kits"
    | "Birthday & Gifting"
    | "Expansion Kits"
    | "School & Classroom Kits"
    | "Components & Accessories"
    | "Other";
  description: string;
  image: string;
  level?: string;
  outcome: string;
  project: string;
  equipment: string;
  instructions?: string;
  contents: string[];
  featured: boolean;
  displayOrder: number;
  kitOnlyPrice?: number;
};
// Publication applies to the existing component guides. kitOnlyPrice is for the local sandbox only.
const guide = {
  productType: "Course Kits" as const,
  featured: false,
  publicationStatus: "published" as const,
  purchaseIndependently: true,
  purchaseWithCourse: true,
  stockStatus: "unknown" as const,
  shippingAvailability: false,
  requiredBaseKitIds: [] as string[],
  relatedKitIds: [] as string[],
};
export const kitsData: Kit[] = [
  {
    id: "kit-arduino-starter",
    slug: "arduino-starter-kit",
    name: "STEMBotica Arduino Starter Kit",
    quantities: { "LDR light sensors": 2, "Push buttons": 2 },
    level: "Beginner",
    kitOnlyPrice: process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true" ? 1699 : undefined,
    ...guide,
    category: "Electronics",
    displayOrder: 1,
    technologies: ["Arduino", "Light sensors"],
    relatedKitIds: ["kit-rgb-mood-lamp", "kit-2wd-rover"],
    image: "arduino-basics-smart-street-light-v2.webp",
    description: "Build a light-sensitive circuit with an Arduino board and an LDR.",
    outcome: "Read a light sensor and control an LED.",
    project: "Automatic street light",
    equipment: "Computer with USB and the appropriate board software.",
    contents: [
      "Arduino Uno Compatible Board + USB Cable",
      "400-Point Solderless Breadboard",
      "LDR light sensors",
      "Push buttons",
      "Red, Yellow, Green, White LEDs + 220Ω / 10kΩ Resistors",
      "Jumper Wire Pack + Printed Pinout Card",
    ],
  },
  {
    id: "kit-rgb-mood-lamp",
    slug: "creative-rgb-mood-lamp-kit",
    name: "STEMBotica Creative Light & PWM Kit",
    quantities: { "Common-cathode RGB LEDs": 3, "Rotary potentiometer knobs": 2 },
    level: "Beginner",
    kitOnlyPrice: process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true" ? 1399 : undefined,
    ...guide,
    category: "Electronics",
    displayOrder: 2,
    technologies: ["RGB LED", "PWM"],
    relatedKitIds: ["kit-arduino-starter"],
    image: "rgb-led-and-pwm-mood-lamp-v2.webp",
    description: "Mix colours using an RGB LED and a microcontroller.",
    outcome: "Adjust brightness on three colour channels.",
    project: "Colour-changing mood lamp",
    equipment: "Computer with USB and a compatible programming environment.",
    contents: [
      "Microcontroller Board + USB Cable",
      "Common-cathode RGB LEDs",
      "Frosted diffuser dome",
      "Rotary potentiometer knobs",
      "Mini Breadboard, Resistors & Jumper Wires",
      "Printed Colour Mixing Reference Guide",
    ],
  },
  {
    id: "kit-iot-builder",
    slug: "wifi-iot-builder-kit",
    name: "STEMBotica Wi-Fi IoT Builder Kit",
    level: "Intermediate",
    kitOnlyPrice: process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true" ? 2099 : undefined,
    ...guide,
    category: "IoT",
    displayOrder: 3,
    technologies: ["Wi-Fi", "ESP32", "ESP8266"],
    relatedKitIds: ["kit-arduino-starter"],
    image: "iot-for-beginners-v2.webp",
    description: "Explore connected sensor projects with a Wi-Fi board.",
    outcome: "Compare local readings with updates sent over a network.",
    project: "Temperature monitor",
    equipment: "Computer, compatible Wi-Fi and a suitable power supply.",
    contents: [
      "ESP8266 NodeMCU / ESP32 Wi-Fi Board + USB Cable",
      "DHT11 Temperature & Humidity Sensor",
      "Soil Moisture Sensor + 5V Demo Relay Module",
      "Breadboard, Buzzer, LEDs & Jumper Wires",
    ],
  },
  {
    id: "kit-2wd-rover",
    slug: "2wd-obstacle-rover-kit",
    name: "STEMBotica 2WD Obstacle Rover Kit",
    quantities: { "BO gear motors": 2 },
    level: "Intermediate",
    kitOnlyPrice: process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true" ? 2499 : undefined,
    ...guide,
    category: "Robotics",
    displayOrder: 4,
    technologies: ["Arduino", "Ultrasonic sensors"],
    relatedKitIds: ["kit-arduino-starter"],
    image: "intro-to-robotics-v2.webp",
    gallery: [{ image: "rover-square.webp", caption: "Rover project in a home workspace" }],
    description: "Explore how motors, wheels and a distance sensor work together.",
    outcome: "Test obstacle detection and motor control.",
    project: "Two-wheel obstacle rover",
    equipment: "Computer, suitable motor power supply and batteries compatible with the holder.",
    contents: [
      "2WD Acrylic Chassis + Caster Wheel + Screws",
      "BO gear motors",
      "Rubber wheels",
      "Arduino Uno Compatible Board + L298N Motor Driver",
      "HC-SR04 Ultrasonic Sensor + Mounting Bracket",
      "AA Battery Holder & Jumper Cables",
    ],
  },
];
