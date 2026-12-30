// Only public catalogue slugs and fixed topics belong in links. Never pass learner or order data.
export const supportTopics = {
  course: "Course Enquiries",
  student: "Student Support",
  kit: "STEM Kits",
  order: "Orders & Payments",
  general: "General Enquiries",
} as const;
export const studentSupportIssues = {
  course: "Course access",
  lesson: "Lesson playback",
  practical: "Practical activity",
  technical: "Technical issue",
  assessment: "Assessment",
  certificate: "Certificate",
  account: "Account or renewal",
  kit: "Kit or components",
} as const;
type Topic = keyof typeof supportTopics;
export function supportLink(topic: Topic, slug?: string, issue?: keyof typeof studentSupportIssues) {
  const query = new URLSearchParams({ topic });
  if (slug && (topic === "course" || topic === "student" || topic === "kit")) query.set("product", slug);
  if (topic === "student" && issue) query.set("issue", issue);
  return "/contact/?" + query + "#enquiry";
}
export const refundLink = "/contact/?topic=order&issue=refund#enquiry";
export const schoolLink = "/for-schools/#school-enquiry";
