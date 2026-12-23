const BASE_URL = "https://aryankr.in";
const DEFAULT_IMAGE = `${BASE_URL}/seo/og-image.svg`;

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
  const siteImage = image || DEFAULT_IMAGE;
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
      images: [
        {
          url: siteImage,
          width: 1200,
          height: 630,
          type: "image/svg+xml",
          alt: "Aryan Kumar — AWS Data Engineer",
        },
      ],
      siteName: "Aryan Kumar (aryanjsx)",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
      images: [siteImage],
      creator: "@aryanjsx",
      site: "@aryanjsx",
    },
  };
}
