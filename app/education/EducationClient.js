"use client";

import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../../src/components/layout/PageShell";
import PageHero from "../../src/components/layout/PageHero";
import Section from "../../src/components/ui/Section";
import { degrees, certifications } from "../../src/data/education";

export default function EducationClient() {
  return (
    <PageShell>
      <PageHero
        title="Education"
        subtitle="A B.Tech in Information Technology, plus certifications across cloud administration and Linux systems."
      />

      <Section id="degrees-title" title="Degrees">
        <div className="entries entries--tight">
          {degrees.degrees.map((degree) => (
            <article key={degree.title} className="entry">
              <div className="entry__head">
                <h3 className="entry__title">{degree.subtitle}</h3>
                <span className="entry__meta">{degree.duration}</span>
              </div>
              <p className="entry__sub">
                {[degree.title, ...(degree.descriptions || [])].join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="certs-title" title="Certifications">
        <ul className="channels">
          {certifications.certifications.map((cert) => (
            <li key={cert.title}>
              <a className="channel" href={cert.certificate_link} target="_blank" rel="noopener noreferrer">
                <span className="channel__label">{cert.title}</span>
                <span className="channel__value">
                  {cert.subtitle} <FaArrowUpRightFromSquare aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
