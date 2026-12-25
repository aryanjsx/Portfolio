"use client";

import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../../src/components/layout/PageShell";
import PageHero from "../../src/components/layout/PageHero";
import Section from "../../src/components/ui/Section";
import BlogPosts from "../../src/components/blog/BlogPosts";
import { contactPageData } from "../../src/data/contact";

export default function WritingClient() {
  const { blogSection } = contactPageData;

  return (
    <PageShell>
      <PageHero title="Writing" subtitle={blogSection.subtitle}>
        <a className="arrow-link" href={blogSection.link} target="_blank" rel="noopener noreferrer">
          Follow on Medium <FaArrowUpRightFromSquare aria-hidden="true" />
        </a>
      </PageHero>

      <Section id="articles-title" title="Articles">
        <BlogPosts limit={20} />
      </Section>
    </PageShell>
  );
}
