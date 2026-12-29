import { identities } from "@/data/courseIdentity";
import type { Course } from "./learning";

export type CourseResource = { filename: string; label: string; mime: string; text: string };
export type PracticalMethod = {
  id: "virtual" | "hardware";
  requirements: string;
  steps: string[];
  test: string;
  troubleshooting: string;
  platform?: { name: string; url: string };
  kit?: string;
};
export type Lesson = {
  id: string;
  title: string;
  kind: "video" | "practical" | "project" | "assessment";
  requires?: string[];
  methods?: PracticalMethod[];
};
export type Module = { title: string; lessons: Lesson[] };

const topics = [
  "Getting organised",
  "Reading a sensor",
  "Making a prediction",
  "Tracing a signal",
  "Setting up a test",
  "Recording results",
  "Comparing measurements",
  "Checking the output",
  "Changing one variable",
  "Reading the results",
  "Repeating a test",
  "Explaining a result",
];
const kits: Partial<Record<Course["id"], string>> = {
  "course-intro-robotics": "2wd-obstacle-rover-kit",
  "course-arduino-ldr": "arduino-starter-kit",
  "course-rgb-pwm": "creative-rgb-mood-lamp-kit",
  "course-iot-beginners": "wifi-iot-builder-kit",
};
export function previewModules(course: Course): Module[] {
  const digital = course.id === "course-coding-python";
  const virtual: PracticalMethod = {
    id: "virtual",
    requirements: digital
      ? "Python 3 or a browser-based Python editor."
      : "A browser and an Arduino-capable simulator.",
    steps: ["Choose three sample input values.", "Run the model with each value and record the output."],
    test: "Change only the input and predict the output before running the next test.",
    troubleshooting: "Check that each input is a number and that the simulation is running.",
    platform: digital
      ? { name: "Open the Python shell", url: "https://www.python.org/shell/" }
      : { name: "Open Wokwi", url: "https://wokwi.com/" },
  };
  const hardware: PracticalMethod = {
    id: "hardware",
    requirements:
      "A compatible controller, its USB cable and the recommended components. Your own compatible parts are welcome.",
    steps: [
      "Disconnect power before setting up the test circuit.",
      "Use the controller’s marked input and ground connections. Check the pin labels before reconnecting USB.",
      "Read the input in the serial monitor and record three measurements.",
    ],
    test: "Change the input and check that the readings change consistently.",
    troubleshooting:
      "Disconnect power before checking wiring. Check the selected board, USB cable and serial port.",
    kit: kits[course.id],
  };
  const videoIndex = Math.min(course.completed, course.lessons - 4);
  const lessons: Lesson[] = Array.from({ length: course.lessons }, (_, i) => {
    const id = "lesson-" + (i + 1);
    if (i === course.lessons - 3)
      return {
        id,
        title: "Test an input",
        kind: "practical",
        methods: digital
          ? [virtual]
          : course.id === "course-iot-beginners"
            ? [hardware]
            : [virtual, hardware],
      };
    if (i === course.lessons - 2) return { id, title: "Build a repeatable test", kind: "project" };
    if (i === course.lessons - 1)
      return { id, title: "Check your understanding", kind: "assessment", requires: ["lesson-" + i] };
    return {
      id,
      title:
        i === videoIndex
          ? course.lesson
          : digital && i === 0
            ? "Your first Python program"
            : topics[i % topics.length],
      kind: "video",
    };
  });
  const split = Math.max(1, Math.min(course.lessons - 4, Math.floor(course.lessons / 2)));
  const hasMiddleModule = course.module.startsWith("Module 3");
  const foundationsEnd = hasMiddleModule ? Math.floor(split / 2) : split;
  return [
    { title: "Module 1 · Foundations", lessons: lessons.slice(0, foundationsEnd) },
    ...(hasMiddleModule
      ? [{ title: "Module 2 · Preparing a test", lessons: lessons.slice(foundationsEnd, split) }]
      : []),
    { title: course.module.replace(/^Module 1/, "Module 2"), lessons: lessons.slice(split) },
  ];
}

export function previewVideo(courseId: Course["id"]) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/videos/" + identities[courseId].slug + ".mp4";
}

const code = "readings = [12, 24, 36]\nfor sample in readings:\n    print(f'Input: {sample}')\n";
export const sampleCode: CourseResource = {
  filename: "sample-readings.py",
  label: "Sample code",
  mime: "text/plain",
  text: code,
};
export const resources: CourseResource[] = [
  {
    filename: "observation-worksheet.txt",
    label: "Observation worksheet",
    mime: "text/plain",
    text: "Input | Predicted output | Observed output\n----- | ---------------- | ---------------\n",
  },
  {
    filename: "signal-path.svg",
    label: "Circuit signal diagram",
    mime: "image/svg+xml",
    text: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 100"><rect width="600" height="100" fill="#f7f5ef"/><text x="25" y="56" font-size="22">Sensor output → Controller input → Serial monitor</text></svg>',
  },
  {
    filename: "project-observations.csv",
    label: "Project file",
    mime: "text/csv",
    text: "test,input,expected,actual\n1,12,,\n2,24,,\n3,36,,\n",
  },
  {
    filename: "testing-reference.txt",
    label: "Testing reference",
    mime: "text/plain",
    text: "Change one input at a time. Record observations and repeat each test before drawing a conclusion.\n",
  },
];
