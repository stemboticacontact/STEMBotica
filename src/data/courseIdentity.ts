import type { CourseItem } from "./courses";

type Identity = Pick<CourseItem, "id" | "slug" | "title" | "category" | "level" | "thumbnailLabel">;

// Shared public identities are independent of the prototype curriculum and pricing.
export const identities = {
  "course-arduino-ldr": {
    id: "course-arduino-ldr",
    slug: "arduino-basics-smart-street-light",
    title: "Smart Street Light with Arduino",
    category: "Arduino",
    level: "Beginner",
    thumbnailLabel: "Arduino + LDR Circuit",
  },
  "course-rgb-pwm": {
    id: "course-rgb-pwm",
    slug: "rgb-led-and-pwm-mood-lamp",
    title: "Build an RGB Mood Lamp",
    category: "STEM Basics",
    level: "Beginner",
    thumbnailLabel: "PWM & Colour Mixing",
  },
  "course-iot-beginners": {
    id: "course-iot-beginners",
    slug: "iot-for-beginners",
    title: "Introduction to IoT",
    category: "IoT",
    level: "Intermediate",
    thumbnailLabel: "Wi-Fi Smart Home IoT",
  },
  "course-intro-robotics": {
    id: "course-intro-robotics",
    slug: "intro-to-robotics",
    title: "Introduction to Robotics",
    category: "Robotics",
    level: "Intermediate",
    thumbnailLabel: "2WD Obstacle Rover",
  },
  "course-coding-python": {
    id: "course-coding-python",
    slug: "coding-for-kids-with-python",
    title: "Python Programming for Beginners",
    category: "Coding",
    level: "Beginner",
    thumbnailLabel: "Python Mini-Projects",
  },
  "course-ai-basics": {
    id: "course-ai-basics",
    slug: "ai-basics-for-students",
    title: "AI Fundamentals",
    category: "AI",
    level: "Advanced",
    thumbnailLabel: "Machine Learning Lab",
  },
} satisfies Record<string, Identity>;
