import { experience } from "../data/experience";

const SITE_URL = "https://aryankr.in";

const currentRoles = experience.sections
  .flatMap((section) => section.experiences)
  .filter((role) => !role.endDate);

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Aryan Kumar",
  alternateName: ["aryanjsx", "AryanJSX", "Aryan Kumar", "Aryan Kumar Developer", "ARYAN KUMAR", "aryan kumar", "aryan kumar developer"],
  url: SITE_URL,
  identifier: "aryanjsx",
  jobTitle: "Data Engineer",
  description:
    "Data Engineer specializing in AWS, Python, PySpark, SQL, ETL/ELT pipelines, data lakes, and Amazon Redshift.",
  knowsAbout: [
    "AWS",
    "Data Engineering",
    "ETL",
    "ELT",
    "Apache Spark",
    "PySpark",
    "SQL",
    "Python",
    "Amazon S3",
    "AWS Glue",
    "Amazon Redshift",
    "Amazon Athena",
    "Kinesis",
    "Data Modelling",
  ],
  sameAs: [
    "https://github.com/aryanjsx",
    "https://www.linkedin.com/in/aryanjsx",
    "https://x.com/aryanjsx",
    "https://aryanjsx.medium.com",
    "https://medium.com/@aryanjsx",
    "https://dev.to/aryanjsx",
    "https://www.npmjs.com/~aryanjsx",
    "https://app.daily.dev/aryanjsx",
    "https://instagram.com/aryanjsx",
    "https://facebook.com/aryanjsx",
    "https://pinterest.com/aryanjsx",
    "https://leetcode.com/u/aryanjsx",
    "https://www.hackerrank.com/profile/aryanjsx",
    "https://hub.docker.com/u/aryanjsx",
    "https://pypi.org/user/aryanjsx/",
  ],
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/profile.webp`,
    contentUrl: `${SITE_URL}/images/profile.webp`,
    width: 480,
    height: 480,
  },
  email: "mailto:me@aryankr.in",
  worksFor: currentRoles.map((role) => ({
    "@type": "Organization",
    name: role.company,
    url: role.company_url,
  })),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bengal Institute of Technology",
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Aryan Kumar — Portfolio",
  alternateName: [
    "aryanjsx portfolio",
    "Aryan Kumar Portfolio",
    "AryanJSX Portfolio",
  ],
  url: SITE_URL,
  description:
    "Official portfolio of Aryan Kumar, AWS Data Engineer specializing in PySpark, SQL, ETL/ELT, data lakes, and Amazon Redshift.",
  publisher: { "@id": `${SITE_URL}/#person` },
  author: { "@id": `${SITE_URL}/#person` },
  inLanguage: "en-US",
};

export function projectSchema(project) {
  const url = `${SITE_URL}/projects/${project.id}`;
  const links = [project.liveUrl || project.url, project.githubUrl || project.repo].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: project.name,
    headline: `${project.name} — Case Study`,
    description: project.description || project.shortDescription,
    url,
    genre: project.category,
    keywords: project.techStack?.join(", "),
    author: { "@id": `${SITE_URL}/#person` },
    ...(links.length > 0 && { sameAs: links }),
  };
}

export function toJsonLd(schema) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: new Date().toISOString().split("T")[0],
  mainEntity: { "@id": `${SITE_URL}/#person` },
  url: SITE_URL,
};

