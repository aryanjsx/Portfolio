import { generatePageMetadata } from "../../src/components/SEO/generatePageMetadata";
import ProjectsClient from "./ProjectsClient";

export const metadata = generatePageMetadata({
  title: "Projects | Aryan Kumar, Data Engineer",
  path: "/projects",
  keywords:
    "aryanjsx, aryan kumar, aryan kumar portfolio, data engineering projects, aws data lake project, pyspark projects, aryanjsx projects",
});

export default function ProjectsPage() {
  return <ProjectsClient />;
}
