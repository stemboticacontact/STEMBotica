"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleHelp, LockKeyhole, LogOut } from "lucide-react";
import { siteConfig } from "@/data/site";
import { supportLink } from "@/lib/support";
import { Modal } from "../ui/Modal";
import type { Student } from "./learning";

const panel = "space-y-4 rounded-2xl border border-brand-primary/15 bg-white p-4 shadow-sm sm:p-6";
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-primary/20 px-3 text-sm font-semibold hover:bg-brand-primary-light";
const input = "mt-1 block min-h-11 w-full rounded-xl border border-slate-300 px-3 text-base";

export function StudentSettings({ student, signOut, orderHistoryHref }: { student: Student; signOut: () => void; orderHistoryHref?: string }) {
  const { school, name } = student;
  const [dialog, setDialog] = useState<"password" | "email" | "profile" | "delete" | null>(null);
  const nameLabel = school ? name + " Sharma" : name + " Rao";
  const exampleEmail = "learner@example.invalid";

  return (
    <section aria-label="Student account details" className="grid items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <h2 className="text-lg font-semibold">{school ? "School profile" : "Personal profile"}</h2>
        {school ? (
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            {Object.entries({
              "Full name": nameLabel,
              School: school,
              Class: "8",
              Section: "B",
              "Assigned username": "sample-student-08b",
            }).map(([label, value]) => (
              <div key={label}>
                <dt className="text-slate-600">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              const values = new FormData(event.currentTarget);
              setDialog(
                String(values.get("email")).trim().toLowerCase() === exampleEmail ? "profile" : "email",
              );
            }}
          >
            <label className="block text-sm font-semibold">
              Full name
              <input name="name" defaultValue={nameLabel} required maxLength={80} className={input} />
            </label>
            <label className="block text-sm font-semibold">
              Email
              <input
                name="email"
                type="email"
                defaultValue={exampleEmail}
                required
                maxLength={150}
                className={input}
              />
            </label>
            <label className="block text-sm font-semibold">
              Mobile <span className="font-normal text-slate-600">(optional)</span>
              <input name="mobile" type="tel" maxLength={24} className={input} />
            </label>
            <button className={button}>Review Profile Changes</button>
          </form>
        )}
        {school && (
          <p className="text-sm text-slate-600">
            Contact your school coordinator to correct your profile or username.
          </p>
        )}
      </section>
      <section className={panel}>
        <h2 className="text-lg font-semibold">Security</h2>
        {!school && (
          <p className="text-sm text-slate-600">Session information · Development preview in this browser.</p>
        )}
        <div className="flex flex-wrap gap-2">
          <button className={button} onClick={() => setDialog("password")}>
            <LockKeyhole size={16} aria-hidden />
            Change Password
          </button>
          <button className={button} onClick={signOut}>
            <LogOut size={16} aria-hidden />
            Sign out
          </button>
        </div>
      </section>
      {school ? (
        <section className={panel}>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <CircleHelp size={18} aria-hidden />
            School assistance
          </h2>
          <p className="text-sm text-slate-700">
            Your coordinator handles access renewal, account administration and school-issued name
            corrections.
          </p>
          <Link className={button} href={supportLink("student", undefined, "technical")}>
            Contact STEMBotica for technical help
          </Link>
        </section>
      ) : (
        <>
          <section className={panel}>
            <h2 className="text-lg font-semibold">Order history</h2>
            {orderHistoryHref ? <Link className={button} href={orderHistoryHref}>View My Orders</Link> : student.courses.length > 0 ? (
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-600">Sample reference</dt>
                  <dd className="font-medium">PREVIEW-1042</dd>
                </div>
                <div>
                  <dt className="text-slate-600">Order</dt>
                  <dd className="font-medium">Course enrolment</dd>
                </div>
              </dl>
            ) : (
              <p className="text-sm text-slate-600">No sample orders to display.</p>
            )}
            <Link className={button} href={supportLink("order")}>
              Order Support
            </Link>
          </section>
          <section className={panel}>
            <h2 className="text-lg font-semibold">Account assistance</h2>
            <a
              href={"mailto:" + siteConfig.contact.email}
              className="break-all text-sm font-medium underline"
            >
              {siteConfig.contact.email}
            </a>
            <div className="flex flex-wrap gap-2">
              <Link className={button} href={supportLink("student", undefined, "account")}>
                Account Support
              </Link>
              <button className={button} onClick={() => setDialog("delete")}>
                Request Account Deletion
              </button>
            </div>
          </section>
        </>
      )}
      {dialog && (
        <Modal
          label={
            {
              password: "Change password",
              profile: "Review profile changes",
              email: "Verify email change",
              delete: "Request account deletion",
            }[dialog]
          }
          close={() => setDialog(null)}
        >
          <div className="space-y-4 text-sm">
            {dialog === "password" && (
              <p>
                {school
                  ? "Password changes require the account service. Ask your school coordinator if you need to reset your school password."
                  : "Password changes require the secure account service. Use account support if you need help accessing your account."}
              </p>
            )}
            {dialog === "profile" && <p>Saving your profile requires a connected account service.</p>}
            {dialog === "email" && (
              <p>
                An email change requires verification of the new address through the account service.
                Verification is unavailable in this preview.
              </p>
            )}
            {dialog === "delete" && (
              <>
                <p>Contact STEMBotica to request account deletion and confirm your identity securely.</p>
                <a
                  className={button}
                  href={"mailto:" + siteConfig.contact.email + "?subject=Account%20deletion%20request"}
                >
                  Open Email Draft
                </a>
              </>
            )}
            {!school && dialog === "password" && (
              <Link className={button} href={supportLink("student", undefined, "account")}>
                Account Support
              </Link>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
}
