export type WorkspaceSection = {
  title: string;
  description: string;
  rows: readonly (readonly [name: string, detail: string, status: string])[];
  action?: readonly [label: string, nextStatus: string];
};

type Workspace = {
  title: string;
  description: string;
  access: string;
  sections: readonly WorkspaceSection[];
};

export const workspaces = {
  student: {
    title: "Student",
    description: "Pick up your lessons, build projects, and see what you’ve achieved.",
    access: "Personal or school account",
    sections: [] as WorkspaceSection[],
  },
  parent: {
    title: "Parent",
    description: "Follow your child’s learning and manage courses, kit orders, and preferences.",
    access: "Parent email and password",
    sections: [
      { title: "Learners", description: "Review the learner profiles linked to your account.", rows: [["Aarav", "Introduction to Robotics", "Active"], ["Meera", "Smart Street Light with Arduino", "Active"]] },
      { title: "Progress", description: "See lessons and project milestones for your linked learners.", rows: [["Aarav · Introduction to Robotics", "2 of 5 lessons complete · Rover in progress", "In progress"], ["Meera · Smart Street Light with Arduino", "First circuit reviewed by trainer", "On track"]] },
      { title: "Orders", description: "Review course purchases and kit delivery updates.", rows: [["Robotics course + kit", "Sample order SB-1042 · Aarav", "Delivered"], ["Arduino course only", "Sample order SB-1051 · Meera", "Enrolled"]] },
      { title: "Preferences", description: "Choose how you receive progress updates.", rows: [["Aarav’s weekly progress summary", "Send lesson and project updates by email", "Off"], ["Meera’s weekly progress summary", "Send lesson and project updates by email", "Off"]], action: ["Enable updates", "On"] },
    ],
  },
  trainer: {
    title: "Trainer",
    description: "Run classes, record attendance, and review learner projects.",
    access: "Invited trainer account",
    sections: [
      { title: "Classes", description: "See the sessions assigned to you.", rows: [["Robotics · Batch R01", "Saturday · 10:00 AM · Sensor testing", "Scheduled"], ["Arduino · Batch A02", "Saturday · 2:00 PM · Circuit basics", "Scheduled"]] },
      { title: "Attendance", description: "Record attendance for the current robotics session.", rows: [["Aarav", "Batch R01 · Sensor testing", "Unmarked"], ["Diya", "Batch R01 · Sensor testing", "Unmarked"]], action: ["Mark present", "Present"] },
      { title: "Project reviews", description: "Review projects from your assigned learners.", rows: [["Obstacle-avoiding rover", "Aarav · Wiring and sensor placement", "Awaiting review"], ["Traffic light circuit", "Diya · LED sequence", "Awaiting review"]], action: ["Mark reviewed", "Reviewed"] },
      { title: "Feedback", description: "Track follow-up notes for your learners.", rows: [["Aarav · Sensor range", "Check readings at three distances before mounting the sensor.", "Draft"], ["Diya · Circuit wiring", "Label the ground connections in your diagram.", "Draft"]], action: ["Share feedback", "Shared"] },
    ],
  },
  "school-admin": {
    title: "School Admin",
    description: "Monitor your school’s student enrolments, progress and access.",
    access: "One centrally managed administrator account per school",
    sections: [],
  },
  "platform-admin": {
    title: "Platform Admin",
    description: "Manage student records and operational enrolments.",
    access: "Invited operations account",
    sections: [],
  },
  "super-admin": {
    title: "Super Admin",
    description: "Oversee platform operations and institutional access.",
    access: "Invited owner account with additional verification",
    sections: [],
  },
} satisfies Record<string, Workspace>;

export type WorkspaceId = keyof typeof workspaces;
export const workspaceIds = Object.keys(workspaces) as WorkspaceId[];

export function workspaceHref(id: WorkspaceId) {
  return `/dashboard/${id}`;
}
