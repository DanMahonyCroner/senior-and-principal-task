export type AbsenceType = "SICKNESS" | "ANNUAL_LEAVE" | "MEDICAL";

export type Employee = {
	id: string;
	firstName: string;
	lastName: string;
};

export type AbsenceDTO = {
	id: number;
	startDate: string;
	days: number;
	absenceType: AbsenceType;
	employee: Employee;
	status: boolean;
};
export type Absence = Omit<AbsenceDTO, "days" | "employee" | "startDate"> & {
	endDate: Date;
	employeeName: string;
	employeeId: string;
	startDate: Date;
	conflicts: boolean;
};
