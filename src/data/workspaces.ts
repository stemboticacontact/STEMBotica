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
    access: "Access through your parent or school",
    sections: [
      { title: "My courses", description: "Continue your enrolled courses.", rows: [["Introduction to Robotics", "Build an obstacle-avoiding robot", "In progress"], ["Smart Street Light with Arduino", "Build a smart street light", "Not started"]] },
      { title: "Lessons", description: "Work through your robotics lessons at your own pace.", rows: [["Meet your robot kit", "10 min · Introduction", "Completed"], ["Test the ultrasonic sensor", "20 min · Hands-on lesson", "Ready"], ["Build your rover", "35 min · Project lesson", "Ready"]], action: ["Mark complete", "Completed"] },
      { title: "Projects", description: "Track the builds you’re working on.", rows: [["Obstacle-avoiding rover", "Sketch your wiring before assembling the rover", "Draft"], ["Traffic light circuit", "Trainer feedback is available", "Reviewed"]], action: ["Submit for review", "Submitted"] },
      { title: "Achievements", description: "See milestones you’ve earned in your courses.", rows: [["Circuit Starter", "Completed your first circuit", "Earned"], ["Robotics Builder", "Complete and submit the rover", "In progress"]] },
    ],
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
    description: "Manage your school’s learners, teachers, and STEM programmes.",
    access: "Invited school account",
    sections: [
      { title: "Students", description: "Check enrollment across your school programmes.", rows: [["Robotics", "24 enrolled · Batch R01", "Active"], ["Arduino", "18 enrolled · Batch A02", "Active"]] },
      { title: "Teachers", description: "Review teacher access for your school.", rows: [["Ananya Sharma", "Robotics programme coordinator", "Active"], ["Rohan Singh", "Arduino programme coordinator", "Invited"]], action: ["Revoke access", "Revoked"] },
      { title: "Programmes", description: "See programmes and upcoming school sessions.", rows: [["Robotics club", "Weekly", "Running"], ["Arduino workshop", "Next term", "Planned"]] },
      { title: "Reports", description: "View participation and progress across your school.", rows: [["Robotics club", "18 of 24 learners completed the sensor lesson", "Available"], ["Arduino workshop", "Report becomes available after the first session", "Pending"]] },
    ],
  },
  "platform-admin": {
    title: "Platform Admin",
    description: "Coordinate enrollments, batches, trainer assignments, and announcements.",
    access: "Invited operations account",
    sections: [
      { title: "Enrollments", description: "Review enrollment requests and activate eligible learners.", rows: [["Aarav · Introduction to Robotics", "Batch R01 · Individual enrollment", "Active"], ["Diya · Introduction to Robotics", "Batch R01 · Enrollment reviewed", "Ready"]], action: ["Activate enrollment", "Active"] },
      { title: "Batches", description: "Track class capacity and upcoming sessions.", rows: [["Robotics · Batch R01", "12 of 16 seats filled · Saturday", "Open"], ["Arduino · Batch A02", "16 of 16 seats filled · Saturday", "Full"]] },
      { title: "Trainer assignments", description: "Review trainer coverage for each batch.", rows: [["Megha · Robotics R01", "Saturday · 10:00 AM", "Confirmed"], ["Kabir · Arduino A02", "Saturday · 2:00 PM", "Proposed"]], action: ["Confirm assignment", "Confirmed"] },
      { title: "Announcements", description: "Manage messages for enrolled learners.", rows: [["Robotics kit checklist", "Audience · Batch R01", "Draft"], ["Workshop timetable", "Audience · Batch A02", "Published"]], action: ["Publish announcement", "Published"] },
    ],
  },
  "super-admin": {
    title: "Super Admin",
    description: "Review platform activity, staff access, permissions, and approvals.",
    access: "Invited owner account with additional verification",
    sections: [
      { title: "Staff", description: "Manage access for STEMBotica staff accounts.", rows: [["Megha · Trainer", "Robotics batches", "Active"], ["Kabir · Trainer", "Arduino batches", "Invited"]], action: ["Deactivate staff", "Inactive"] },
      { title: "Permissions", description: "Review examples of permissions granted to each team.", rows: [["Platform Admin", "Manage enrollments and batches", "Granted"], ["Trainer", "Review projects in assigned batches", "Granted"], ["School Admin", "View records for their own school", "Granted"]] },
      { title: "Approvals", description: "Review requests that need owner approval.", rows: [["Publish Smart Street Light with Arduino", "Curriculum review complete", "Pending"], ["Enable School Admin account", "School partnership confirmed", "Pending"]], action: ["Approve request", "Approved"] },
      { title: "Audit activity", description: "Review a sample history of platform changes.", rows: [["Trainer assigned", "Platform Admin · Robotics R01", "Recorded"], ["School account invited", "Super Admin · Sample school", "Recorded"], ["Enrollment activated", "Platform Admin · Batch A02", "Recorded"]] },
    ],
  },
} satisfies Record<string, Workspace>;

export type WorkspaceId = keyof typeof workspaces;
export const workspaceIds = Object.keys(workspaces) as WorkspaceId[];

export function workspaceHref(id: WorkspaceId) {
  return `/dashboard/${id}`;
}
