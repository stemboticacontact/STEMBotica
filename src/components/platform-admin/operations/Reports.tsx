import { useState } from "react";
import { Download } from "lucide-react";
import { csvDocument } from "../../school-admin/csv";
import { isCompleted, validity } from "../../school-admin/records";
import type { Records } from "../model";
import type { CertificateChange } from "../studio/Certificates";
import {
  caption,
  control,
  downloadBytes,
  Empty,
  heading,
  panel,
  primary,
  Select,
} from "../ui";
import { Text } from "../studio/Fields";
import {
  availability,
  money,
  orderTotal,
  productQuantity,
  type LogAction,
  type Order,
  type Product,
} from "./model";

const reportNames = [
  "Enrolments",
  "Course completion",
  "Schools",
  "Certificates",
  "Sales",
  "Payments",
  "Kit inventory",
] as const;
type Report = {
  headers: string[];
  rows: (number | string)[][];
  statistic: string;
};

function reportData(
  name: (typeof reportNames)[number],
  records: Records,
  orders: Order[],
  products: Product[],
  certificates: Partial<Record<string, CertificateChange>>,
  today: string,
  within: (date: string) => boolean,
): Report {
  const studentRef = (id: string) =>
    records.students.find((item) => item.id === id)?.id ?? "Unavailable";
  const orderRows = orders.filter((item) => within(item.date));
  const enrolmentRows = records.assignments.filter((item) =>
    within(item.activation),
  );
  switch (name) {
    case "Enrolments":
      return {
        headers: [
          "Student reference",
          "Course",
          "Source",
          "Activation",
          "Expiry",
          "Access",
        ],
        rows: enrolmentRows.map((item) => [
          studentRef(item.studentId),
          item.course,
          item.source,
          item.activation,
          item.expires,
          validity(item.expires, today),
        ]),
        statistic:
          new Set(enrolmentRows.map((item) => item.studentId)).size +
          " unique learners",
      };
    case "Course completion": {
      const names = [
        ...new Set(enrolmentRows.map((item) => item.course)),
      ].sort();
      return {
        headers: ["Course", "Enrolments", "Completed", "Completion rate"],
        rows: names.map((course) => {
          const group = enrolmentRows.filter((item) => item.course === course);
          const completed = group.filter(isCompleted).length;
          return [
            course,
            group.length,
            completed,
            Math.round((completed / group.length) * 100) + "%",
          ];
        }),
        statistic:
          enrolmentRows.filter(isCompleted).length + " completed enrolments",
      };
    }
    case "Schools": {
      const rows = records.schools
        .map((school) => {
          const students = records.students.filter(
            (item) => item.schoolId === school.id,
          );
          const active = enrolmentRows.filter((item) =>
            students.some((student) => student.id === item.studentId),
          );
          return [
            school.id.toUpperCase(),
            school.name,
            new Set(active.map((item) => item.studentId)).size,
            active.length,
            active.filter(isCompleted).length,
          ];
        })
        .filter((row) => Number(row[3]) > 0);
      return {
        headers: [
          "School ID",
          "School",
          "Enrolled learners in period",
          "Enrolments",
          "Completed",
        ],
        rows,
        statistic: rows.length + " schools with enrolment activity",
      };
    }
    case "Certificates": {
      const rows = records.assignments.flatMap((item) => {
        const status = certificates[item.id]?.status ?? item.certificate;
        if (status === "Not eligible") return [];
        const date =
          certificates[item.id]?.history.at(-1)?.date ??
          item.academic?.completedOn ??
          item.activation;
        return within(date)
          ? [
              [
                studentRef(item.studentId),
                item.course,
                status,
                certificates[item.id]?.current.id ?? item.certificateId ?? "—",
                date,
              ],
            ]
          : [];
      });
      return {
        headers: [
          "Student reference",
          "Course",
          "Status",
          "Certificate ID",
          "Record date",
        ],
        rows,
        statistic:
          rows.filter((row) => row[2] === "Issued").length + " issued samples",
      };
    }
    case "Sales":
      return {
        headers: ["Order", "Date", "Category", "Order total (INR)", "Payment"],
        rows: orderRows.map((item) => [
          item.id,
          item.date,
          item.kind,
          (orderTotal(item) / 100).toFixed(2),
          item.payment.state,
        ]),
        statistic:
          money(
            orderRows
              .filter(
                (item) =>
                  item.payment.state === "Successful" ||
                  item.payment.state === "Refunded",
              )
              .reduce(
                (sum, item) =>
                  sum + item.payment.captured - item.payment.refunded,
                0,
              ),
          ) + " captured net of recorded refunds",
      };
    case "Payments":
      return {
        headers: [
          "Reference",
          "Date",
          "State",
          "Captured (INR)",
          "Refunded (INR)",
          "Open requests (INR)",
          "Reconciled",
        ],
        rows: orderRows.map((item) => [
          item.payment.reference,
          item.date,
          item.payment.state,
          (item.payment.captured / 100).toFixed(2),
          (item.payment.refunded / 100).toFixed(2),
          (
            item.refunds.reduce((sum, refund) => sum + refund.amount, 0) / 100
          ).toFixed(2),
          item.payment.reconciled ? "Yes" : "No",
        ]),
        statistic:
          orderRows.filter((item) => item.payment.reconciled).length +
          " references reconciled in preview",
      };
    case "Kit inventory": {
      const rows = products
        .filter((item) => within(item.updated))
        .map((item) => {
          const quantity = productQuantity(item, products);
          return [
            item.sku,
            item.name,
            item.updated,
            quantity,
            item.threshold,
            availability({ ...item, stock: quantity }),
          ];
        });
      return {
        headers: [
          "SKU",
          "Product",
          "Last listing or stock update",
          "Available",
          "Threshold",
          "Availability",
        ],
        rows,
        statistic:
          rows.filter(
            (row) => row[5] === "Low stock" || row[5] === "Out of stock",
          ).length + " stock alerts",
      };
    }
  }
}

