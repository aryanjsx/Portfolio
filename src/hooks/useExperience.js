import { useSyncExternalStore } from "react";
import { experience } from "../data/experience";
import {
  formatDuration,
  getEarliestStartDate,
  getYearsOfExperience,
} from "../utils/experienceDateSort";

// Experience is derived from the visitor's clock, never the build time, so
// the server snapshot is null and the real value appears after hydration.
const noopSubscribe = () => () => {};

export function useYearsOfExperience() {
  return useSyncExternalStore(
    noopSubscribe,
    () => getYearsOfExperience(experience.sections),
    () => null,
  );
}

export function useCareerUptime() {
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      const earliest = getEarliestStartDate(experience.sections);
      return earliest ? formatDuration(earliest, null) : null;
    },
    () => null,
  );
}

export function useRoleDuration(startDate, endDate) {
  return useSyncExternalStore(
    noopSubscribe,
    () => (startDate ? formatDuration(startDate, endDate) : null),
    () => null,
  );
}
