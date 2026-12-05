/**
 * PLACEHOLDER DATA — Physical hardware kits & course bundles.
 * Prices and stock labels are PLACEHOLDER DATA for UI preview.
 */
export interface KitBundleItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  level: "Beginner" | "Intermediate";
  classRange: string;
  /** PLACEHOLDER DATA: Replace with real kit-only price */
  kitOnlyPrice: number;
  /** PLACEHOLDER DATA: Replace with real bundle price */
  bundlePrice: number;
  linkedCourseSlug: string;
  linkedCourseTitle: string;
  safetyNote: string;
  deliveryEstimate: string;
  contents: string[];
  badgeColor: "primary" | "accent" | "green";
}

export const kitsData: KitBundleItem[] = [
  {
    id: "kit-arduino-starter",
    slug: "arduino-starter-kit",
    name: "STEMBotica Arduino Starter Kit",
    tagline: "Everything needed to build the Smart Street Light (LDR) and 3 bonus circuits.",
    level: "Beginner",
    classRange: "Class 6–9",
    kitOnlyPrice: 1699,
    bundlePrice: 2499,
    linkedCourseSlug: "arduino-basics-smart-street-light",
    linkedCourseTitle: "Arduino Basics: Build a Smart Street Light (LDR)",
    safetyNote: "5V USB powered, zero soldering required.",
    deliveryEstimate: "3–6 business days across India [Placeholder]",
    contents: [
      "Arduino Uno Compatible Board + USB Cable",
      "400-Point Solderless Breadboard",
      "LDR Light Sensors x2 & Push Buttons x2",
      "Red, Yellow, Green, White LEDs + 220Ω / 10kΩ Resistors",
      "Jumper Wire Pack + Printed Pinout Card",
    ],
    badgeColor: "primary",
  },
  {
    id: "kit-rgb-mood-lamp",
    slug: "creative-rgb-mood-lamp-kit",
    name: "STEMBotica Creative Light & PWM Kit",
    tagline: "Hands-on RGB colour mixing kit tailored for younger Class 4–6 makers.",
    level: "Beginner",
    classRange: "Class 4–6",
    kitOnlyPrice: 1399,
    bundlePrice: 1999,
    linkedCourseSlug: "rgb-led-and-pwm-mood-lamp",
    linkedCourseTitle: "RGB LED and PWM Mood Lamp",
    safetyNote: "Low-voltage 5V components with frosted diffuser dome.",
    deliveryEstimate: "3–6 business days across India [Placeholder]",
    contents: [
      "Microcontroller Board + USB Cable",
      "Common-Cathode RGB LEDs x3 + Frosted Diffuser Dome",
      "Rotary Potentiometer Knobs x2",
      "Mini Breadboard, Resistors & Jumper Wires",
      "Printed Colour Mixing Reference Guide",
    ],
    badgeColor: "accent",
  },
  {
    id: "kit-iot-builder",
    slug: "wifi-iot-builder-kit",
    name: "STEMBotica Wi-Fi IoT Builder Kit",
    tagline: "Build connected temperature monitors, moisture alerts, and smart home demos.",
    level: "Intermediate",
    classRange: "Class 8–12",
    kitOnlyPrice: 2099,
    bundlePrice: 3299,
    linkedCourseSlug: "iot-for-beginners",
    linkedCourseTitle: "IoT for Beginners",
    safetyNote: "3.3V–5V safe sensors only; no 220V mains wiring.",
    deliveryEstimate: "3–6 business days across India [Placeholder]",
    contents: [
      "ESP8266 NodeMCU / ESP32 Wi-Fi Board + USB Cable",
      "DHT11 Temperature & Humidity Sensor",
      "Soil Moisture Sensor + 5V Demo Relay Module",
      "Breadboard, Buzzer, LEDs & Jumper Wires",
    ],
    badgeColor: "green",
  },
  {
    id: "kit-2wd-rover",
    slug: "2wd-obstacle-rover-kit",
    name: "STEMBotica 2WD Obstacle Rover Kit",
    tagline: "Complete wheeled robotics kit with chassis, dual gear motors, and ultrasonic eyes.",
    level: "Intermediate",
    classRange: "Class 6–9",
    kitOnlyPrice: 2499,
    bundlePrice: 3799,
    linkedCourseSlug: "intro-to-robotics",
    linkedCourseTitle: "Intro to Robotics",
    safetyNote: "Includes screwdriver & pre-cut acrylic chassis; add 4x AA cells locally.",
    deliveryEstimate: "4–7 business days across India [Placeholder]",
    contents: [
      "2WD Acrylic Chassis + Caster Wheel + Screws",
      "Dual BO Gear Motors + Rubber Wheels",
      "Arduino Uno Compatible Board + L298N Motor Driver",
      "HC-SR04 Ultrasonic Sensor + Mounting Bracket",
      "AA Battery Holder & Jumper Cables",
    ],
    badgeColor: "primary",
  },
];
