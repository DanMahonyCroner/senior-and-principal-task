import { API_URL } from "@/config";
import { type AbsenceDTO, type Absence } from "@/types/absence";
import { mapAbsence } from "@/utils/mapAbsence";

async function request<T>(path: string): Promise<T> {
	const res = await fetch(`${API_URL}${path}`);

	if (!res.ok) {
		throw new Error(`Request to ${path} failed with status ${res.status}`);
	}

	return res.json() as Promise<T>;
}

export const getAbsencesDTO = async (): Promise<AbsenceDTO[]> => {
	return await request<AbsenceDTO[]>("/absences");
};

export const getAbsences = async (): Promise<Absence[]> => {
	const absences = await getAbsencesDTO();

	return Promise.all(
		absences.map(async (abs) => {
			const conflicts = await getConflicts(abs.id);
			return mapAbsence(abs, conflicts);
		}),
	);
};

export const getConflicts = async (absenceId: number): Promise<boolean> => {
	const result = await request<{ conflicts: boolean }>(`/conflicts/${absenceId}`);

	return result.conflicts;
};
