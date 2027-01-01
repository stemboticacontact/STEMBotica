import Image from "next/image";
import { useState, type FormEvent } from "react";
import { PackagePlus } from "lucide-react";
import { courses } from "../fixtures";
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
import { Checks, Text } from "../studio/Fields";
import { asset } from "../studio/fixtures";
import { images } from "./fixtures";
import {
  adjustStock,
  availability,
  money,
  nonnegative,
  parseMoney,
  productQuantity,
  productTypes,
  type LogAction,
  type Product,
} from "./model";

function ProductEditor({
  item,
  products,
  pricing,
  today,
  save,
  close,
}: {
  item?: Product;
  products: Product[];
  pricing: boolean;
  today: string;
  save: (item: Product) => void;
  close: () => void;
}) {
  const [draft, setDraft] = useState<Product>(
    () =>
      item ?? {
        sku: "",
        name: "",
        kind: "Standalone kit",
        images: [],
        description: "",
        components: [],
        price: 0,
        stock: 0,
        threshold: 3,
        state: "Draft",
        courses: [],
        kitSkus: [],
        updated: today,
        history: [],
      },
  );
  const [price, setPrice] = useState((draft.price / 100).toFixed(2));
  const [error, setError] = useState("");
  const change = (values: Partial<Product>) =>
    setDraft({ ...draft, ...values });
  const editComponent = (index: number, value: Product["components"][number]) =>
    change({
      components: draft.components.map((component, i) =>
        i === index ? value : component,
      ),
    });
  const setProducts = products.filter(
    (entry) =>
      entry.kind !== "Course-and-kit bundle" &&
      entry.state !== "Archived" &&
      entry.sku !== item?.sku,
  );
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const sku = draft.sku.trim().toUpperCase();
    const value = pricing ? parseMoney(price) : (item?.price ?? 0);
    if (
      !draft.name.trim() ||
      !/^[A-Z0-9][A-Z0-9-]{2,31}$/.test(sku) ||
      products.some((entry) => entry.sku === sku && entry.sku !== item?.sku)
    ) {
      setError(
        "Enter a name and a unique SKU using letters, numbers and hyphens.",
      );
      return;
    }
    if (
      !Number.isSafeInteger(value) ||
      !nonnegative(draft.threshold) ||
      draft.components.some(
        (component) =>
          !component.name.trim() ||
          !nonnegative(component.quantity) ||
          component.quantity < 1,
      )
    ) {
      setError("Check the price, stock threshold and component quantities.");
      return;
    }
    if (draft.kind !== "Standalone kit" && !draft.courses.length) {
      setError("Associate at least one course.");
      return;
    }
    if (
      draft.kind === "Course-and-kit bundle" &&
      (!draft.kitSkus.length ||
        draft.kitSkus.some(
          (sku) => !setProducts.some((kit) => kit.sku === sku),
        ))
    ) {
      setError("Select at least one available kit for the bundle.");
      return;
    }
    if (
      draft.state === "Active" &&
      (!draft.images.length ||
        !draft.description.trim() ||
        (draft.kind !== "Course-and-kit bundle" && !draft.components.length) ||
        (pricing && value <= 0))
    ) {
      setError(
        "An active listing needs a description, an image, contents and a configured preview price.",
      );
      return;
    }
    if (draft.state === "Active" && value <= 0) {
      setError(
        "An authorised administrator must configure the price before activation.",
      );
      return;
    }
    save({
      ...draft,
      sku,
      name: draft.name.trim(),
      price: value,
      updated: today,
    });
    close();
  }
  return (
    <Dialog title={item ? "Edit product" : "Create product"} close={close}>
      <form className="space-y-3" onSubmit={submit}>
        <div className="grid gap-2 sm:grid-cols-2">
          <Text
            label="Product name"
            value={draft.name}
            change={(name) => change({ name })}
            max={120}
          />
          {item ? (
            <p className={caption}>SKU {item.sku}</p>
          ) : (
            <Text
              label="SKU"
              value={draft.sku}
              change={(sku) => change({ sku })}
              max={32}
            />
          )}
          <Select
            label="Product type"
            value={draft.kind}
            options={productTypes}
            onChange={(kind) =>
              change({
                kind: kind as Product["kind"],
                kitSkus: [],
                courses: kind === "Standalone kit" ? [] : draft.courses,
              })
            }
          />
          <Select
            label="Listing availability"
            value={draft.state}
            options={["Draft", "Active"]}
            onChange={(state) => change({ state: state as Product["state"] })}
          />
          {pricing ? (
            <Text
              label="Price (INR)"
              value={price}
              change={setPrice}
              max={10}
            />
          ) : (
            <p className={caption}>
              Preview price {money(draft.price)} · Pricing permission required
              to edit.
            </p>
          )}
          <label className="grid gap-1 text-sm font-medium">
            Low-stock threshold
            <input
              type="number"
              min={0}
              max={999999}
              className={control}
              value={draft.threshold}
              onChange={(event) =>
                change({ threshold: Number(event.target.value) })
              }
            />
          </label>
        </div>
        <Text
          label="Product description"
          lines={3}
          value={draft.description}
          change={(description) => change({ description })}
        />
        <Checks
          legend="Approved sample images"
          options={images.map((image) => [
            image,
            image.replace(/-v2\.webp$|\.webp$/g, "").replaceAll("-", " "),
          ])}
          values={draft.images}
          change={(value) => change({ images: value })}
        />
        {draft.kind !== "Standalone kit" && (
          <Checks
            legend="Compatible courses"
            values={draft.courses}
            options={courses.map((course) => [course.id, course.title])}
            change={(value) => change({ courses: value })}
          />
        )}
        {draft.kind === "Course-and-kit bundle" ? (
          <Checks
            legend="Included kits"
            values={draft.kitSkus}
            options={setProducts.map((entry) => [entry.sku, entry.name])}
            change={(kitSkus) => change({ kitSkus })}
          />
        ) : (
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold">
              Components and quantities
            </legend>
            {draft.components.map((component, index) => (
              <div
                key={index}
                className="grid items-end gap-2 rounded-lg border border-brand-primary/15 p-2 sm:grid-cols-[minmax(0,1fr)_5rem_auto]"
              >
                <Text
                  label={"Component " + (index + 1)}
                  value={component.name}
                  max={120}
                  change={(name) =>
                    editComponent(index, { ...component, name })
                  }
                />
                <label className="grid gap-1 text-sm font-medium">
                  Quantity {index + 1}
                  <input
                    type="number"
                    min={1}
                    max={999999}
                    className={control}
                    value={component.quantity}
                    onChange={(event) =>
                      editComponent(index, {
                        ...component,
                        quantity: Number(event.target.value),
                      })
                    }
                  />
                </label>
                <button
                  type="button"
                  className={secondary}
                  onClick={() =>
                    change({
                      components: draft.components.filter(
                        (_, i) => i !== index,
                      ),
                    })
                  }
                >
                  Remove {index + 1}
                </button>
              </div>
            ))}
            <button
              type="button"
              className={secondary}
              onClick={() =>
                change({
                  components: [...draft.components, { name: "", quantity: 1 }],
                })
              }
            >
              Add component
            </button>
          </fieldset>
        )}
        {error && (
          <p role="alert" className="text-sm font-semibold text-red-800">
            {error}
          </p>
        )}
        <button className={primary}>Save preview product</button>
      </form>
    </Dialog>
  );
}

