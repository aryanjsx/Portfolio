"use client";

import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../../src/components/layout/PageShell";
import PageHero from "../../src/components/layout/PageHero";
import Section from "../../src/components/ui/Section";
import ProjectList from "../../src/components/sections/ProjectList";
import { projectsHeader, projects, npmPackages } from "../../src/data/projects";

const categories = [...new Set(projects.data.map((p) => p.category).filter(Boolean))];

function getRegistryUrl(pkg) {
  if (pkg.registryUrl) return pkg.registryUrl;
  const name = pkg.installCommand.replace(/^npm i\s+/, "");
  return `https://www.npmjs.com/package/${name}`;
}

function toId(label) {
  return `cat-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function ProjectsClient() {
  return (
    <PageShell>
      <PageHero title="Projects" subtitle={projectsHeader.description} />

      {categories.map((category) => (
        <Section key={category} id={toId(category)} title={category}>
          <ProjectList items={projects.data.filter((p) => p.category === category)} showTech />
        </Section>
      ))}

      {npmPackages.enabled && npmPackages.data?.length > 0 && (
        <Section id="packages-title" title={npmPackages.title}>
          <div className="entries">
            {npmPackages.data.map((pkg) => (
              <article key={pkg.name} className="entry">
                <div className="entry__head">
                  <h3 className="entry__title">{pkg.name}</h3>
                  <span className="entry__meta">
                    {pkg.type === "pypi" ? "PyPI" : "npm"} · v{pkg.version}
                  </span>
                </div>
                <p className="entry__body">{pkg.description}</p>
                <p className="entry__tech">
                  <code>{pkg.installCommand}</code>
                </p>
                <div className="entry__links link-row">
                  <a className="arrow-link" href={getRegistryUrl(pkg)} target="_blank" rel="noopener noreferrer">
                    Registry <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>
                  {pkg.repository && (
                    <a className="arrow-link" href={pkg.repository} target="_blank" rel="noopener noreferrer">
                      Source <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}
    </PageShell>
  );
}
