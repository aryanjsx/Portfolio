import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug } from "../../../src/data/projects";
import { generatePageMetadata } from "../../../src/components/SEO/generatePageMetadata";
import { projectSchema, toJsonLd } from "../../../src/utils/structuredData";
import CaseStudyClient from "./CaseStudyClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return generatePageMetadata({
    title: `${project.name} — Case Study | Aryan Kumar`,
    description: project.shortDescription || project.description,
    path: `/projects/${project.id}`,
    keywords: `${project.name}, ${project.techStack ? project.techStack.join(", ") : ""}, aryanjsx, aryan kumar, case study, aryanjsx projects`,
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(projectSchema(project)) }} />
      <CaseStudyClient slug={slug} />
    </>
  );
}
