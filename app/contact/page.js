import { generatePageMetadata } from "../../src/components/SEO/generatePageMetadata";
import ContactClient from "./ContactClient";

export const metadata = generatePageMetadata({
  title: "Contact | Aryan Kumar, Data Engineer",
  path: "/contact",
  keywords:
    "aryanjsx, aryan kumar, contact aryan kumar, hire data engineer, aws data engineer, pyspark developer",
});

export default function ContactPage() {
  return <ContactClient />;
}
