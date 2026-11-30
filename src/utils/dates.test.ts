import { describe, it, expect } from "vitest";
import { getEndDate } from "@/utils/dates";

describe("getEndDate()", () => {
	it("Should return 8th December as a Date object when startDate is 4th December and days is 3", () => {
		expect(getEndDate(new Date("12-04-2026"), 3)).toEqual(new Date("12-08-2026"));
	});
});
