import { useState, type FormEvent } from "react";
import type { Records } from "../model";
import { courses } from "../fixtures";
import {
  caption,
  control,
  Dialog,
  Empty,
  heading,
  panel,
  primary,
  secondary,
  Select,
} from "../ui";
import { Text, Toggle } from "../studio/Fields";
import {
  money,
  offerError,
  offerState,
  parseMoney,
  quoteOffer,
  type LogAction,
  type Offer,
  type Product,
} from "./model";

export default function Pricing({
  today,
  records,
  products,
  prices,
  offers,
  savePrice,
  saveOffer,
  log,
}: {
  today: string;
  records: Records;
  products: Product[];
  prices: Record<string, number>;
  offers: Offer[];
  savePrice: (target: string, price: number) => void;
  saveOffer: (offer: Offer) => void;
  log: LogAction;
}) {
  const [priceId, setPriceId] = useState("");
  const [price, setPrice] = useState("");
  const [draft, edit] = useState<Offer>();
  const [checking, check] = useState<Offer>();
  const [buyer, setBuyer] = useState<"Personal customers" | "Schools">(
    "Personal customers",
  );
  const [target, setTarget] = useState("");
  const [subtotal, setSubtotal] = useState("2000");
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState("");
  const [notification, notify] = useState("");
  const priceOptions = [
    ...courses.map((course) => ["course/" + course.id, course.title] as const),
    ...products
      .filter((item) => item.state !== "Archived")
      .map((item) => ["product/" + item.sku, item.name] as const),
  ];
  const currentPrice = (key: string) =>
    key.startsWith("product/")
      ? products.find((item) => "product/" + item.sku === key)?.price
      : prices[key];
  const selected = currentPrice(priceId);
  const quote =
    checking &&
    quoteOffer(checking, {
      today,
      buyer,
      target,
      subtotal: parseMoney(subtotal),
      seats,
    });
  function start(type: Offer["type"]) {
    setError("");
    edit({
      id: "OFFER-DEMO-" + crypto.randomUUID().slice(0, 8),
      type,
      code: "",
      target: "",
      percent: 0,
      perStudent: 0,
      minimumSeats: 0,
      packageAmount: 0,
      audience: type === "School arrangement" ? "Schools" : "All customers",
      from: today,
      to: today,
      active: true,
    });
  }
  function change(values: Partial<Offer>) {
    if (draft) edit({ ...draft, ...values });
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const issue = offerError(draft, offers);
    if (issue) {
      setError(issue);
      return;
    }
    saveOffer(draft);
    log(
      offers.some((offer) => offer.id === draft.id)
        ? "Discount updated"
        : "Discount configured",
      draft.id,
    );
    notify("Preview discount saved.");
    edit(undefined);
  }
  return (
    <div className="space-y-4">
      <p className={caption}>
        These prices are for the administration preview. Institutional rates
        stay private, and the public catalogue uses its approved release
        configuration.
      </p>
      {notification && (
        <p role="status" className={caption}>
          {notification}
        </p>
      )}
      <section className={panel + " space-y-3"}>
        <h2 className={heading}>Course and kit prices</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Price item"
            value={priceId}
            all="Choose a course, kit or bundle"
            options={priceOptions}
            onChange={(key) => {
              setPriceId(key);
              const value = currentPrice(key);
              setPrice(value === undefined ? "" : (value / 100).toFixed(2));
              setError("");
              notify("");
            }}
          />
          <Text
            label="Preview price (INR)"
            value={price}
            change={setPrice}
            max={10}
          />
        </div>
        <p className={caption}>
          {selected === undefined
            ? "No preview price configured."
            : "Current preview price " + money(selected)}
        </p>
        {!draft && error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <button
          className={primary}
          disabled={!priceId}
          onClick={() => {
            const amount = parseMoney(price);
            if (!Number.isSafeInteger(amount) || amount <= 0) {
              setError("Enter a positive INR value with up to two decimals.");
              return;
            }
            savePrice(priceId, amount);
            log("Price updated", priceId);
            notify("Preview price saved.");
            setError("");
          }}
        >
          Save preview price
        </button>
      </section>
      <section className="space-y-3">
        <h2 className={heading}>Discounts and school arrangements</h2>
        <div className="flex flex-wrap gap-2">
          {(
            ["Promotion", "Bundle discount", "School arrangement"] as const
          ).map((type) => (
            <button
              key={type}
              className={secondary}
              onClick={() => start(type)}
            >
              Add {type.toLowerCase()}
            </button>
          ))}
        </div>
        {offers.length ? (
          <ul className="grid gap-3 xl:grid-cols-2">
            {offers.map((item) => (
              <li key={item.id} className={panel + " space-y-2"}>
                <p className={caption}>
                  {item.type} · {offerState(item, today)}
                </p>
                <h3 className={heading + " break-words"}>
                  {item.code ||
                    records.schools.find((school) => school.id === item.target)
                      ?.name ||
                    products.find((product) => product.sku === item.target)
                      ?.name ||
                    item.id}
                </h3>
                <p className={caption}>
                  {item.percent}% · {item.audience} · {item.from} to {item.to}
                </p>
                {item.type === "School arrangement" && (
                  <p className={caption}>
                    {money(item.perStudent)} per student · Minimum{" "}
                    {item.minimumSeats} seats · Package{" "}
                    {money(item.packageAmount)}
                  </p>
                )}
                <button
                  className={secondary}
                  onClick={() => {
                    setError("");
                    edit(item);
                  }}
                >
                  Edit {item.type.toLowerCase()}
                </button>
                <button
                  className={secondary + " ml-2"}
                  onClick={() => {
                    setBuyer(
                      item.type === "School arrangement"
                        ? "Schools"
                        : "Personal customers",
                    );
                    setTarget(item.target);
                    setSeats(Math.max(1, item.minimumSeats));
                    setSubtotal("2000");
                    check(item);
                  }}
                >
                  Check offer
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>No preview discounts configured.</Empty>
        )}
      </section>
      {checking && (
        <Dialog
          title="Offer eligibility preview"
          close={() => check(undefined)}
        >
          <div className="space-y-3">
            <Select
              label="Sample buyer"
              value={buyer}
              options={["Personal customers", "Schools"]}
              onChange={(value) => setBuyer(value as typeof buyer)}
            />
            {checking.type !== "Promotion" && (
              <Select
                label="Sample eligible record"
                value={target}
                all="No eligible record"
                onChange={setTarget}
                options={
                  checking.type === "School arrangement"
                    ? records.schools.map((item) => [item.id, item.name])
                    : products
                        .filter(
                          (item) =>
                            item.kind === "Course-and-kit bundle" &&
                            item.state !== "Archived",
                        )
                        .map((item) => [item.sku, item.name])
                }
              />
            )}
            <Text
              label="Sample subtotal (INR)"
              value={subtotal}
              change={setSubtotal}
              max={10}
            />
            {checking.type === "School arrangement" && (
              <label className="grid gap-1 text-sm font-medium">
                Sample seats
                <input
                  className={control}
                  type="number"
                  min={1}
                  max={999999}
                  value={seats}
                  onChange={(event) => setSeats(Number(event.target.value))}
                />
              </label>
            )}
            <p role="status" className={caption}>
              {quote
                ? "Eligible · " +
                  money(quote.basis) +
                  " before discount · " +
                  money(quote.total) +
                  " preview total"
                : "This sample does not meet the offer’s date, buyer, order or seat criteria."}
            </p>
          </div>
        </Dialog>
      )}
      {draft && (
        <Dialog
          title={draft.type}
          close={() => {
            edit(undefined);
            setError("");
          }}
        >
          <form className="space-y-3" onSubmit={submit}>
            {draft.type === "Promotion" && (
              <Text
                label="Promotional code"
                value={draft.code}
                change={(code) => change({ code: code.toUpperCase().trim() })}
                max={24}
              />
            )}
            {draft.type !== "Promotion" && (
              <Select
                label={
                  draft.type === "School arrangement"
                    ? "Eligible school"
                    : "Eligible bundle"
                }
                value={draft.target}
                all="Choose eligible record"
                onChange={(target) => change({ target })}
                options={
                  draft.type === "School arrangement"
                    ? records.schools.map((item) => [item.id, item.name])
                    : products
                        .filter(
                          (item) =>
                            item.kind === "Course-and-kit bundle" &&
                            item.state !== "Archived",
                        )
                        .map((item) => [item.sku, item.name])
                }
              />
            )}
            <label className="grid gap-1 text-sm font-medium">
              Discount percentage
              <input
                className={control}
                type="number"
                min={0}
                max={100}
                value={draft.percent}
                onChange={(event) =>
                  change({ percent: Number(event.target.value) })
                }
              />
            </label>
            {draft.type !== "School arrangement" ? (
              <Select
                label="Customer eligibility"
                value={draft.audience}
                options={["All customers", "Personal customers", "Schools"]}
                onChange={(value) =>
                  change({ audience: value as Offer["audience"] })
                }
              />
            ) : (
              <div className="grid gap-2 sm:grid-cols-3">
                {(
                  [
                    ["Per-student price", "perStudent"],
                    ["Package amount", "packageAmount"],
                  ] as const
                ).map(([label, key]) => (
                  <label className="grid gap-1 text-sm font-medium" key={key}>
                    {label} (INR)
                    <input
                      className={control}
                      type="number"
                      min="0"
                      max="9999999.99"
                      step="0.01"
                      defaultValue={draft[key] / 100}
                      onChange={(event) =>
                        change({ [key]: parseMoney(event.target.value || "0") })
                      }
                    />
                  </label>
                ))}
                <label className="grid gap-1 text-sm font-medium">
                  Minimum seats
                  <input
                    className={control}
                    type="number"
                    min={0}
                    max={999999}
                    value={draft.minimumSeats}
                    onChange={(event) =>
                      change({ minimumSeats: Number(event.target.value) })
                    }
                  />
                </label>
              </div>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              {(
                [
                  ["Valid from", "from"],
                  ["Valid through", "to"],
                ] as const
              ).map(([label, key]) => (
                <label key={key} className="grid gap-1 text-sm font-medium">
                  {label}
                  <input
                    className={control}
                    type="date"
                    required
                    value={draft[key]}
                    onChange={(event) => change({ [key]: event.target.value })}
                  />
                </label>
              ))}
            </div>
            <Toggle
              checked={draft.active}
              change={(active) => change({ active })}
            >
              Enable in preview
            </Toggle>
            {error && (
              <p role="alert" className="text-sm text-red-800">
                {error}
              </p>
            )}
            <button className={primary}>Save preview discount</button>
          </form>
        </Dialog>
      )}
    </div>
  );
}
