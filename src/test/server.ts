import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import type { AbsenceDTO } from "@/types/absence";

export const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
	throw new Error("API_URL is not set, add it to your environment varables");
}

export const absences: AbsenceDTO[] = [
	{
		id: 1,
		startDate: "2026-10-01T00:00:00.000Z",
		days: 3,
		type: "SICKNESS",
		status: true,
		employee: {
			id: "e1",
			firstName: "Matt",
			lastName: "Barnsley",
		},
	},
	{
		id: 2,
		startDate: "2026-11-02T00:00:00.000Z",
		days: 5,
		type: "ANNUAL_LEAVE",
		status: true,
		employee: {
			id: "e2",
			firstName: "Dan",
			lastName: "Mahony",
		},
	},
];

export const conflictsById: Record<string, boolean> = {
	"1": true,
	"2": false,
};

const handlers = [
	http.get(`${API_URL}/absences`, () => HttpResponse.json(absences)),
	http.get<{ id: string }>(`${API_URL}/conflict/:id`, ({ params }) => {
		const conflicts = conflictsById[params.id];

		if (conflicts === undefined) {
			return new HttpResponse(null, { status: 500 });
		}

		return HttpResponse.json({ conflict: conflicts });
	}),
];

export const server = setupServer(...handlers);
