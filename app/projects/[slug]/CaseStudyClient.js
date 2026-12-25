"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../../../src/components/layout/PageShell";
import PageHero from "../../../src/components/layout/PageHero";
import Section from "../../../src/components/ui/Section";
import ImpactStats from "../../../src/components/ui/ImpactStats";
import { getProjectBySlug, projects } from "../../../src/data/projects";

function Bullets({ items }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Figure({ src, alt }) {
  return (
    <a className="figure" href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt} (opens full size)`}>
      <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 760px) 100vw, 720px" />
    </a>
  );
}

function BackLink() {
  return (
    <Link href="/projects" className="back-link">
      <FaArrowLeft aria-hidden="true" /> Projects
    </Link>
  );
}

export default function CaseStudyClient({ slug }) {
  const p = getProjectBySlug(slug);

  if (!p) return null;

  const index = projects.data.findIndex((item) => item.id === p.id);
  const next = projects.data[(index + 1) % projects.data.length];
  const live = p.liveUrl || p.url;
  const source = p.githubUrl || p.repo;

  return (
    <PageShell>
      <BackLink />
      <PageHero title={p.name} subtitle={p.description}>
        <div className="link-row">
          {p.category && <span className="muted">{p.category}</span>}
          {live && (
            <a className="arrow-link" href={live} target="_blank" rel="noopener noreferrer">
              Live <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          )}
          {source && (
            <a className="arrow-link" href={source} target="_blank" rel="noopener noreferrer">
              Source <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          )}
        </div>
        <ImpactStats items={p.impact} />
      </PageHero>

      {(p.problem || p.solution) && (
        <Section id="cs-overview" title="Overview">
          <div className="prose">
            {p.problem && (
              <>
                <h3>Problem</h3>
                <p>{p.problem}</p>
              </>
            )}
            {p.solution && (
              <>
                <h3>Solution</h3>
                <p>{p.solution}</p>
              </>
            )}
          </div>
        </Section>
      )}

      {p.pipeline?.length > 0 && (
        <Section id="cs-flow" title="Data flow">
          <ol className="flow">
            {p.pipeline.map((stage) => (
              <li key={stage.label}>
                <span className="flow__label">{stage.label}</span>
                <span className="flow__detail">{stage.detail}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {p.architectureDiagram && (
        <Section id="cs-architecture" title="Architecture">
          <Figure src={p.architectureDiagram} alt={`${p.name} architecture diagram`} />
          <p className="figure-caption">Click the diagram to open it full size.</p>
        </Section>
      )}

      {p.features?.length > 0 && (
        <Section id="cs-features" title="Features">
          <Bullets items={p.features} />
        </Section>
      )}

      {p.technicalDecisions?.length > 0 && (
        <Section id="cs-decisions" title="Technical decisions">
          <Bullets items={p.technicalDecisions} />
        </Section>
      )}

      {p.challenges?.length > 0 && (
        <Section id="cs-challenges" title="Challenges">
          <Bullets items={p.challenges} />
        </Section>
      )}

      {p.outcomes?.length > 0 && (
        <Section id="cs-outcomes" title="Outcomes">
          <Bullets items={p.outcomes} />
        </Section>
      )}

      {p.techStack?.length > 0 && (
        <Section id="cs-stack" title="Stack">
          <p className="muted">{p.techStack.join(" · ")}</p>
        </Section>
      )}

      {p.screenshots?.length > 0 && (
        <Section id="cs-screens" title="Screens">
          <div className="figures">
            {p.screenshots.map((src, i) => (
              <Figure key={src} src={src} alt={`${p.name} screenshot ${i + 1}`} />
            ))}
          </div>
        </Section>
      )}

      {next && next.id !== p.id && (
        <Link href={`/projects/${next.id}`} className="next-link">
          <span className="muted">Next project</span>
          <span className="next-link__name">
            {next.name} <FaArrowRight aria-hidden="true" />
          </span>
        </Link>
      )}
    </PageShell>
  );
}
