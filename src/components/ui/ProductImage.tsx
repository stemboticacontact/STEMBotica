"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
export default function ProductImage(props: ImageProps) {
  const [failed, setFailed] = useState<ImageProps["src"]>();
  if (failed === props.src)
    return (
      <span
        role="img"
        aria-label={props.alt ? props.alt + " (image unavailable)" : "Image unavailable"}
        className={"grid place-items-center bg-brand-primary-light text-brand-green " + props.className}
      >
        <ImageOff size={24} aria-hidden />
      </span>
    );
  return <Image {...props} alt={props.alt} onError={() => setFailed(props.src)} />;
}
