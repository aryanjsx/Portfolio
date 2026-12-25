"use client";

import PageShell from "../../src/components/layout/PageShell";
import PageHero from "../../src/components/layout/PageHero";
import Section from "../../src/components/ui/Section";
import ExperienceList from "../../src/components/sections/ExperienceList";
import StackList from "../../src/components/sections/StackList";
import { experience } from "../../src/data/experience";
import { useCareerUptime, useYearsOfExperience } from "../../src/hooks/useExperience";

export default function ExperienceClient() {
  const years = useYearsOfExperience();
  const uptime = useCareerUptime();

  return (
    <PageShell>
      <PageHero title={experience.title} subtitle={experience.description}>
        {uptime && (
          <p className="muted">
            <span className="live">{years}+ years</span> in data engineering ({uptime}).
          </p>
        )}
      </PageHero>

      <Section id="roles-title" title="Roles">
        <ExperienceList detailed />
      </Section>

      <Section id="stack-title" title="Stack">
        <StackList />
      </Section>
    </PageShell>
  );
}
