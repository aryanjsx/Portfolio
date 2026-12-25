import {
  formatDuration,
  getEarliestStartDate,
  getEndDateSortKey,
  getYearsOfExperience,
} from "../experienceDateSort";
import { experience } from "../../data/experience";

const sections = [
  {
    experiences: [{ startDate: "2024-08-01" }, { startDate: "2022-01-15" }, { startDate: null }],
  },
];

describe("getYearsOfExperience", () => {
  it("grows with the current date instead of being hard-coded", () => {
    expect(getYearsOfExperience(sections, new Date("2023-01-14"))).toBe(0);
    expect(getYearsOfExperience(sections, new Date("2023-01-16"))).toBe(1);
    expect(getYearsOfExperience(sections, new Date("2027-06-01"))).toBe(5);
  });

  it("returns 0 when no start dates exist", () => {
    expect(getYearsOfExperience([{ experiences: [] }])).toBe(0);
  });

  it("derives a value from the real experience data", () => {
    const earliest = getEarliestStartDate(experience.sections);
    expect(earliest).toBe("2024-08-01");
    expect(getYearsOfExperience(experience.sections, new Date("2026-12-25"))).toBe(2);
    expect(getYearsOfExperience(experience.sections, new Date("2027-08-02"))).toBe(3);
  });
});

describe("formatDuration", () => {
  it("formats ongoing roles against the supplied date", () => {
    expect(formatDuration("2024-08-01", null, new Date("2026-12-25"))).toBe("2 yrs 4 mos");
    expect(formatDuration("2024-08-01", null, new Date("2024-08-20"))).toBe("< 1 mo");
  });

  it("formats finished roles against their end date", () => {
    expect(formatDuration("2022-01-01", "2023-02-01")).toBe("1 yr 1 mo");
  });
});

describe("getEndDateSortKey", () => {
  it("sorts present roles first", () => {
    expect(getEndDateSortKey("Aug 2024 - Present")).toBe("9999-12");
    expect(getEndDateSortKey("Jan 2022 - March 2023")).toBe("2023-03");
    expect(getEndDateSortKey(undefined)).toBe("0000-00");
  });
});
