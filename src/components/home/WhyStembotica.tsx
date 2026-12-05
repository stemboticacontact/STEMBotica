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
    title: "Expert STEM Mentors (KIET Ecosystem)",
    description:
      "Courses designed by trainers connected with KIET Group of Institutions, Muradnagar, Ghaziabad.",
    icon: GraduationCap,
  },
  {
    title: "Kid-Safe 5V Components",
    description:
      "Zero soldering and low-voltage USB/AA power make every hardware kit safe for home study tables.",
    icon: ShieldCheck,
  },
  {
    title: "Verified Completion Certificates",
    description:
      "Students receive a STEMBotica certificate upon finishing project checkpoints for school portfolios.",
    icon: Award,
  },
];

export function WhyStembotica() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F2541B]">
            Why Parents &amp; Students Choose Us
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Built for Indian School Students &amp; Home Internet Speeds
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#38B6E8]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF5FA] text-[#08547A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-slate-900 sm:text-lg">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