export default function Inventory({
  products,
  pricing,
  today,
  save,
  log,
}: {
  products: Product[];
  pricing: boolean;
  today: string;
  save: (item: Product) => void;
  log: LogAction;
}) {
  const [query, search] = useState("");
  const [type, setType] = useState("");
  const [filter, setFilter] = useState("");
  const [action, open] = useState<{
    kind: "edit" | "adjust" | "archive";
    product?: Product;
  }>();
  const [delta, setDelta] = useState("");
  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState("");
  const status = (item: Product) =>
    availability({ ...item, stock: productQuantity(item, products) });
  const rows = products.filter(
    (item) =>
      (!type || item.kind === type) &&
      (!filter || status(item) === filter) &&
      (item.name + " " + item.sku)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const low = products.filter((item) =>
    ["Low stock", "Out of stock"].includes(status(item)),
  ).length;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p role="status" className={caption}>
          {low} stock alerts · {rows.length} listings
        </p>
        <button className={primary} onClick={() => open({ kind: "edit" })}>
          <PackagePlus size={16} aria-hidden /> Create product
        </button>
      </div>
      <div className={panel + " grid gap-3 sm:grid-cols-3"}>
        <Text label="Search inventory" value={query} change={search} />
        <Select
          label="Product type"
          value={type}
          onChange={setType}
          options={productTypes}
          all="All product types"
        />
        <Select
          label="Availability"
          value={filter}
          onChange={setFilter}
          options={[
            "Draft",
            "In stock",
            "Low stock",
            "Out of stock",
            "Archived",
          ]}
          all="All availability"
        />
      </div>
      {rows.length ? (
        <ul className="grid gap-3 xl:grid-cols-2">
          {rows.map((item) => (
            <li key={item.sku} className={panel + " min-w-0 space-y-3"}>
              <div className="flex items-start gap-3">
                {item.images[0] && (
                  <Image
                    alt=""
                    src={asset("images", item.images[0])}
                    width={88}
                    height={64}
                    className="h-16 w-20 shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="min-w-0">
                  <p className={caption}>
                    {item.sku} · {item.kind}
                  </p>
                  <h2 className={heading + " break-words"}>{item.name}</h2>
                  <p className={caption}>
                    {money(item.price)} · {productQuantity(item, products)}{" "}
                    available · <strong>{status(item)}</strong>
                  </p>
                </div>
              </div>
              <p className={caption + " break-words"}>{item.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.state !== "Archived" && (
                  <>
                    <button
                      className={secondary}
                      onClick={() => open({ kind: "edit", product: item })}
                    >
                      Edit product
                    </button>
                    <button
                      className={secondary}
                      onClick={() => {
                        setDelta("");
                        setReason("");
                        setFeedback("");
                        open({ kind: "adjust", product: item });
                      }}
                    >
                      Adjust stock
                    </button>
                    <button
                      className={secondary}
                      onClick={() => {
                        setReason("");
                        open({ kind: "archive", product: item });
                      }}
                    >
                      Archive product
                    </button>
                  </>
                )}
              </div>
              <details className="rounded-lg border border-brand-primary/15 p-3">
                <summary className="cursor-pointer text-sm font-semibold">
                  Contents and inventory history
                </summary>
                <p className={caption + " mt-2"}>
                  Configured stock {item.stock} · Low-stock threshold{" "}
                  {item.threshold}
                </p>
                {item.kind === "Course-and-kit bundle" && (
                  <p className={caption}>
                    Includes{" "}
                    {item.kitSkus
                      .map(
                        (sku) =>
                          products.find((entry) => entry.sku === sku)?.name ??
                          sku,
                      )
                      .join(", ")}
                  </p>
                )}
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {item.components.map((component, i) => (
                    <li key={i}>
                      {component.name} × {component.quantity}
                    </li>
                  ))}
                  {item.courses.map((id) => (
                    <li key={id}>
                      {courses.find((course) => course.id === id)?.title ?? id}
                    </li>
                  ))}
                </ul>
                {item.images.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.images.slice(1).map((image) => (
                      <Image
                        key={image}
                        src={asset("images", image)}
                        alt=""
                        width={88}
                        height={64}
                        className="h-16 w-20 rounded-lg object-cover"
                      />
                    ))}
                  </div>
                )}
                <h3 className="mt-3 text-sm font-semibold">
                  Stock adjustments
                </h3>
                {item.history.length ? (
                  <ul className="mt-1 space-y-1">
                    {[...item.history].reverse().map((row, i) => (
                      <li key={i} className={caption + " break-words"}>
                        {prettyDate(row.at)} · {row.delta > 0 ? "+" : ""}
                        {row.delta} · {row.total} on hand · {row.reason}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={caption}>No adjustments recorded.</p>
                )}
              </details>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No products match these filters.</Empty>
      )}
      {action?.kind === "edit" && (
        <ProductEditor
          item={action.product}
          close={() => open(undefined)}
          products={products}
          pricing={pricing}
          today={today}
          save={(product) => {
            save(product);
            log(
              action.product ? "Product updated" : "Product created",
              product.sku,
            );
          }}
        />
      )}
      {action?.product && action.kind !== "edit" && (
        <Dialog
          title={action.kind === "adjust" ? "Adjust stock" : "Archive product"}
          close={() => open(undefined)}
        >
          <div className="space-y-3">
            <p className={caption}>
              {action.product.name} · {action.product.stock} units
            </p>
            {action.kind === "adjust" && (
              <Text
                label="Unit adjustment"
                value={delta}
                change={setDelta}
                max={8}
              />
            )}
            <Text
              label="Reason"
              value={reason}
              lines={2}
              change={setReason}
              max={240}
            />
            {action.kind === "adjust" && feedback && (
              <p className="text-sm text-red-800" role="alert">
                {feedback}
              </p>
            )}
            <button
              className={primary}
              disabled={
                !reason.trim() || (action.kind === "adjust" && !delta.trim())
              }
              onClick={() => {
                if (!action.product) return;
                const next =
                  action.kind === "adjust"
                    ? adjustStock(
                        action.product,
                        Number(delta),
                        reason,
                        new Date().toISOString(),
                      )
                    : {
                        ...action.product,
                        state: "Archived" as const,
                        updated: today,
                      };
                if (!next) {
                  setFeedback(
                    "Enter a non-zero whole adjustment that keeps stock at zero or higher.",
                  );
                  return;
                }
                save(next);
                log(
                  action.kind === "adjust"
                    ? "Stock adjusted"
                    : "Product archived",
                  next.sku,
                  reason,
                );
                open(undefined);
              }}
            >
              Confirm {action.kind === "adjust" ? "adjustment" : "archive"}
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
