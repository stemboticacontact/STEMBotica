"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({
  label,
  children,
  close,
  style = "m-auto max-w-xl rounded-2xl",
  closeLabel = "Close",
  focusInput = true,
  dismissOnBackdrop = true,
}: {
  label: string;
  children: ReactNode;
  close: () => void;
  style?: string;
  closeLabel?: string;
  focusInput?: boolean;
  dismissOnBackdrop?: boolean;
}) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const backdropPress = useRef(false);
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    if (focusInput) dialog.querySelector<HTMLInputElement>("input:not([disabled])")?.focus();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, [focusInput]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onPointerDown={(event) => {
        backdropPress.current = event.target === ref.current;
      }}
      onClick={(event) => {
        if (dismissOnBackdrop && backdropPress.current && event.target === ref.current)
          close();
      }}
      className={
        "w-[94vw] max-h-[92dvh] overflow-y-auto overscroll-contain border border-brand-primary/15 bg-white text-slate-900 shadow-xl " +
        style
      }
    >
      <div className="p-4 sm:p-6">
        <header className="mb-4 flex items-start justify-between gap-3 border-b border-brand-primary/10 pb-3">
          <h2 id={titleId} className="my-auto text-lg font-bold leading-snug text-brand-primary">
            {label}
          </h2>
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-primary-light text-brand-primary hover:bg-brand-secondary-light"
            onClick={close}
            aria-label={closeLabel}
          >
            <X size={20} aria-hidden />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
