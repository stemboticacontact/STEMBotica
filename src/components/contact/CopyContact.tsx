"use client";
import { useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyContact({ label, value }: { label: string; value: string }) {
  const [status, setStatus] = useState("");
  const field = useRef<HTMLInputElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Select Copy on your device.");
      requestAnimationFrame(() => {
        field.current?.focus();
        field.current?.select();
      });
    }
  }
  return (
    <div className="shrink-0">
      <button
        type="button"
        aria-label={"Copy " + label}
        onClick={copy}
        className="grid size-11 place-items-center rounded-xl hover:bg-white"
      >
        {status === "Copied" ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
      </button>
      <span role="status" className="block text-xs">
        {status === "Copied" ? status : ""}
      </span>
      {status && status !== "Copied" && (
        <div className="absolute inset-x-0 top-full z-10 rounded-xl bg-white p-2 shadow-md">
          <p role="status">{status}</p>
          <input
            ref={field}
            aria-label={label + " to copy"}
            className="w-full"
            readOnly
            value={value}
            onBlur={() => setStatus("")}
          />
        </div>
      )}
    </div>
  );
}
