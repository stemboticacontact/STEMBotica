/**
 * PLACEHOLDER DATA — Sample courses for STEMBotica (learn.stembotica.co.in).
 * All prices, ratings, student counts, trainer details, and lesson durations
 * are PLACEHOLDER DATA for UI prototyping. Update this file directly without
 * touching React components.
 */

export type CourseCategory =
  | "Robotics"
  | "IoT"
  | "Arduino"
  | "Coding"
  | "AI"
  | "STEM Basics";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  lessons: {
    title: string;
    duration: string;
    isPreview?: boolean;
    type: "video" | "simulation" | "project" | "quiz";
  }[];
}

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  titleHi?: string;
  shortDescription: string;
  fullSummary: string;
  category: CourseCategory;
  level: CourseLevel;
  classRange: "Class 4-6" | "Class 6-9" | "Class 8-12" | "Class 4-12";
  ageRange: string;
  duration: string;
  projectCount: number;
  languageSupport: string;
  /** PLACEHOLDER DATA: Replace with verified pricing */
  priceCourseOnly: number;
  /** Null when course is software-only (no physical hardware kit) */
  priceCoursePlusKit: number | null;
  hasKit: boolean;
  kitName?: string;
  kitContents?: string[];
  /** PLACEHOLDER DATA: Sample rating for UI preview */
  ratingPlaceholder: number;
  /** PLACEHOLDER DATA: Sample review count for UI preview */
  reviewCountPlaceholder: number;
  /** PLACEHOLDER DATA: Sample enrolment label */
  enrolledLabelPlaceholder: string;
  featured: boolean;
  thumbnailBg: string;
  thumbnailLabel: string;
  projectsBuilt: string[];
  learningOutcomes: string[];
  requirements: string[];
  whoIsThisFor: string[];
  trainer: {
    name: string;
    role: string;
    bio: string;
  };
  modules: CourseModule[];
  faqs: { question: string; answer: string }[];
}

