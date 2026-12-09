"use client";

import { useEffect, useState } from "react";

type ApiStatus = "checking" | "connected" | "unavailable";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";

export default function Home() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiBaseUrl}/health/`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`API responded with status ${response.status}`);
        }
        return response.json();
      })
      .then(() => setApiStatus("connected"))
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setApiStatus("unavailable");
      });

    return () => controller.abort();
  }, []);

  const statusText = {
    checking: "Checking API connection...",
    connected: "API connected",
    unavailable: "API unavailable - start the backend to connect",
  }[apiStatus];

  return (
    <main className="page">
      <section className="hero" aria-labelledby="page-title">
        <img className="logo" src="/USERHUB.svg" alt="USERHUB" />
        <p className="eyebrow">Practical learning. Real-world skills.</p>
        <h1 id="page-title">Welcome to USERHUB</h1>
        <p className="intro">
          A place for students to learn, practise, build projects, and get
          support from their teachers and coaches.
        </p>
        <p className="status" role="status">
          {statusText}
        </p>
      </section>
    </main>
  );
}
