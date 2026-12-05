/**
 * PLACEHOLDER DATA — Sample testimonials from parents, students, and teachers.
 * Replace with real, verified quotes and names before launch.
 */
export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  courseTag: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t-1",
    name: "[Parent Name Placeholder]",
    role: "Parent of Class 7 Student",
    city: "Ghaziabad, UP",
    quote:
      "[PLACEHOLDER QUOTE] My son started building circuits on Tinkercad the same evening and was thrilled when his Arduino kit arrived. The step-by-step Hindi + English instructions made it easy without needing constant help.",
    courseTag: "Arduino Basics (LDR)",
  },
  {
    id: "t-2",
    name: "[Student Name Placeholder]",
    role: "Class 9 Student",
    city: "Meerut, UP",
    quote:
      "[PLACEHOLDER QUOTE] I built an obstacle-avoiding robot car for our school science exhibition using the Intro to Robotics kit. Explaining the ultrasonic sensor to judges felt super easy because we built it from scratch.",
    courseTag: "Intro to Robotics",
  },
  {
    id: "t-3",
    name: "[Teacher Name Placeholder]",
    role: "Science & ATL Coordinator",
    city: "Dehradun, Uttarakhand",
    quote:
      "[PLACEHOLDER QUOTE] Having structured video lessons paired with uniform kits saved our teachers hours of lab prep. Students used the school batch code to keep practicing from home.",
    courseTag: "School Batch Program",
  },
];
