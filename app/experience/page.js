import { generatePageMetadata } from "../../src/components/SEO/generatePageMetadata";
import ExperienceClient from "./ExperienceClient";

export const metadata = generatePageMetadata({
  title: "Experience | Aryan Kumar, Data Engineer",
  path: "/experience",
  keywords:
    "aryanjsx, aryan kumar, aryan kumar data engineer, data engineer ltimindtree, aws data engineer experience, pyspark, aws glue, amazon redshift",
});

export default function ExperiencePage() {
  return <ExperienceClient />;
}
