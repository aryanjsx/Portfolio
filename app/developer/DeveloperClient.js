"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import PageShell from "../../src/components/layout/PageShell";
import PageHero from "../../src/components/layout/PageHero";
import Section from "../../src/components/ui/Section";
import CurrentlyBuilding from "../../src/components/developer/CurrentlyBuilding";

function Loading({ label }) {
  return <p className="state">{label}</p>;
}

const GithubActivity = dynamic(() => import("../../src/components/developer/GithubActivity"), {
  loading: () => <Loading label="Loading GitHub activity…" />,
});
const NpmStats = dynamic(() => import("../../src/components/developer/NpmStats"), {
  loading: () => <Loading label="Loading packages…" />,
});
const BlogPosts = dynamic(() => import("../../src/components/blog/BlogPosts"), {
  loading: () => <Loading label="Loading articles…" />,
});

export default function DeveloperClient() {
  return (
    <PageShell>
      <PageHero
        title="Open source"
        subtitle="Live data from GitHub, npm, PyPI and Medium: repositories, published packages, writing, and what I am building right now."
      />
      <Section id="gh-title" title="GitHub">
        <GithubActivity />
      </Section>
      <Section id="pkg-title" title="Packages">
        <NpmStats />
      </Section>
      <Section
        id="blog-title"
        title="Writing"
        more={
          <Link href="/writing" className="arrow-link">
            All writing <FaArrowRight aria-hidden="true" />
          </Link>
        }
      >
        <BlogPosts />
      </Section>
      <Section id="building-title" title="Currently building">
        <CurrentlyBuilding />
      </Section>
    </PageShell>
  );
}
