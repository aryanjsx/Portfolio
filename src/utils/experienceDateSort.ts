const MONTH_TO_NUM: Record<string, string> = {
  jan: "01", january: "01",
  feb: "02", february: "02",
  mar: "03", march: "03",
  apr: "04", april: "04",
  may: "05",
  jun: "06", june: "06",
  jul: "07", july: "07",
  aug: "08", august: "08",
  sep: "09", sept: "09", september: "09",
  oct: "10", october: "10",
  nov: "11", november: "11",
  dec: "12", december: "12",
};

interface ExperienceEntry {
  startDate?: string | null;
}

interface ExperienceSectionLike {
  experiences: ExperienceEntry[];
}

export function formatDuration(startDate: string, endDate: string | null, now: Date = new Date()): string {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : now;

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (months === 0 && years === 0) return "< 1 mo";

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}

export function getEarliestStartDate(sections: ExperienceSectionLike[]): string | null {
  const allDates = sections
    .flatMap((s) => s.experiences)
    .map((e) => e.startDate)
    .filter((d): d is string => Boolean(d));
  if (allDates.length === 0) return null;
  return [...allDates].sort()[0];
}

export function getYearsOfExperience(sections: ExperienceSectionLike[], now: Date = new Date()): number {
  const earliestDate = getEarliestStartDate(sections);
  if (!earliestDate) return 0;
  const earliest = new Date(earliestDate);
  const years = (now.getTime() - earliest.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  return Math.floor(years);
}

export function getEndDateSortKey(duration: string | null | undefined): string {
  if (!duration || typeof duration !== "string") return "0000-00";
  const parts = duration.split(/\s*-\s*/).map((s) => s.trim());
  const endPart = parts[parts.length - 1];
  if (!endPart) return "0000-00";
  if (/present/i.test(endPart)) return "9999-12";
  const match = endPart.match(/^([a-z]+)\s*(\d{4})$/i);
  if (match) {
    const month = MONTH_TO_NUM[match[1].toLowerCase()] || "01";
    return `${match[2]}-${month}`;
  }
  return "0000-00";
}
