"use client";

import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { greeting } from "../../data/greeting";
import { experience } from "../../data/experience";
import { socialMediaLinks } from "../../data/socialMedia";
import { useCareerUptime } from "../../hooks/useExperience";
import { getEarliestStartDate } from "../../utils/experienceDateSort";
import DataFlow from "./DataFlow";

const current = experience.sections[0]?.experiences[0];
const careerStart = getEarliestStartDate(experience.sections);
const careerStartLabel = careerStart
  ? new Date(careerStart).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
  : null;

const LINKS = [
  { label: "Resume", href: greeting.resumeLink },
  { label: "GitHub", href: socialMediaLinks.github },
  { label: "LinkedIn", href: socialMediaLinks.linkedin },
  { label: "Medium", href: socialMediaLinks.medium },
];

export default function Intro() {
  const uptime = useCareerUptime();

  return (
    <header className="intro">
      <h1 className="intro__name">{greeting.full_name}</h1>
      <p className="intro__role">
        Data Engineer{current ? ` at ${current.company}` : ""} · {greeting.location}
      </p>

      <p className="intro__lead">{greeting.headline}</p>
      <p className="intro__bio">{greeting.subTitle}</p>
      {careerStartLabel && (
        <p className="intro__bio">
          Building production data pipelines {uptime ? "for" : "since"}{" "}
          <span className="live">{uptime || careerStartLabel}</span> and counting.
        </p>
      )}

      <div className="intro__links link-row">
        <a className="link" href={`mailto:${greeting.mail}`}>
          {greeting.mail}
        </a>
        {LINKS.map((link) => (
          <a key={link.label} className="arrow-link" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label} <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        ))}
      </div>

      <DataFlow />
    </header>
  );
}
