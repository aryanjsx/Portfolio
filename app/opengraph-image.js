import { renderOgCard } from "../src/components/SEO/ogCard";

export const alt = "Aryan Kumar — Data Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "Data Engineer",
    title: "Aryan Kumar",
    description: "AWS data pipelines with PySpark, Glue, Redshift and Athena: raw feeds in, query-ready datasets out.",
  });
}
