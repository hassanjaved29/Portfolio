"use client";

import { useEffect, useState } from "react";

// Shows the image only if the file really exists in /public.
// If it is missing (or broken), it shows the `fallback` instead of a broken icon.
export default function SafeImage({ src, alt, fallback }) {
  const [status, setStatus] = useState("loading"); // "loading" | "ok" | "failed"

  useEffect(() => {
    setStatus("loading");
    const test = new window.Image();
    test.onload = () => setStatus("ok");
    test.onerror = () => setStatus("failed");
    test.src = src;
  }, [src]);

  if (status !== "ok") return fallback;

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} />;
}
