import { homeSection } from "./sectionStyles";
import { Award, Cpu, GraduationCap, Languages, MonitorPlay, ShieldCheck } from "lucide-react";

const reasons = [
  {
    title: "Real Hands-On Projects",
    description:
      "Every module ends with something tangible — a smart street light, mood lamp, Wi-Fi weather monitor, or moving rover.",
    icon: Cpu,
  },
  {
    title: "Tinkercad Simulations Included",
    description:
      "Students don't have to wait for courier delivery — they can wire and test circuits virtually from day one.",
    icon: MonitorPlay,
  },
  {
    title: "Bilingual (English / Hindi) Support",
    description:
      "Clear English screens paired with friendly Hindi + English explanations so concepts click faster.",
    icon: Languages,
  },
  {
    title: "Guided STEM Learning",
    description:
      "Step-by-step project guidance helps learners build confidence independently.",
    icon: GraduationCap,
  },
  {
    title: "Kid-Safe 5V Components",
    description:
      "Zero soldering and low-voltage USB/AA power make every hardware kit safe for home study tables.",
    icon: ShieldCheck,
  },
  {
    title: "Completion Certificates",
    description:
      "Try the assessment preview. Complete the module checks and score at least 70% on the final to unlock a preview certificate.",
    icon: Award,
  },
];

export function WhyStembotica() {
  return (
    <section className={homeSection.spacing}>
      <div className={homeSection.container}>
        <div className="max-w-2xl">
          <p className={`${homeSection.eyebrow} text-[#C44D08]`}>
            Why Parents &amp; Students Choose Us
          </p>
          <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>
            Built for Indian School Students &amp; Home Internet Speeds
          </h2>
        </div>

        <div className={`${homeSection.grid} sm:grid-cols-2 lg:grid-cols-3`}>
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`${homeSection.card} ${homeSection.cardPadding} transition-colors hover:border-[#A8C6B0]`}
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#183D35]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className={`mt-3 ${homeSection.cardHeading} text-slate-900`}>
                  {reason.title}
                </h3>
                <p className={homeSection.cardBody}>
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
