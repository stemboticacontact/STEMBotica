"use client";
import Link from "next/link";
import { catalogue, guides } from "@/data/catalogue";
import { takeSchoolDraft } from "@/lib/school-support-draft";
import { studentSupportIssues, supportTopics } from "@/lib/support";
import { Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Copy,
  GraduationCap,
  Mail,
  MessagesSquare,
  MessageCircle,
  Package,
  Receipt,
  School,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { siteStyles as ui } from "@/lib/siteStyles";

const hints: Record<string, string> = {
  "Course Enquiries": "Tell us what you would like to learn…",
  "Student Support": "Describe where you're facing difficulty…",
  "STEM Kits": "Tell us about the component or project you need help with…",
  "Orders & Payments": "Describe the issue with your order or payment…",
  "General Enquiries": "How can we help you?",
};
function Context({ select, preset, issuePreset, remember, prepareMessage }: { prepareMessage: (value:string)=>void; issuePreset: (value: string) => void; remember: (course: string) => void; select: (topic: string) => void; preset: (value: string) => void }) {
  const params = useSearchParams();
  const key = params.get("topic") ?? "";
  const product = params.get("product");
  const requestedIssue = params.get("issue") ?? "";
  const refund = requestedIssue === "refund";
  const schoolDraft = params.get("draft") === "school";
  useEffect(()=>{
    if (schoolDraft && key==="student") {
      const text=takeSchoolDraft();
      if(text) prepareMessage(text);
    }
  },[schoolDraft,key,prepareMessage]);
  useEffect(() => {
    const topic = Object.hasOwn(supportTopics, key) ? supportTopics[key as keyof typeof supportTopics] : "";
    const value =
      key === "kit"
        ? guides.find((k) => k.slug === product)?.name
        : key === "course" || key === "student"
          ? catalogue.find((c) => c.slug === product)?.title
          : key === "order" && refund
            ? "Refund"
            : "";
    if (value && (key === "course" || key === "student")) remember(value);
    select(topic);
    preset(value ?? "");
    issuePreset(key === "student" && Object.hasOwn(studentSupportIssues, requestedIssue)
      ? studentSupportIssues[requestedIssue as keyof typeof studentSupportIssues] : "");
    if (topic && location.hash === "#enquiry") document.getElementById("enquiry")?.scrollIntoView();
  }, [key, product, refund, requestedIssue, issuePreset, select, preset, remember]);
  return null;
}

const topics = [
  ["Course Enquiries", "Choose a course or check requirements.", BookOpen],
  ["Student Support", "Get help with access, lessons or projects.", GraduationCap],
  ["STEM Kits", "Ask about parts, setup or compatibility.", Package],
  ["Orders & Payments", "Check an order, payment or refund.", Receipt],
  ["School Partnerships", "Plan a programme or workshop.", School],
  ["General Enquiries", "Ask a question or share an idea.", MessagesSquare],
] as const;
const school = "School Partnerships";
const input =
  "mt-1.5 min-h-11 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-normal text-slate-900 focus:border-brand-green focus:outline-2 focus:outline-brand-green";
type Field = [label: string, options?: string[]];
function fieldsFor(topic: string, courses: string[], kits: string[]): Field[] {
  switch (topic) {
    case "Course Enquiries":
      return [["Interested course", courses]];
    case "Student Support":
      return [
        ["Course", courses],
        ["Lesson"],
        ["Issue type", [...Object.values(studentSupportIssues), "Other"]],
      ];
    case "STEM Kits":
      return [
        ["Kit name", kits],
        [
          "Issue type",
          ["Choosing a kit", "Compatibility", "Setup", "Missing components", "Damaged components", "Other"],
        ],
      ];
    case "Orders & Payments":
      return [
        ["Order ID"],
        [
          "Issue type",
          ["Order status", "Payment problem", "Paid but no course access", "Cancellation", "Refund", "Other"],
        ],
      ];
    case "General Enquiries":
      return [["Subject"]];
    default:
      return [];
  }
}
export default function Enquiry({
  courses,
  kits,
  schoolLink,
  children,
}: {
  courses: string[];
  kits: string[];
  schoolLink: string;
  children: ReactNode;
}) {
  const [topic, select] = useState("");
  const [course, remember] = useState("");
  const [preset, setPreset] = useState("");
  const [issuePreset, setIssuePreset] = useState("");
  function setTopic(next: string) {
    if (next !== topic) { setPreset(""); setIssuePreset(""); }
    select(next);
  }
  const [preparedMessage, prepareMessage] = useState("");
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();
  const fields = fieldsFor(topic, courses, kits);
  const fieldPreset = (field: string) => field === "Issue type" ? issuePreset || preset : preset;
  const { email, whatsappUrl } = siteConfig.contact;
  const body = encodeURIComponent(draft);
  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const phone = value("Phone number"),
      digits = phone.replace(/[^0-9]/g, "");
    const emailField = form.elements.namedItem("Email address") as HTMLInputElement;
    const phoneField = form.elements.namedItem("Phone number") as HTMLInputElement;
    emailField.setCustomValidity(
      !phone && !value("Email address") ? "Enter an email address or phone number." : "",
    );
    phoneField.setCustomValidity(
      phone &&
        (!/^\+?[\d ()-]+$/.test(phone) || digits.length < 7 || digits.length > 15 || /^0+$/.test(digits))
        ? "Enter a valid phone number with 7 to 15 digits."
        : "",
    );
    const message = form.elements.namedItem("Message") as HTMLTextAreaElement;
    message.setCustomValidity(value("Message") ? "" : "Enter your message.");
    if (!form.reportValidity()) return;
    const detail = ["Name", "Email address", "Phone number", ...fields.map(([key]) => key)]
      .filter((key) => value(key))
      .map((key) => key + ": " + value(key));
    setDraft(["STEMBotica — " + topic, "", ...detail, "", "Message", value("Message")].join("\n"));
    setStatus("");
    dialog.current?.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Enquiry copied.");
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setStatus("Select Copy on your device to copy the highlighted enquiry.");
    }
  }
  return (
    <>
      <Suspense>
        <Context remember={remember} select={select} preset={setPreset} issuePreset={setIssuePreset} prepareMessage={prepareMessage} />
      </Suspense>
      <section className="my-7" aria-label="Help categories">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(([label, description, Icon]) => {
            const style =
              ui.card +
              " flex items-center gap-3 p-3.5 text-left hover:border-brand-green sm:p-4 aria-pressed:border-brand-green aria-pressed:bg-brand-primary-light";
            const content = (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-primary-light">
                  <Icon size={21} aria-hidden />
                </span>
                <span className="flex-1">
                  <strong className="block font-semibold">{label}</strong>
                  <span className="mt-0.5 block text-sm text-slate-600">{description}</span>
                </span>
                {label === school ? (
                  <ArrowUpRight size={18} aria-hidden />
                ) : (
                  <ArrowRight size={17} aria-hidden />
                )}
              </>
            );
            return label === school ? (
              <Link key={label} href={schoolLink} className={style}>
                {content}
              </Link>
            ) : (
              <button
                key={label}
                type="button"
                aria-pressed={topic === label}
                aria-controls="enquiry"
                className={style}
                onClick={() => {
                  setTopic(label);
                  heading.current?.focus({ preventScroll: true });
                  heading.current?.scrollIntoView();
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
      </section>
      <div className="grid items-start gap-6 lg:grid-cols-[1.85fr_1fr]">
        <form
          className={ui.card + " min-w-0 p-5 sm:p-7"}
          method="post"
          onSubmit={review}
          onInput={(event) => {
            const target = event.target as HTMLInputElement;
            target.setCustomValidity("");
            if (target.name === "Phone number")
              (event.currentTarget.elements.namedItem("Email address") as HTMLInputElement).setCustomValidity(
                "",
              );
          }}
        >
          <h2 ref={heading} id="enquiry" tabIndex={-1} className="scroll-mt-32 text-2xl font-bold">
            Send an Enquiry
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Provide an email address or phone number so we can reply.
          </p>
          <div className="mt-5 grid gap-4 text-sm font-semibold sm:grid-cols-2 [&_label]:min-w-0">
            <label>
              Name
              <input
                className={input}
                name="Name"
                autoComplete="name"
                required
                pattern=".*\S.*"
                maxLength={90}
              />
            </label>
            <label>
              Enquiry category
              <select
                className={input}
                required
                value={topic}
                onChange={(e) => {
                  if (e.target.value === school) router.push(schoolLink);
                  else setTopic(e.target.value);
                }}
              >
                <option value="">Select a category</option>
                {topics.map(([label]) => (
                  <option key={label} value={label}>
                    {label === school ? "School Partnerships ↗" : label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Email address
              <input
                className={input}
                name="Email address"
                type="email"
                pattern=".+@.+\..+"
                title="Use an email address with a complete domain."
                autoComplete="email"
                maxLength={150}
              />
            </label>
            <label>
              Phone number
              <input className={input} type="tel" name="Phone number" autoComplete="tel" maxLength={24} />
            </label>
            {fields.map(([key, options]) => (
              <label key={topic + key} className={fields.length === 1 ? "sm:col-span-2" : ""}>
                {key} <span className="font-normal text-slate-600">(optional)</span>
                {options ? (
                  <select
                    key={fieldPreset(key)}
                    {...(options === courses
                      ? { value: course, onChange: (event: React.ChangeEvent<HTMLSelectElement>) => remember(event.target.value) }
                      : { defaultValue: options.includes(fieldPreset(key)) ? fieldPreset(key) : "" })}
                    name={key}
                    className={input}
                  >
                    <option value="">Select {key.toLowerCase()}</option>
                    {options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input className={input} name={key} maxLength={100} />
                )}
              </label>
            ))}
            <label className="sm:col-span-2">
              Message
              <textarea
                key={preparedMessage}
                defaultValue={preparedMessage}
                name="Message"
                placeholder={hints[topic] ?? "How can we help you?"}
                className={input + " block resize-y"}
                rows={4}
                required
                maxLength={1000}
              />
            </label>
          </div>
          <p className="mt-2 mb-5 text-xs leading-relaxed text-slate-600">
            Never include passwords, OTPs, payment PINs or card details.
          </p>
          <Button type="submit">
            Review Enquiry <ArrowRight size={17} aria-hidden />
          </Button>
        </form>
        {children}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="preview-title"
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,36rem)] rounded-3xl bg-white p-5 text-brand-primary sm:p-7"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold" id="preview-title">
            Review your enquiry
          </h2>
          <button
            aria-label="Close preview"
            className="grid size-11 place-items-center"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </button>
        </div>
        <p className="my-3 text-sm">
          Nothing has been sent. Choose an app and send the message there, or copy the text.
        </p>
        <textarea
          ref={preview}
          className={input + " block h-52 bg-slate-50 text-sm"}
          readOnly
          aria-label="Enquiry preview"
          value={draft}
        />
        <div className="mt-5 grid gap-2">
          <Button external href={whatsappUrl + "?text=" + body}>
            <MessageCircle size={18} aria-hidden />
            Continue on WhatsApp
          </Button>
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border font-semibold"
            href={
              "mailto:" + email + "?subject=" + encodeURIComponent("STEMBotica — " + topic) + "&body=" + body
            }
          >
            <Mail size={18} aria-hidden />
            Send via Email
          </a>
          <div className="flex flex-wrap justify-between">
            <button
              className="min-h-11 px-1 text-sm font-semibold underline"
              onClick={() => dialog.current?.close()}
            >
              Edit Details
            </button>
            <button
              className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold"
              onClick={copy}
            >
              <Copy size={16} aria-hidden />
              Copy Enquiry
            </button>
          </div>
        </div>
        <p role="status" className="text-sm">
          {status}
        </p>
      </dialog>
    </>
  );
}
