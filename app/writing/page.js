import { generatePageMetadata } from "../../src/components/SEO/generatePageMetadata";
import WritingClient from "./WritingClient";

export const metadata = generatePageMetadata({
  title: "Writing | Aryan Kumar, Data Engineer",
  description:
    "Articles by Aryan Kumar on data engineering, AWS, PySpark, ETL pipelines and the tools built along the way.",
  path: "/writing",
  keywords:
    "aryanjsx, aryan kumar, aryan kumar blog, data engineering articles, aws glue, pyspark, etl, medium",
});

export default function WritingPage() {
  return <WritingClient />;
}
