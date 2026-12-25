import { renderOgCard } from "../../../src/components/SEO/ogCard";
import { getAllProjectSlugs, getProjectBySlug } from "../../../src/data/projects";

export const alt = "Project case study by Aryan Kumar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return renderOgCard({
    eyebrow: project ? `${project.category} · Case study` : "Case study",
    title: project ? project.name : "Aryan Kumar",
    description: project ? project.shortDescription : undefined,
  });
}
