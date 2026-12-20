"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { gallery as images, imagePath } from "./content";
const control =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-white text-brand-primary hover:bg-brand-primary-light focus-visible:outline-white";
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }
  function move(step: number) {
    setIndex((i) => (i + step + images.length) % images.length);
  }
  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#ab4209]">
            STEMBotica in Action
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">Learning Beyond Textbooks</h2>
        </div>
        <button
          onClick={() => open(0)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm font-semibold hover:bg-brand-primary-light"
        >
          <Expand size={16} aria-hidden />
          View Gallery
        </button>
      </div>
      <div
        className={
          images.length >= 3
            ? "grid grid-cols-2 gap-3 sm:grid-cols-[1.6fr_1fr] sm:grid-rows-2 sm:gap-5"
            : "grid gap-4 sm:grid-flow-col"
        }
      >
        {images.slice(0, 3).map(({ file, alt }, i) => (
          <button
            key={file}
            onClick={() => open(i)}
            className={
              "relative cursor-zoom-in overflow-hidden rounded-2xl bg-brand-primary-light " +
              (images.length >= 3
                ? i === 0
                  ? "col-span-2 aspect-[3/2] sm:col-span-1 sm:row-span-2 sm:aspect-auto sm:min-h-[clamp(320px,33vw,460px)]"
                  : "aspect-[4/3] sm:aspect-auto"
                : "aspect-video")
            }
          >
            <Image
              fill
              src={imagePath(file)}
              alt={alt}
              sizes={i ? "(min-width: 1200px) 480px, 46vw" : "(min-width: 768px) 60vw, 94vw"}
              className={i === 1 ? "object-cover object-[center_69%]" : "object-cover"}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="STEMBotica gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        className="m-auto w-[min(94vw,65rem)] rounded-2xl bg-brand-primary-dark p-3 text-white backdrop:bg-black/80"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <p aria-live="polite" className="px-2 text-sm">
            {index + 1} / {images.length} · {images[index].alt}
          </p>
          <button
            aria-label="Close gallery"
            className={control + " shrink-0"}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="relative h-[min(62dvh,42rem)]">
          <Image
            fill
            src={imagePath(images[index].file)}
            alt={images[index].alt}
            sizes="95vw"
            className="object-contain"
          />
        </div>
        {images.length > 1 && (
          <div className="mt-2 flex justify-center gap-5">
            <button aria-label="Previous image" className={control} onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Next image" className={control} onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
