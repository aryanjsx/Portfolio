import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import PageShell from "../src/components/layout/PageShell";
import PageHero from "../src/components/layout/PageHero";

export const metadata = {
  title: "Page not found | Aryan Kumar",
  robots: { index: false },
};

const SUGGESTIONS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <PageShell>
      <p className="status-code">404 · record not found</p>
      <PageHero
        title="This page never landed"
        subtitle="The link may be broken, or the page was moved during a migration. Nothing is lost upstream, try one of these instead."
      >
        <div className="link-row">
          {SUGGESTIONS.map((item) => (
            <Link key={item.href} href={item.href} className="arrow-link">
              {item.label} <FaArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </PageHero>
    </PageShell>
  );
}
