import {
  Bot,
  Presentation,
  Cpu,
  Wrench,
  BookOpenCheck,
  Boxes,
  PanelsTopLeft,
  MonitorPlay,
} from "lucide-react";

export const services = [
  [
    "STEM & Robotics Programmes",
    "Connect science and maths to projects students design, build and test.",
    Bot,
  ],
  [
    "Dedicated STEM Educators",
    "Plan regular practical sessions led by a STEM educator at your school.",
    Presentation,
  ],
  ["STEM Lab Development", "Choose tools, plan workstations and organise a lab around your curriculum.", Cpu],
  [
    "Workshops & Bootcamps",
    "Explore a topic through a focused build, from first circuit to working model.",
    Wrench,
  ],
  [
    "Curriculum & Teacher Training",
    "Map projects to lessons and help teachers practise before leading a class.",
    BookOpenCheck,
  ],
  ["STEM Kits & Components", "Match project kits and reusable components to your existing equipment.", Boxes],
  [
    "School ERP Solutions",
    "Simplify school administration with integrated solutions for attendance, timetables and academic records.",
    PanelsTopLeft,
  ],
  [
    "Learning Management System (LMS)",
    "Manage digital lessons, assignments and student progress through a centralised learning platform.",
    MonitorPlay,
  ],
] as const;
export const steps = [
  ["Understand", "Share your goals, timetable and available equipment."],
  ["Demonstrate", "See a sample activity and how students take part."],
  ["Customise", "Choose topics, session formats and kit requirements together."],
  ["Implement", "Schedule sessions and coordinate delivery with your teachers."],
];
export const questions = [
  [
    "Do we need a STEM lab to start?",
    "No. We can plan classroom activities around the space and devices you already have.",
  ],
  [
    "Can we request a dedicated STEM educator?",
    "Yes. Share your preferred timetable and session frequency so we can confirm educator availability.",
  ],
  [
    "Can the programme follow our curriculum?",
    "Yes. We can adapt topics, projects and pacing to your learning goals and school calendar.",
  ],
  [
    "Can we use equipment we already own?",
    "Yes. Share your equipment list so we can check compatibility and identify any gaps.",
  ],
  [
    "Does every student need a separate kit?",
    "It depends on the project. We can plan shared builds or individual kits around your class size.",
  ],
  [
    "Can students do practical activities virtually?",
    "Where a simulator supports the project, students can test code and circuits on screen before using hardware.",
  ],
  [
    "Do you offer teacher training?",
    "Yes. Teachers can practise setting up activities, guiding builds and troubleshooting common problems.",
  ],
  [
    "Can we discuss ERP or LMS support separately?",
    "Yes. Select either service below and describe your current system and the workflows you want to improve.",
  ],
  [
    "How do we arrange a demo workshop?",
    "Select Demo Workshop below and share your preferred dates and topics. We’ll confirm availability and arrangements individually.",
  ],
  [
    "How is programme pricing decided?",
    "We prepare a school-specific proposal based on group size, session frequency, equipment and support needs.",
  ],
];

export type Photo = { file: string; alt: string };
// Use only publication-approved workshop photos without added blur or seated trainers in public/images/schools.
export const classroom: Photo = {
  file: "led-practical.webp",
  alt: "A student and educator examining a working LED circuit beside a laptop",
};
export const workshop: Photo = {
  file: "demonstration.webp",
  alt: "An educator shows a small circuit board to students during a workshop",
};
export const gallery: Photo[] = [
  {
    file: "testing-led.webp",
    alt: "Testing a blue LED on a breadboard alongside Arduino boards and jumper wires",
  },
  { file: "arduino-session.webp", alt: "A trainer explaining the Arduino board using a projected diagram" },
  { file: "circuit.webp", alt: "A student testing a push button on a breadboard connected to an Arduino" },
  { file: "powered-project.webp", alt: "A completed electronics project with its green indicator lit" },
  { file: "discovery.webp", alt: "Students raising their hands during a demonstration" },
  { file: "classroom.webp", alt: "Students taking notes during a group discussion" },
];
export const imagePath = (file: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/schools/" + file;
