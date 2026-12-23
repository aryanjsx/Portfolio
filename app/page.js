import { generatePageMetadata } from "../src/components/SEO/generatePageMetadata";
import HomeClient from "./HomeClient";

export const metadata = generatePageMetadata({
  path: "/",
  title: "Aryan Kumar | Data Engineer",
  description:
    "Official portfolio of Aryan Kumar, AWS Data Engineer specializing in PySpark, SQL, ETL/ELT, data lakes, and Amazon Redshift.",
  keywords:
    "aryanjsx, aryan kumar developer, aryanjsx github, aryanjsx portfolio, aryan kumar devops engineer, aryan kumar software engineer, full stack developer, aryan kumar azure, aryanjsx npm, aryan kumar open source",
});

export default function HomePage() {
  return <HomeClient />;
}
