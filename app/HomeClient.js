"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import PageShell from "../src/components/layout/PageShell";
import Section from "../src/components/ui/Section";
import Intro from "../src/components/sections/Intro";
import ExperienceList from "../src/components/sections/ExperienceList";
import ProjectList from "../src/components/sections/ProjectList";
import StackList from "../src/components/sections/StackList";
import BlogPosts from "../src/components/blog/BlogPosts";
import BrandSEO from "../src/components/BrandSEO";
import { projects } from "../src/data/projects";
import { profilePageSchema, toJsonLd } from "../src/utils/structuredData";

function MoreLink({ href, children }) {
  return (
    <Link href={href} className="arrow-link">
      {children} <FaArrowRight aria-hidden="true" />
    </Link>
  );
}

export default function HomeClient() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(profilePageSchema) }}
      />
      <Intro />

      <Section id="experience-title" title="Experience" more={<MoreLink href="/experience">Full experience</MoreLink>}>
        <ExperienceList />
      </Section>

      <Section id="projects-title" title="Projects" more={<MoreLink href="/projects">All projects</MoreLink>}>
        <ProjectList items={projects.data.slice(0, 3)} />
      </Section>

      <Section id="stack-title" title="Stack">
        <StackList />
      </Section>

      <Section id="writing-title" title="Writing" more={<MoreLink href="/writing">All writing</MoreLink>}>
        <BlogPosts limit={3} />
      </Section>

      <BrandSEO />
    </PageShell>
  );
}
