"use client";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images; sizes are set per slot */
import { useEffect, useRef, useState } from "react";
import s from "./Photo.module.css";

type Props = {
  src: string;
  alt: string;
  /** object-position, e.g. "50% 40%" */
  focus?: string;
  /** Phone focal point, if different */
  focusPhone?: string;
  className?: string;
  priority?: boolean;
  /** Tag the photo as a generated stand-in (e.g. team portraits until the real shoot; brand rule 2) */
  standIn?: boolean;
};

/**
 * A photo sized by its slot (the parent sets the ratio).
 * Photos live in /img/ (cropped from assets/generated/ per slot). `standIn` adds a small tag for images
 * that must not pass as real (team portraits until the real shoot). If a file is missing the slot shows
 * a labelled "Photo to come" placeholder instead.
 */
export function Photo({ src, alt, focus = "50% 50%", focusPhone, className, priority, standIn }: Props) {
  const [missing, setMissing] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // An image that failed before hydration has already fired its error event
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <span className={[s.photo, className].filter(Boolean).join(" ")}>
      {missing ? (
        <span className={s.empty} role="img" aria-label={`${alt} (photo to come)`}>
          <span className={s.emptyText}>Photo to come</span>
        </span>
      ) : (
        <img
          ref={img}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setMissing(true)}
          style={{ ["--focus" as string]: focus, ["--focus-phone" as string]: focusPhone ?? focus }}
        />
      )}
      {standIn && !missing ? <span className={s.tag}>Generated stand-in</span> : null}
    </span>
  );
}
