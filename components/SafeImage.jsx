"use client";

import Image from "next/image";
import { useState } from "react";
import { FALLBACK } from "@/data/products";

// Imagen con respaldo: si la URL falla, muestra un icono de libro en vez de un cuadro roto.
export default function SafeImage({ src, alt, sizes, priority = false, className = "" }) {
  const [err, setErr] = useState(false);
  const [local, setLocal] = useState(false);
  const back = FALLBACK[src];
  const shown = local && back ? back : src;

  if (err || !shown) {
    return (
      <div className="img-fallback" role="img" aria-label={alt}>
        <svg viewBox="0 0 64 64" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 14c12-5 24-5 22 0v38c-2-5-10-5-22 0zM54 14c-12-5-24-5-22 0v38c2-5 10-5 22 0z" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={shown}
      alt={alt}
      fill
      sizes={sizes || "(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"}
      priority={priority}
      className={className}
      unoptimized
      onError={() => (back && !local ? setLocal(true) : setErr(true))}
    />
  );
}
