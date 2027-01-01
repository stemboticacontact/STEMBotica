import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { writeSchoolDraft } from "@/lib/school-support-draft";
import { supportLink } from "@/lib/support";
import type { Destination } from "../Directories";
import {
  caption,
  control,
  Dialog,
  Empty,
  heading,
  panel,
  prettyDate,
  primary,
  secondary,
  Select,
} from "../ui";
import { Checks, Text, Toggle } from "../studio/Fields";
import {
  capabilities,
  type AuditAction,
  type Capability,
  type LogAction,
  type Operator,
  type Settings,
} from "./model";

export function Staff({
  operator,
  save,
}: {
  operator: Operator;
  save: (value: Operator) => void;
}) {
  const [draft, setDraft] = useState<Operator>();
  const [notice, setNotice] = useState("");
  return (
    <div className="space-y-4">
      <p className={caption}>
        One account per role. Additional verification is a configuration
        requirement for the future sign-in service.
      </p>
      <div className="grid gap-3 xl:grid-cols-2">
        <section className={panel + " space-y-2"}>
          <h2 className={heading}>Super Admin</h2>
          <p className={caption}>Active · All administrative permissions</p>
          <p className={caption}>Additional verification required.</p>
        </section>
        <section className={panel + " space-y-2"}>
          <h2 className={heading}>Platform Admin</h2>
          <p className={caption}>
            {operator.label
              ? operator.label + " · " + operator.status
              : "No staff account configured in this scenario."}
          </p>
          {operator.label && (
            <>
              <p className={caption}>
                {operator.grants.length
                  ? operator.grants.join(", ")
                  : "No optional permissions assigned."}
              </p>
              <p className={caption}>
                {operator.additionalVerification
                  ? "Additional verification required."
                  : "Additional verification not selected in this preview."}
              </p>
            </>
          )}
          <button
            className={secondary}
            onClick={() =>
              setDraft(
                operator.label
                  ? operator
                  : { ...operator, status: "Invited", grants: [] },
              )
            }
          >
            {operator.label ? "Manage Platform Admin" : "Create staff account"}
          </button>
        </section>
      </div>
      {notice && (
        <p role="status" className={caption}>
          {notice}
        </p>
      )}
      {draft && (
        <Dialog
          title={
            operator.label
              ? "Platform Admin permissions"
              : "Create Platform Admin preview"
          }
          close={() => setDraft(undefined)}
        >
          <form
            className="space-y-3"
            onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              if (!draft.label.trim()) return;
              save({ ...draft, label: draft.label.trim() });
              setDraft(undefined);
              setNotice("Staff preview configuration saved.");
            }}
          >
            <Text
              label="Fictional staff name"
              value={draft.label}
              change={(label) => setDraft({ ...draft, label })}
              max={100}
            />
            <Select
              label="Account status"
              value={draft.status}
              onChange={(status) =>
                setDraft({ ...draft, status: status as Operator["status"] })
              }
              options={["Invited", "Active", "Suspended"]}
            />
            <Checks
              legend="Operational permissions"
              options={capabilities.map((item) => [item, item])}
              values={draft.grants}
              change={(values) =>
                setDraft({ ...draft, grants: values as Capability[] })
              }
            />
            <Toggle
              checked={draft.additionalVerification}
              change={(additionalVerification) =>
                setDraft({ ...draft, additionalVerification })
              }
            >
              Require additional sign-in verification
            </Toggle>
            <button className={primary} disabled={!draft.label.trim()}>
              Save staff preview
            </button>
          </form>
        </Dialog>
      )}
    </div>
  );
}

export function PlatformSettings({
  settings,
  save,
}: {
  settings: Settings;
  save: (value: Settings) => void;
}) {
  const [draft, setDraft] = useState(settings);
  const [notice, notify] = useState("");
  function change(values: Partial<Settings>) {
    setDraft({ ...draft, ...values });
    notify("");
  }
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (
          ![
            draft.brand,
            draft.address,
            draft.supportHours,
            draft.certificateTitle,
          ].every((value) => value.trim()) ||
          !/^SB-[A-Z0-9-]{2,20}$/.test(draft.certificatePrefix)
        ) {
          notify(
            "Complete the required fields and enter a certificate prefix starting with SB-.",
          );
          return;
        }
        save(draft);
        notify(
          "Preview settings saved. The site configuration remains controlled by the release.",
        );
      }}
    >
      <div className="grid gap-3 xl:grid-cols-2">
        <section className={panel + " space-y-3"}>
          <h2 className={heading}>Organisation and contact</h2>
          <Text
            label="Organisation name"
            value={draft.brand}
            change={(brand) => change({ brand })}
            max={120}
          />
          <Text
            label="Business address"
            value={draft.address}
            change={(address) => change({ address })}
            max={220}
          />
          <Text
            label="Support hours"
            value={draft.supportHours}
            change={(supportHours) => change({ supportHours })}
            max={120}
          />
          <p className={caption}>
            Official support email{" "}
            <a className="underline" href={"mailto:" + settings.email}>
              {settings.email}
            </a>
          </p>
        </section>
        <section className={panel + " space-y-3"}>
          <h2 className={heading}>Learning and certificates</h2>
          <p className={caption}>
            Course access validity · <strong>12 months</strong>
          </p>
          <Text
            label="Preview certificate title"
            value={draft.certificateTitle}
            change={(certificateTitle) => change({ certificateTitle })}
            max={120}
          />
          <Text
            label="Preview certificate prefix"
            value={draft.certificatePrefix}
            change={(value) =>
              change({ certificatePrefix: value.toUpperCase() })
            }
            max={23}
          />
          <Toggle
            checked={draft.certificateEnabled}
            change={(certificateEnabled) => change({ certificateEnabled })}
          >
            Show certificate configuration in review
          </Toggle>
        </section>
        <section className={panel + " space-y-2"}>
          <h2 className={heading}>Commerce and release controls</h2>
          <Toggle
            checked={draft.courseSales}
            change={(courseSales) => change({ courseSales })}
          >
            Include course sales in release review
          </Toggle>
          <Toggle
            checked={draft.kitSales}
            change={(kitSales) => change({ kitSales })}
          >
            Include kit sales in release review
          </Toggle>
          <Select
            label="Preview checkout mode"
            options={["Disabled", "Review only"]}
            value={draft.checkout}
            onChange={(value) =>
              change({ checkout: value as Settings["checkout"] })
            }
          />
        </section>
        <section className={panel + " space-y-2"}>
          <h2 className={heading}>Payment and shipping configuration</h2>
          <p className={caption}>
            Payment currency INR · Provider connection disabled
          </p>
          <Toggle
            checked={draft.paymentReview}
            change={(paymentReview) => change({ paymentReview })}
          >
            Mark payment integration for review
          </Toggle>
          <Toggle
            checked={draft.shippingReview}
            change={(shippingReview) => change({ shippingReview })}
          >
            Mark shipping integration for review
          </Toggle>
        </section>
      </div>
      {notice && (
        <p className={caption} role="status">
          {notice}
        </p>
      )}
      <button className={primary}>Save preview settings</button>
    </form>
  );
}

