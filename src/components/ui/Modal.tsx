"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({
  label,
  children,
  close,
  style = "m-auto max-w-xl rounded-2xl",
}: {
  label: string;
  children: ReactNode;
  close: () => void;
  style?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className={`w-[94vw] max-h-[92dvh] overflow-y-auto bg-white text-slate-900 shadow-xl ${style}`}
    >
      <div className="p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2 font-bold text-brand-primary">
          {label}
          <button
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-primary-light"
            onClick={close}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
