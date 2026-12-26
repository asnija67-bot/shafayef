"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [iframeSrc, setIframeSrc] = useState("/shafayef-preview.html");

  useEffect(() => {
    const hash = window.location.hash || "";
    if (hash) {
      setIframeSrc(`/shafayef-preview.html${hash}`);
    }
  }, []);

  return (
    <main style={{ margin: 0, padding: 0, width: "100vw", height: "100dvh", overflow: "hidden", background: "#070511" }}>
      <iframe
        src={iframeSrc}
        title="شفايف"
        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        allow="microphone; autoplay; clipboard-write"
      />
    </main>
  );
}
