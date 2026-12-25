"use client";

import { useEffect } from "react";
import Link from "next/link";
import PageShell from "../src/components/layout/PageShell";
import PageHero from "../src/components/layout/PageHero";

export default function RouteError({ error, reset }) {
  useEffect(() => {
    console.error("[route error]", error);
  }, [error]);

  return (
    <PageShell>
      <p className="status-code">500 · job failed</p>
      <PageHero
        title="Something broke mid-run"
        subtitle="This page hit an unexpected error. Retrying usually works; if it doesn't, the rest of the site is still up."
      >
        <div className="link-row">
          <button type="button" className="btn btn--inline" onClick={reset}>
            Retry
          </button>
          <Link href="/" className="arrow-link">
            Back home
          </Link>
        </div>
      </PageHero>
    </PageShell>
  );
}
