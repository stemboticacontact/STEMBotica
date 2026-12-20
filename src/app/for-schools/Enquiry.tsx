"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "./content";
const demo = "Demo Workshop";
const primary =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-primary-dark hover:bg-[#ff943f] focus-visible:ring-4 focus-visible:ring-brand-secondary";
export function DemoLink() {
  return (
    <a
      className={primary}
      href="#school-enquiry"
      onClick={() => {
        const box = document.getElementById("demo-option") as HTMLInputElement | null;
        if (box && !box.checked) box.click();
      }}
    >
      Request a Demo Workshop <ArrowRight size={17} aria-hidden />
    </a>
  );
}

const fields = [
  ["Contact person", "text", "name", true],
  ["School name", "text", "organization", true],
  ["Designation", "text", "organization-title", false],
  ["City", "text", "address-level2", true],
  ["Phone number", "tel", "tel", true],
  ["Email", "email", "email", false],
  ["Approximate student count", "number", "off", false],
] as const;
const control =
  "mt-1.5 block min-h-11 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-base font-normal text-slate-900";
function localToday() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export function Enquiry() {
  const [showWorkshop, setShowWorkshop] = useState(false);
  const workshopDate = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = (key: string) =>
      data
        .getAll(key)
        .map((v) => String(v).trim())
        .filter(Boolean)
        .join(", ");
    const first = form.querySelector<HTMLInputElement>("input[type=checkbox]")!;
    first.setCustomValidity(values("Interested services") ? "" : "Select at least one service.");
    const phone = form.elements.namedItem("Phone number") as HTMLInputElement;
    phone.setCustomValidity(
      /^\+?[1-9]\d{6,14}$/.test(phone.value.replace(/[\s()-]/g, ""))
        ? ""
        : "Enter a valid phone number including a country code if needed.",
    );
    if (workshopDate.current) workshopDate.current.min = localToday();
    if (!form.reportValidity()) return;
    const lines = [
      ...fields.map(([key]) => key),
      "Interested services",
      "Preferred workshop date",
      "Preferred topic",
      "Additional requirements",
    ]
      .filter(values)
      .map((key) => key + ": " + values(key));
    setDraft(["Hello STEMBotica, I’d like to discuss a school programme.", "", ...lines].join("\n"));
    dialog.current?.showModal();
  }
  return (
    <>
      <form
        method="post"
        onSubmit={review}
        onInput={(e) => {
          const input = e.target as HTMLInputElement;
          if (input.type === "checkbox")
            e.currentTarget.querySelector<HTMLInputElement>("input[type=checkbox]")?.setCustomValidity("");
          else input.setCustomValidity("");
        }}
        className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-5 text-sm font-medium shadow-sm sm:grid-cols-2 sm:p-8"
      >
        {fields.map(([name, type, auto, required]) => (
          <label key={name} className="min-w-0">
            {name}
            {!required && " (optional)"}
            <input
              name={name}
              type={type}
              autoComplete={auto}
              required={required}
              pattern={type === "text" && required ? ".*\\S.*" : undefined}
              maxLength={type === "tel" ? 22 : 90}
              min={type === "number" ? 1 : undefined}
              max={type === "number" ? 9999999 : undefined}
              className={control}
            />
          </label>
        ))}
        <fieldset className="min-w-0 sm:col-span-2">
          <legend className="mb-2 font-semibold">
            Interested services <span className="font-normal">(select one or more)</span>
          </legend>
          <div className="grid gap-x-4 sm:grid-cols-2">
            {[demo, ...services.map((s) => s[0])].map((name) => (
              <label key={name} className="flex min-h-11 cursor-pointer items-center gap-3 py-2 font-normal">
                <input
                  type="checkbox"
                  id={name === demo ? "demo-option" : undefined}
                  onChange={
                    name === demo ? (event) => setShowWorkshop(event.currentTarget.checked) : undefined
                  }
                  aria-controls={name === demo ? "workshop-preferences" : undefined}
                  name="Interested services"
                  className="size-5 shrink-0 accent-brand-green"
                  value={name}
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset
          id="workshop-preferences"
          hidden={!showWorkshop}
          disabled={!showWorkshop}
          className="min-w-0 sm:col-span-2"
        >
          <legend className="sr-only">Demo Workshop preferences</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="min-w-0">
              Preferred workshop date (optional)
              <input
                ref={workshopDate}
                type="date"
                name="Preferred workshop date"
                min={showWorkshop ? localToday() : undefined}
                onFocus={(e) => {
                  e.currentTarget.min = localToday();
                }}
                className={control + " min-w-0"}
              />
            </label>
            <label className="min-w-0">
              Preferred topic (optional)
              <input name="Preferred topic" type="text" maxLength={120} className={control} />
            </label>
          </div>
        </fieldset>
        <label className="sm:col-span-2">
          Additional requirements (optional)
          <textarea name="Additional requirements" rows={3} maxLength={500} className={control} />
        </label>
        <button type="submit" className={primary + " sm:col-span-2"}>
          Review enquiry <ArrowRight size={18} aria-hidden />
        </button>
      </form>
      <dialog
        ref={dialog}
        aria-labelledby="review-heading"
        className="m-auto max-h-[90dvh] w-[min(92vw,34rem)] rounded-2xl p-6 text-brand-primary backdrop:bg-black/65"
      >
        <h3 className="text-xl font-bold" id="review-heading">
          Review your enquiry
        </h3>
        <p className="my-4 whitespace-pre-wrap wrap-anywhere rounded-xl bg-brand-primary-light p-4 text-sm">
          {draft}
        </p>
        <p className="mb-4 text-sm">
          Opening WhatsApp shares this draft with WhatsApp. You decide when to send it.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            className="min-h-11 cursor-pointer underline"
            onClick={() => dialog.current?.close()}
          >
            Edit details
          </button>
          <a
            className={primary}
            href={siteConfig.contact.whatsappUrl + "?text=" + encodeURIComponent(draft)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden />
            Open WhatsApp
          </a>
        </div>
      </dialog>
    </>
  );
}
