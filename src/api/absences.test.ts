import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "@/test/server";
import { API_URL } from "@/config";
import { getAbsences, getConflicts } from "@/api/absences";

describe("getAbsences", () => {
	it("returns absences , mapped for the UI", async () => {
		const result = await getAbsences();

		expect(result).toEqual([
			{
				id: 1,
				startDate: new Date("2026-10-01T00:00:00.000Z"),
				// 3 days but should skip weekend days.
				// End date assumed to be last day of absence, rather than first day back
				endDate: new Date("2026-10-05T00:00:00.000Z"),
				conflicts: true,
				absenceType: "SICKNESS",
				status: true,
				employeeId: "e1",
				employeeName: "Matt Barnsley",
			},
			{
				id: 2,
				startDate: new Date("2026-11-02T00:00:00.000Z"),
				endDate: new Date("2026-11-06T00:00:00.000Z"),
				conflicts: false,
				absenceType: "ANNUAL_LEAVE",
				status: true,
				employeeId: "e2",
				employeeName: "Dan Mahony",
			},
		]);
	});

	it("returns and empty list when there are no absences", async () => {
		server.use(http.get(`${API_URL}/absences`, () => HttpResponse.json([])));
		await expect(getAbsences()).resolves.toEqual([]);
	});

	it("throws when the request returns a 500", async () => {
		server.use(http.get(`${API_URL}/absences`, () => new HttpResponse(null, { status: 500 })));

		await expect(getAbsences()).rejects.toThrow();
	});
});

describe("getConflict", () => {
	it("returns true when an absence has conflicts", async () => {
		const result = await getConflicts(1);

		expect(result).toEqual(true);
	});
	it("returns false when an absence has no conflicts", async () => {
		const result = await getConflicts(2);

		expect(result).toEqual(false);
	});
});
