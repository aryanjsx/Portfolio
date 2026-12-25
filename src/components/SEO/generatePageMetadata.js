const BASE_URL = "https://aryankr.in";
const DEFAULT_IMAGE = {
  url: `${BASE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Aryan Kumar — Data Engineer",
};

const GLOBAL_TITLE =
  "Aryan Kumar | AWS Data Engineer | PySpark | SQL";
const GLOBAL_DESCRIPTION =
  "Official portfolio of Aryan Kumar, AWS Data Engineer specializing in PySpark, SQL, ETL/ELT, data lakes, and Amazon Redshift.";

export function generatePageMetadata({
  title,
  description,
  image,
  path = "/",
  keywords,
} = {}) {
  const siteTitle = title || GLOBAL_TITLE;
  const siteDescription = description || GLOBAL_DESCRIPTION;
  const siteUrl =
    path === "/" || path === ""
      ? BASE_URL
      : `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const defaultKeywords =
    "aryanjsx, aryan kumar data engineer, aws data engineer, pyspark, python, sql, aws glue, amazon redshift, amazon athena, data lake";
  const siteKeywords = keywords || defaultKeywords;

  return {
    title: siteTitle,
    description: siteDescription,
    keywords: siteKeywords,
    authors: [{ name: "Aryan Kumar" }],
    robots: "index, follow",
    alternates: { canonical: siteUrl },
    openGraph: {
      type: "website",
      url: siteUrl,
      title: siteTitle,
      description: siteDescription,
      images: [image || DEFAULT_IMAGE],
      siteName: "Aryan Kumar (aryanjsx)",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
      images: [image || DEFAULT_IMAGE],
      creator: "@aryanjsx",
      site: "@aryanjsx",
    },
  };
}