export function ActivityLog({ entries }: { entries: AuditAction[] }) {
  const [query, search] = useState("");
  const [actor, setActor] = useState("");
  const [action, setAction] = useState("");
  const [date, setDate] = useState("");
  const filtered = entries.filter(
    (item) =>
      (!actor || actor === item.actor) &&
      (!action || action === item.action) &&
      (!date || item.timestamp.startsWith(date)) &&
      [item.record, item.action, item.reason].some((value) =>
        value?.toLowerCase().includes(query.trim().toLowerCase()),
      ),
  );
  return (
    <div className="space-y-4">
      <section className={panel + " grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}>
        <Text label="Search activity" value={query} change={search} />
        <Select
          label="Actor"
          value={actor}
          onChange={setActor}
          all="All actors"
          options={["Super Admin", "Platform Admin"]}
        />
        <Select
          label="Action"
          value={action}
          onChange={setAction}
          all="All actions"
          options={[...new Set(entries.map((item) => item.action))].sort()}
        />
        <label className="grid gap-1 text-sm font-medium">
          Activity date
          <input
            type="date"
            className={control}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
      </section>
      <p role="status" className={caption}>
        {filtered.length} preview events
      </p>
      {filtered.length ? (
        <ul className="space-y-2">
          {filtered.map((item) => (
            <li className={panel + " space-y-1"} key={item.id}>
              <p className="font-semibold">{item.action}</p>
              <p className={caption + " break-words"}>
                {item.actor} · {item.record} ·{" "}
                <time dateTime={item.timestamp}>
                  {prettyDate(item.timestamp)} {item.timestamp.slice(11, 19)}{" "}
                  UTC
                </time>
              </p>
              {item.reason && (
                <p className={caption + " break-words"}>{item.reason}</p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Empty>
          No logged actions match these filters. Preview changes appear here as
          they are recorded.
        </Empty>
      )}
    </div>
  );
}

const supportTypes = [
  "Password reset",
  "Profile correction",
  "Renewal",
  "Certificate correction",
];
export function Support({
  href,
  accounts,
  log,
}: {
  href: Destination;
  accounts: boolean;
  log: LogAction;
}) {
  const [type, choose] = useState("Password reset");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  return (
    <div className="space-y-4">
      <section className={panel + " space-y-3"}>
        <h2 className={heading}>Administrative support</h2>
        <p className={caption}>
          Prepare a sample request in the existing Contact form. Keep student
          names, passwords, payment details and account identifiers out of the
          draft.
        </p>
        <p className={caption}>
          Official email{" "}
          <a href={"mailto:" + siteConfig.contact.email} className="underline">
            {siteConfig.contact.email}
          </a>
        </p>
        {accounts && (
          <div className="space-y-3">
            <Select
              label="Support workflow"
              options={supportTypes}
              value={type}
              onChange={choose}
            />
            <Text
              label="Sample reason"
              value={reason}
              lines={3}
              change={setReason}
              max={240}
            />
            {error && (
              <p role="alert" className="text-sm text-red-800">
                {error}
              </p>
            )}
            <button
              className={primary}
              disabled={!reason.trim()}
              onClick={() => {
                if (
                  !writeSchoolDraft(
                    "Fictional admin support preview\nRequest: " +
                      type +
                      "\nReason: " +
                      reason.trim(),
                  )
                ) {
                  setError(
                    "This browser cannot carry the draft. Open Contact and Support directly.",
                  );
                  return;
                }
                const issue =
                  type === "Certificate correction" ? "certificate" : "account";
                log(type + " request prepared", "Support draft");
                router.push(
                  supportLink("student", undefined, issue).replace(
                    "#enquiry",
                    "&draft=school#enquiry",
                  ),
                );
              }}
            >
              Open Contact draft
            </button>
          </div>
        )}
        <Link className={secondary} href={supportLink("student")}>
          Contact and Support
        </Link>
      </section>
      <section className={panel + " flex flex-wrap gap-2"}>
        <Link className={secondary} href={href("students")}>
          Student account workflows
        </Link>
        <Link className={secondary} href={href("enrolments")}>
          Renewal workflows
        </Link>
        <Link className={secondary} href={href("certificates")}>
          Certificate correction workflow
        </Link>
      </section>
    </div>
  );
}
