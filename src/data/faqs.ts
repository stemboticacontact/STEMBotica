/**
 * PLACEHOLDER DATA — Frequently Asked Questions for Home & Courses.
 * Edit questions/answers here without touching components.
 */
export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const homeFaqsData: FaqEntry[] = [
  {
    id: "faq-1",
    question: "How does 'Course + Kit' work? Can my child start before the kit arrives?",
    answer:
      "Course + Kit combines online learning with the parts for your project. You can watch the free introductions and try preview assessments now. Enrollment and shipping open with live checkout.",
  },
  {
    id: "faq-2",
    question: "Are the robotics and electronics kits safe for Class 4–12 students at home?",
    answer:
      "Yes. All STEMBotica starter and IoT kits run on low-voltage 5V USB or AA battery power with zero soldering required. Every lesson includes clear safety tips and parent-friendly setup steps.",
  },
  {
    id: "faq-3",
    question: "Are lessons available in Hindi as well as English?",
    answer:
      "Yes. Our courses are designed with simple English screens and bilingual (English + Hindi) explanations so students from CBSE, ICSE, and state-board schools can learn comfortably.",
  },
  {
    id: "faq-4",
    question: "Will my child receive a certificate after completing a course?",
    answer:
      "Complete all module checks and score at least 70% on the final assessment to see a preview certificate. You can retry the final.",
  },
  {
    id: "faq-5",
    question: "How do partner school batch codes work?",
    answer:
      "If your child's school partners with STEMBotica for workshops or ATL labs, the school shares a batch code. The checkout currently accepts sample codes for preview. Contact us for school package details.",
  },
  {
    id: "faq-6",
    question: "What internet speed or computer is needed?",
    answer:
      "Lessons are optimized for standard home broadband or 4G mobile hotspots. A basic Windows, Mac, or Chromebook laptop is recommended for uploading Arduino/Python code.",
  },
];