export const coursesData: CourseItem[] = [
  {
    id: "course-arduino-ldr",
    slug: "arduino-basics-smart-street-light",
    title: "Arduino Basics: Build a Smart Street Light (LDR)",
    titleHi: "Arduino बेसिक्स: स्मार्ट स्ट्रीट लाइट (LDR) बनाएं",
    shortDescription:
      "Start electronics and C++ coding from zero by building an automatic day/night street light using an Arduino Uno and LDR sensor.",
    fullSummary:
      "Designed for first-time builders, this guided project course takes students from understanding breadboards and LEDs to programming an Arduino Uno with Light Dependent Resistors (LDR). Students can practice every circuit in Tinkercad before their physical kit arrives at home.",
    category: "Arduino",
    level: "Beginner",
    classRange: "Class 6-9",
    ageRange: "11–15 yrs",
    duration: "4 Weeks (12 Lessons)",
    projectCount: 4,
    languageSupport: "English + Hindi Explanations",
    priceCourseOnly: 999,
    priceCoursePlusKit: 2499,
    hasKit: true,
    kitName: "STEMBotica Arduino Starter Kit",
    kitContents: [
      "Arduino Uno Compatible Board + USB Cable",
      "400-Point Solderless Breadboard",
      "LDR (Light Dependent Resistor) Sensors x2",
      "Assorted LEDs (Red, Yellow, Green, White) & Resistors",
      "Male-to-Male & Male-to-Female Jumper Wires",
      "9V Battery Snap & Safety Guide Booklet",
    ],
    ratingPlaceholder: 4.8,
    reviewCountPlaceholder: 42,
    enrolledLabelPlaceholder: "Sample cohort [Add real count]",
    featured: true,
    thumbnailBg: "from-[#08547A] to-[#38B6E8]",
    thumbnailLabel: "Arduino + LDR Circuit",
    projectsBuilt: [
      "Blinking Traffic Signal Controller",
      "Push-Button Pedestrian Crossing Light",
      "Automatic Smart Street Light using LDR Sensor",
      "Night-Activated Room Security Indicator",
    ],
    learningOutcomes: [
      "Read basic circuit diagrams and build safely on a solderless breadboard",
      "Write clean Arduino C++ sketches using digitalWrite, analogRead, and if/else logic",
      "Simulate circuits virtually in Tinkercad before wiring physical hardware",
      "Debug loose connections, polarity, and resistor values independently",
    ],
    requirements: [
      "A laptop or desktop computer with USB port (Windows, Mac, or Chromebook)",
      "Basic comfort typing on a keyboard; no prior coding or electronics required",
      "Optional physical kit (students can start immediately on Tinkercad)",
    ],
    whoIsThisFor: [
      "Students in Class 6 to 9 curious about how automatic lights and gadgets work",
      "Beginners preparing for school science exhibitions or ATL tinkering labs",
      "Parents looking for structured screen time that ends in a working physical model",
    ],
    trainer: {
      name: "[Trainer Name Placeholder]",
      role: "Robotics & Embedded Systems Mentor, STEMBotica (KIET Campus)",
      bio: "[Add real bio here] — Mentors school students across NCR & UP in Arduino prototyping and hands-on STEM labs.",
    },
    modules: [
      {
        id: "m1",
        title: "Module 1: Safety, Circuits & Tinkercad Setup",
        duration: "45 mins",
        lessons: [
          { title: "How electricity flows safely in low-voltage 5V kits", duration: "10 min", isPreview: true, type: "video" },
          { title: "Creating your free Tinkercad Circuits workspace", duration: "12 min", isPreview: true, type: "simulation" },
          { title: "Breadboard rows, columns, and LED polarity", duration: "15 min", type: "video" },
          { title: "Quick Safety & Component Check Quiz", duration: "8 min", type: "quiz" },
        ],
      },
      {
        id: "m2",
        title: "Module 2: First Arduino Programs",
        duration: "1 hr 10 mins",
        lessons: [
          { title: "Meet the Arduino Uno pins and USB upload", duration: "15 min", type: "video" },
          { title: "Project 1: Blink & Traffic Light timing", duration: "25 min", type: "project" },
          { title: "Project 2: Reading a Push Button input", duration: "30 min", type: "project" },
        ],
      },
      {
        id: "m3",
        title: "Module 3: Sensors & Smart Street Light",
        duration: "1 hr 30 mins",
        lessons: [
          { title: "How an LDR senses brightness using voltage dividers", duration: "18 min", type: "video" },
          { title: "Reading Serial Monitor values in real time", duration: "20 min", type: "simulation" },
          { title: "Project 3: Build & calibrate the Smart Street Light", duration: "35 min", type: "project" },
          { title: "Project 4: Add a manual override & showcase tips", duration: "17 min", type: "project" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is soldering required for this course?",
        answer: "No. Every circuit uses a 5V USB-powered breadboard and jumper wires, making it safe for home use.",
      },
      {
        question: "Can my child start before the kit arrives?",
        answer: "Yes! Module 1 and all circuit prototypes work inside free browser-based Tinkercad simulations from day one.",
      },
    ],
  },
  {
    id: "course-rgb-pwm",
    slug: "rgb-led-and-pwm-mood-lamp",
    title: "RGB LED and PWM Mood Lamp",
    titleHi: "RGB LED और PWM मूड लैंप प्रोजेक्ट",
    shortDescription:
      "Master colour mixing, Pulse Width Modulation (PWM), and potentiometer controls to build a custom desk mood lamp.",
    fullSummary:
      "Students explore how digital microcontrollers create smooth dimming and millions of colours using PWM. By combining RGB LEDs, potentiometers, and simple code loops, learners build a real desk lamp they can customize and gift or display.",
    category: "STEM Basics",
    level: "Beginner",
    classRange: "Class 4-6",
    ageRange: "9–12 yrs",
    duration: "3 Weeks (9 Lessons)",
    projectCount: 3,
    languageSupport: "English + Hindi Explanations",
    priceCourseOnly: 799,
    priceCoursePlusKit: 1999,
    hasKit: true,
    kitName: "STEMBotica Creative Light Kit",
    kitContents: [
      "Microcontroller Board + USB Cable",
      "Common-Cathode RGB LEDs x3 + Frosted Diffuser Dome",
      "Rotary Potentiometer Knobs x2",
      "Mini Breadboard, Resistors & Jumper Wires",
      "Printed Colour Mixing Reference Card",
    ],
    ratingPlaceholder: 4.7,
    reviewCountPlaceholder: 29,
    enrolledLabelPlaceholder: "Sample cohort [Add real count]",
    featured: true,
    thumbnailBg: "from-[#F2541B] to-[#F59E0B]",
    thumbnailLabel: "PWM & Colour Mixing",
    projectsBuilt: [
      "Breathing Sunset Night Light",
      "3-Knob Custom Colour Mixer",
      "Frosted Desk Mood Lamp with Party Cycle Mode",
    ],
    learningOutcomes: [
      "Understand Red-Green-Blue additive colour mixing",
      "Use analogWrite (PWM) to fade lights smoothly instead of just ON/OFF",
      "Connect rotary knobs (potentiometers) to control brightness and hue",
    ],
    requirements: [
      "Laptop or PC with internet connection",
      "No prior coding needed — beginner friendly for Class 4–6",
    ],
    whoIsThisFor: [
      "Young makers (age 9–12) who enjoy art + technology projects",
      "Students taking their first step from block thinking into real hardware",
    ],
    trainer: {
      name: "[Trainer Name Placeholder]",
      role: "Junior STEM Educator, STEMBotica",
      bio: "[Add real bio here] — Specializes in creative electronics workshops for primary and middle school learners.",
    },
    modules: [
      {
        id: "m1",
        title: "Module 1: Colours & Safe Dimming",
        duration: "40 mins",
        lessons: [
          { title: "How RGB LEDs mix light inside one bulb", duration: "12 min", isPreview: true, type: "video" },
          { title: "Simulating PWM waves in Tinkercad", duration: "15 min", type: "simulation" },
          { title: "Project 1: Smooth Breathing Night Light", duration: "13 min", type: "project" },
        ],
      },
      {
        id: "m2",
        title: "Module 2: Knobs, Modes & Lamp Assembly",
        duration: "1 hr 15 mins",
        lessons: [
          { title: "Reading a Potentiometer dial (0 to 1023)", duration: "20 min", type: "video" },
          { title: "Project 2: Dial-Your-Colour Mixer", duration: "25 min", type: "project" },
          { title: "Project 3: Diffuser Mood Lamp Showcase", duration: "30 min", type: "project" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is this too advanced for a Class 4 student?",
        answer: "We pace every step visually with clear wiring overlays and Hindi/English explanations so 9-year-olds can follow along comfortably.",
      },
    ],
  },
  {
    id: "course-iot-beginners",
    slug: "iot-for-beginners",
    title: "IoT for Beginners",
    titleHi: "शुरुआती छात्रों के लिए IoT (Internet of Things)",
    shortDescription:
      "Connect sensors to Wi-Fi with ESP8266/ESP32 and monitor room temperature or control appliances from a phone dashboard.",
    fullSummary:
      "Go beyond offline circuits! Students learn how smart homes work by connecting a Wi-Fi microcontroller to cloud dashboards, reading live temperature and humidity data, and triggering alerts safely.",
    category: "IoT",
    level: "Intermediate",
    classRange: "Class 8-12",
    ageRange: "13–17 yrs",
    duration: "6 Weeks (16 Lessons)",
    projectCount: 4,
    languageSupport: "English + Hindi Explanations",
    priceCourseOnly: 1499,
    priceCoursePlusKit: 3299,
    hasKit: true,
    kitName: "STEMBotica Wi-Fi IoT Builder Kit",
    kitContents: [
      "ESP8266 NodeMCU / ESP32 Wi-Fi Board + Micro-USB Cable",
      "DHT11 Temperature & Humidity Sensor",
      "Soil Moisture Sensor + Relay Module (5V Demo)",
      "Breadboard, LEDs, Buzzer & Jumper Wire Set",
    ],
    ratingPlaceholder: 4.9,
    reviewCountPlaceholder: 36,
    enrolledLabelPlaceholder: "Sample cohort [Add real count]",
    featured: true,
    thumbnailBg: "from-[#06405E] to-[#167F2E]",
    thumbnailLabel: "Wi-Fi Smart Home IoT",
    projectsBuilt: [
      "Wi-Fi LED Control Dashboard",
      "Live Room Temperature & Humidity Monitor",
      "Smart Plant Moisture Alert System",
      "Mini Smart Home Automation Prototype",
    ],
    learningOutcomes: [
      "Understand IP addresses, Wi-Fi client/server basics, and IoT cloud telemetry",
      "Configure ESP boards safely and stream sensor readings to a live dashboard",
      "Build real-world automation logic with threshold alerts",
    ],
    requirements: [
      "Home Wi-Fi network (2.4 GHz) and a laptop/desktop",
      "Basic familiarity with Arduino or any introductory coding helps (recap included)",
    ],
    whoIsThisFor: [
      "Class 8–12 students building science fair or CBSE/ATL innovation projects",
      "Teens interested in smart homes, agriculture tech, and connected devices",
    ],
    trainer: {
      name: "[Trainer Name Placeholder]",
      role: "IoT Curriculum Lead, STEMBotica",
      bio: "[Add real bio here] — Builds student-safe IoT curricula with KIET mentorship support.",
    },
    modules: [
      {
        id: "m1",
        title: "Module 1: From Circuits to Wi-Fi",
        duration: "1 hr",
        lessons: [
          { title: "What makes a device 'Smart'? IoT architecture explained", duration: "15 min", isPreview: true, type: "video" },
          { title: "Setting up the ESP board driver safely", duration: "20 min", type: "video" },
          { title: "Project 1: Local Wi-Fi Web Button", duration: "25 min", type: "project" },
        ],
      },
      {
        id: "m2",
        title: "Module 2: Cloud Sensors & Alerts",
        duration: "1 hr 45 mins",
        lessons: [
          { title: "Reading DHT11 Temperature & Humidity", duration: "25 min", type: "video" },
          { title: "Project 2: Live Weather Logger Dashboard", duration: "40 min", type: "project" },
          { title: "Project 3: Smart Plant Watering Alert", duration: "40 min", type: "project" },
        ],
      },
    ],
    faqs: [
      {
        question: "Does this involve high-voltage 220V house wiring?",
        answer: "Never. All projects operate strictly at safe 3.3V–5V USB power using indicator LEDs and low-voltage modules.",
      },
    ],
  },
  {
    id: "course-intro-robotics",
    slug: "intro-to-robotics",
    title: "Intro to Robotics",
    titleHi: "रोबोटिक्स का परिचय: अपनी पहली रोबोट कार बनाएं",
    shortDescription:
      "Assemble a 2WD robot chassis, wire motor drivers and ultrasonic sensors, and program an obstacle-avoiding rover.",
    fullSummary:
      "Every student dreams of building a moving robot! In this hands-on course, learners understand DC gear motors, L298N motor drivers, ultrasonic distance sensing, and autonomous navigation logic to build their own Obstacle-Avoiding Robot.",
    category: "Robotics",
    level: "Intermediate",
    classRange: "Class 6-9",
    ageRange: "11–15 yrs",
    duration: "6 Weeks (15 Lessons)",
    projectCount: 3,
    languageSupport: "English + Hindi Explanations",
    priceCourseOnly: 1499,
    priceCoursePlusKit: 3799,
    hasKit: true,
    kitName: "STEMBotica 2WD Rover Kit",
    kitContents: [
      "2WD Acrylic Robot Chassis + Caster Wheel",
      "BO Gear Motors x2 + Rubber Wheels x2",
      "Arduino Uno Compatible Board + L298N Motor Driver",
      "HC-SR04 Ultrasonic Distance Sensor + Servo Bracket",
      "AA Battery Holder & Jumper Cables (Batteries not shipped due to courier norms)",
    ],
    ratingPlaceholder: 4.9,
    reviewCountPlaceholder: 54,
    enrolledLabelPlaceholder: "Sample cohort [Add real count]",
    featured: true,
    thumbnailBg: "from-[#08547A] to-[#0F172A]",
    thumbnailLabel: "2WD Obstacle Rover",
    projectsBuilt: [
      "Motor Direction & Speed Test Bench",
      "Ultrasonic Distance Radar Alarm",
      "Autonomous Obstacle-Avoiding Robot Car",
    ],
    learningOutcomes: [
      "Assemble mechanical chassis parts, motors, and wheels cleanly",
      "Control motor direction and PWM speed using an L298N H-bridge driver",
      "Measure distance using ultrasonic sound waves and code turn decisions",
    ],
    requirements: [
      "Laptop/PC with USB port + screwdriver (included in kit)",
      "4x AA alkaline or rechargeable batteries (sourced locally)",
    ],
    whoIsThisFor: [
      "Students in Class 6–9 excited about mechanical assembly + coding",
      "School robotics club members preparing for robo-race or exhibition events",
    ],
    trainer: {
      name: "[Trainer Name Placeholder]",
      role: "Senior Robotics Trainer, STEMBotica",
      bio: "[Add real bio here] — Coaches school robotics teams across Ghaziabad, Noida, and Uttarakhand.",
    },
    modules: [
      {
        id: "m1",
        title: "Module 1: Chassis & Motor Control",
        duration: "1 hr 20 mins",
        lessons: [
          { title: "Anatomy of a wheeled robot", duration: "15 min", isPreview: true, type: "video" },
          { title: "Assembling the 2WD chassis step-by-step", duration: "25 min", type: "project" },
          { title: "Wiring the L298N motor driver safely", duration: "40 min", type: "project" },
        ],
      },
      {
        id: "m2",
        title: "Module 2: Ultrasonic Eyes & Autonomy",
        duration: "1 hr 40 mins",
        lessons: [
          { title: "How HC-SR04 measures distance with echo timing", duration: "20 min", type: "simulation" },
          { title: "Project: Obstacle-Avoiding Rover Logic", duration: "50 min", type: "project" },
          { title: "Testing & tuning turn angles on floor tracks", duration: "30 min", type: "video" },
        ],
      },
    ],
    faqs: [
      {
        question: "Why aren't AA batteries included in the shipped box?",
        answer: "Courier safety rules restrict loose batteries in parcels. Standard local AA cells work great and we show exact specs inside Lesson 1.",
      },
    ],
  },
  {
    id: "course-coding-python",
    slug: "coding-for-kids-with-python",
    title: "Coding for Kids with Python",
    titleHi: "बच्चों के लिए Python कोडिंग",
    shortDescription:
      "Learn Python programming from scratch by building interactive quizzes, math helpers, and mini terminal/turtle games.",
    fullSummary:
      "No hardware needed! Students build strong computational thinking with Python — variables, loops, conditionals, functions, and Turtle graphics — through playful mini-projects that prepare them for school computer science and future AI courses.",
    category: "Coding",
    level: "Beginner",
    classRange: "Class 4-12",
    ageRange: "10–16 yrs",
    duration: "5 Weeks (15 Lessons)",
    projectCount: 5,
    languageSupport: "English + Hindi Explanations",
    priceCourseOnly: 999,
    priceCoursePlusKit: null,
    hasKit: false,
    ratingPlaceholder: 4.8,
    reviewCountPlaceholder: 38,
    enrolledLabelPlaceholder: "Sample cohort [Add real count]",
    featured: true,
    thumbnailBg: "from-[#167F2E] to-[#38B6E8]",
    thumbnailLabel: "Python Mini-Projects",
    projectsBuilt: [
      "Interactive Quiz Game with Score Tracker",
      "Smart Unit & Marks Percentage Calculator",
      "Python Turtle Geometric Mandala Drawer",
      "Number Guessing & Logic Puzzle",
      "Password Strength Checker",
    ],
    learningOutcomes: [
      "Write Python programs confidently using variables, lists, loops, and functions",
      "Break big problems into clear step-by-step algorithms",
      "Read and fix common syntax and logic errors independently",
    ],
    requirements: [
      "Any laptop, desktop, or tablet with keyboard (browser Python editor supported)",
      "No physical kit required for this course",
    ],
    whoIsThisFor: [
      "Students in Class 4–10 starting text-based coding",
      "Learners looking to strengthen CBSE/ICSE Python fundamentals",
    ],
    trainer: {
      name: "[Trainer Name Placeholder]",
      role: "Computer Science Mentor, STEMBotica",
      bio: "[Add real bio here] — Teaches foundational Python & algorithmic thinking to school learners.",
    },
    modules: [
      {
        id: "m1",
        title: "Module 1: Python Foundations",
        duration: "1 hr 15 mins",
        lessons: [
          { title: "Your first Python print & input story", duration: "15 min", isPreview: true, type: "video" },
          { title: "Variables, numbers, and strings", duration: "25 min", type: "video" },
          { title: "Project 1: Interactive Quiz Game", duration: "35 min", type: "project" },
        ],
      },
      {
        id: "m2",
        title: "Module 2: Loops, Functions & Turtle Art",
        duration: "1 hr 45 mins",
        lessons: [
          { title: "Repeating cleanly with for and while loops", duration: "25 min", type: "video" },
          { title: "Project 2: Python Turtle Pattern Studio", duration: "45 min", type: "project" },
          { title: "Project 3: Password Strength Checker", duration: "35 min", type: "project" },
        ],
      },
    ],
    faqs: [
      {
        question: "Does this course need a hardware kit?",
        answer: "No, this is a 100% software coding course that runs smoothly even on modest laptops or browser sandboxes.",
      },
    ],
  },
  {
    id: "course-ai-basics",
    slug: "ai-basics-for-students",
    title: "AI Basics for Students",
    titleHi: "छात्रों के लिए AI (आर्टिफिशियल इंटेलिजेंस) की शुरुआत",
    shortDescription:
      "Understand how Machine Learning, image classifiers, and responsible AI work by training your own beginner models.",
    fullSummary:
      "Demystifies Artificial Intelligence for school students. Rather than passively using AI apps, students train visual & sound classifiers, test bias and edge cases, and build a mini smart-sorting project.",
    category: "AI",
    level: "Advanced",
    classRange: "Class 8-12",
    ageRange: "13–17 yrs",
    duration: "5 Weeks (14 Lessons)",
    projectCount: 3,
    languageSupport: "English + Hindi Explanations",
    priceCourseOnly: 1299,
    priceCoursePlusKit: null,
    hasKit: false,
    ratingPlaceholder: 4.8,
    reviewCountPlaceholder: 24,
    enrolledLabelPlaceholder: "Sample cohort [Add real count]",
    featured: true,
    thumbnailBg: "from-[#08547A] to-[#6366F1]",
    thumbnailLabel: "Machine Learning Lab",
    projectsBuilt: [
      "Teachable Webcam Rock-Paper-Scissors Classifier",
      "Waste vs Recyclable Image Sorter",
      "Rule-Based + AI Study Assistant Mini-App",
    ],
    learningOutcomes: [
      "Explain datasets, training, testing, and prediction accuracy in plain words",
      "Spot dataset bias and why quality examples matter",
      "Connect a trained ML model to interactive web/Scratch/Python triggers",
    ],
    requirements: [
      "Laptop with webcam (optional for image experiments) and modern browser",
      "Helpful if student knows basic Scratch or Python logic",
    ],
    whoIsThisFor: [
      "Class 8–12 students curious about how ChatGPT, vision AI, and self-driving cars learn",
      "CBSE AI subject learners looking for practical hands-on projects",
    ],
    trainer: {
      name: "[Trainer Name Placeholder]",
      role: "AI & Data Educator, STEMBotica",
      bio: "[Add real bio here] — Designs age-appropriate ML and ethical AI workshops for teens.",
    },
    modules: [
      {
        id: "m1",
        title: "Module 1: How Machines Learn from Data",
        duration: "1 hr",
        lessons: [
          { title: "AI vs Traditional Coding: spot the difference", duration: "15 min", isPreview: true, type: "video" },
          { title: "Collecting clean training examples", duration: "20 min", type: "video" },
          { title: "Project 1: Train a Rock-Paper-Scissors Classifier", duration: "25 min", type: "project" },
        ],
      },
      {
        id: "m2",
        title: "Module 2: Responsible AI & Smart Sorter",
        duration: "1 hr 30 mins",
        lessons: [
          { title: "Testing bias, lighting, and edge cases", duration: "25 min", type: "video" },
          { title: "Project 2: Eco Waste Image Sorter", duration: "40 min", type: "project" },
          { title: "Responsible AI & Privacy for Students", duration: "25 min", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do students need an expensive GPU computer?",
        answer: "No. All beginner models run directly in a regular Chrome/Edge browser on standard school or home laptops.",
      },
    ],
  },
];

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return coursesData.find((c) => c.slug === slug);
}
