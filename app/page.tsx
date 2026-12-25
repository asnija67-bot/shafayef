export default function HomePage() {
  return (
    <main style={{ margin: 0, padding: 0, width: "100vw", height: "100dvh", overflow: "hidden", background: "#070511" }}>
      <iframe
        src="/shafayef-preview.html"
        title="شفايف"
        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        allow="microphone; autoplay; clipboard-write"
      />
    </main>
  );
}
