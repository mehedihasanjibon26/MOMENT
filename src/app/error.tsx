"use client";

export default function ErrorPage({ reset }: { reset: () => void }) { return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#111217", color: "#f4f1ea" }}><button onClick={reset}>Reload moment</button></main>; }