export default function Reports({
  records,
  orders,
  products,
  certificates,
  today,
  log,
}: {
  records: Records;
  orders: Order[];
  products: Product[];
  certificates: Partial<Record<string, CertificateChange>>;
  today: string;
  log: LogAction;
}) {
  const [name, setName] = useState<(typeof reportNames)[number]>("Enrolments");
  const [query, search] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const valid = !from || !to || from <= to;
  const report = reportData(
    name,
    records,
    orders,
    products,
    certificates,
    today,
    (date) =>
      valid &&
      (!from || date.slice(0, 10) >= from) &&
      (!to || date.slice(0, 10) <= to),
  );
  const rows = report.rows.filter((row) =>
    row.some((cell) =>
      String(cell).toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
  return (
    <div className="space-y-4">
      <section className={panel + " grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}>
        <Select
          label="Report type"
          value={name}
          onChange={(value) => {
            setName(value as typeof name);
            search("");
          }}
          options={reportNames}
        />
        <Text label="Search report" value={query} change={search} />
        <label className="grid gap-1 text-sm font-medium">
          From date
          <input
            className={control}
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Through date
          <input
            className={control}
            type="date"
            value={to}
            onChange={(event) => setTo(event.target.value)}
          />
        </label>
      </section>
      {!valid && (
        <p role="alert" className="text-sm text-red-800">
          The end date must be on or after the start date.
        </p>
      )}
      <section className={panel + " space-y-3"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className={heading}>{name}</h2>
            <p className={caption} role="status">
              {report.statistic} · {rows.length} rows shown
            </p>
          </div>
          <button
            className={primary}
            disabled={!rows.length}
            onClick={() => {
              downloadBytes(
                csvDocument([report.headers, ...rows]),
                "sample-" + name.toLowerCase().replaceAll(" ", "-") + ".csv",
                "text/csv;charset=utf-8",
              );
              log("Report exported", name);
            }}
          >
            <Download size={16} aria-hidden /> Export Excel-compatible CSV
          </button>
        </div>
        <p className={caption}>
          The CSV includes the rows shown. Date filters use the event date for each report.
        </p>
        {rows.length ? (
          <>
          <p className={caption + " lg:hidden"}>Scroll across the table to see all columns.</p>
          <div
            className="min-w-0 overflow-x-auto overscroll-x-contain rounded-xl border border-brand-primary/20"
            tabIndex={0}
            role="region"
            aria-label={name + " report table"}
          >
            <table className="w-full border-separate border-spacing-0 text-left text-sm tabular-nums">
              <thead className="bg-brand-primary-light">
                <tr>
                  {report.headers.map((label) => (
                    <th scope="col" className="border-b border-brand-primary/15 bg-brand-primary-light px-3 py-2.5 font-semibold first:sticky first:left-0 first:z-10" key={label}>
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index} className="group odd:bg-white even:bg-brand-primary-light/35">
                    {row.map((cell, column) => (
                      <td
                        key={column}
                        className="min-w-24 border-b border-brand-primary/10 px-3 py-2.5 align-top group-last:border-b-0 first:sticky first:left-0 first:min-w-32 first:bg-white first:font-medium group-even:first:bg-[#f5f8f4]"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        ) : (
          <Empty>No report rows match this selection.</Empty>
        )}
      </section>
    </div>
  );
}
