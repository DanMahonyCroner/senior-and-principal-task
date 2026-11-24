export type AbsenceType = "ANNUAL_LEAVE" | "MEDICAL";

export type Absence = {
  startDate: string;
  endDate: string;
  employeeName: string;
  status: boolean;
  type: AbsenceType;
}