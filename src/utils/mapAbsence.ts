import type { Absence, AbsenceDTO } from "@/types/absence";
import { getEndDate } from "@/utils/dates";

export const mapAbsence = (dto: AbsenceDTO, conflicts: boolean): Absence => {
	const startDate = new Date(dto.startDate);
	const employee = dto.employee;

	return {
		id: dto.id,
		type: dto.type,
		status: dto.status,
		startDate,
		endDate: getEndDate(startDate, dto.days),
		employeeId: employee.id,
		employeeName: `${employee.firstName} ${employee.lastName}`,
		conflicts,
	};
};
