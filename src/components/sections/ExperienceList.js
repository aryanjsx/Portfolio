"use client";

import { experience } from "../../data/experience";
import { useRoleDuration } from "../../hooks/useExperience";
import { getEndDateSortKey } from "../../utils/experienceDateSort";
import ImpactStats from "../ui/ImpactStats";

const roles = experience.sections
  .flatMap((section) => section.experiences.map((role) => ({ ...role, type: section.title })))
  .sort((a, b) => getEndDateSortKey(b.duration).localeCompare(getEndDateSortKey(a.duration)));

function Role({ role, detailed }) {
  const duration = useRoleDuration(role.startDate, role.endDate);

  return (
    <article className="entry">
      <div className="entry__head">
        <h3 className="entry__title">
          {role.title}
          <span className="muted"> · </span>
          <a className="link" href={role.company_url} target="_blank" rel="noopener noreferrer">
            {role.company}
          </a>
        </h3>
        <span className="entry__meta">{role.duration}</span>
      </div>
      <p className="entry__sub">
        {[role.location, role.type].filter(Boolean).join(" · ")}
        {duration && (
          <>
            {" · "}
            <span className="live">{duration}</span>
          </>
        )}
      </p>

      <ImpactStats items={role.impact} />

      {detailed ? (
        <ul className="bullets">
          {role.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        role.highlights[0] && <p className="entry__body">{role.highlights[0]}</p>
      )}

      {detailed && role.tech?.length > 0 && <p className="entry__tech">{role.tech.join(" · ")}</p>}
    </article>
  );
}

export default function ExperienceList({ detailed = false }) {
  return (
    <div className="entries">
      {roles.map((role) => (
        <Role key={`${role.company}-${role.title}-${role.startDate}`} role={role} detailed={detailed} />
      ))}
    </div>
  );
}
