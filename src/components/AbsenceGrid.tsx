import { useState, useEffect, type ReactNode } from "react";
import { format } from "date-fns";
import { getAbsences } from "@/api/absences";
import type { Absence, AbsenceType } from "@/types/absence";

const absenceTypeLabels: Record<AbsenceType, string> = {
	SICKNESS: "Sickness",
	ANNUAL_LEAVE: "Annual leave",
	MEDICAL: "Medical",
};

const formatDate = (date: Date) => format(date, "d MMM yyyy");

type Column = {
	label: string;
	render: (absence: Absence) => ReactNode;
};

const columns: Column[] = [
	{ label: "ID", render: (a) => a.id },
	{ label: "Employee", render: (a) => a.employeeName },
	{ label: "Employee ID", render: (a) => a.employeeId },
	{ label: "Type", render: (a) => absenceTypeLabels[a.absenceType] },
	{ label: "Start date", render: (a) => formatDate(a.startDate) },
	{ label: "End date", render: (a) => formatDate(a.endDate) },
	{ label: "Status", render: (a) => (a.status ? "Approved" : "Pending") },
	{
		label: "Conflicts",
		render: (a) =>
			a.conflicts ? (
				<span className="rounded-full bg-red-100 px-2 py-0.5 font-medium text-red-800">Yes</span>
			) : (
				"No"
			),
	},
];

const AbsenceGrid = () => {
	const [absences, setAbsences] = useState<Absence[]>([]);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let ignore = false;
		getAbsences()
			.then((data) => {
				if (!ignore) {
					setAbsences(data);
				}
			})
			.catch(() => {
				if (!ignore) {
					setError("Couldn't load absences");
				}
			});

		return () => {
			ignore = true;
		};
	}, []);

	if (error) {
		return <p>{error}</p>;
	}
	return (
		<>
			<p>Grid goes here</p>
			{JSON.stringify(absences)}
		</>
	);
};

export default AbsenceGrid;
