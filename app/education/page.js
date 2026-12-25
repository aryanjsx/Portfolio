import { generatePageMetadata } from "../../src/components/SEO/generatePageMetadata";
import EducationClient from "./EducationClient";

export const metadata = generatePageMetadata({
  title: "Education | Aryan Kumar, Data Engineer",
  path: "/education",
  keywords:
    "aryanjsx, aryan kumar, aryan kumar data engineer, education, certifications, azure certified, b.tech information technology",
});

export default function EducationPage() {
  return <EducationClient />;
}
