import { useState, useEffect, type ReactNode } from "react";
import { format } from "date-fns";
import { getAbsences } from "@/api/absences";
import type { Absence, AbsenceType } from "@/types/absence";

// Map absence types to more readable label
const absenceTypeLabels: Record<AbsenceType, string> = {
	SICKNESS: "Sickness",
	ANNUAL_LEAVE: "Annual leave",
	MEDICAL: "Medical",
};

// Clean formatting for dates
const formatDate = (date: Date) => format(date, "d MMM yyyy");

// Type for columns, giving label and how to render
type Column = {
	label: string;
	render: (absence: Absence) => ReactNode;
};

// Array of columns including renderer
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
		<div className="mt-8 overflow-x-auto">
			<table className="block w-full text-left text-sm lg:table">
				<caption className="sr-only">Absences</caption>
				<thead className="hidden bg-croner-blue--dark text-white lg:table-header-group">
					<tr>
						{columns.map((column) => (
							<th key={column.label} scope="col" className="px-4 py-3 font-semibold">
								{column.label}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="block lg:table-row-group">
					{absences.map((absence) => (
						<tr
							key={absence.id}
							className="mb-4 block rounded-lg border border-gray-200 py-2 shadow-sm lg:mb-0 lg:table-row lg:rounded-none lg:border-x-0 lg:border-t-0 lg:py-0 lg:shadow-none lg:even:bg-gray-50"
						>
							{columns.map((column) => (
								<td
									key={column.label}
									className="flex justify-between gap-4 px-4 py-1.5 lg:table-cell lg:py-3"
								>
									<span className="font-semibold lg:hidden">{column.label}</span>
									<span>{column.render(absence)}</span>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default AbsenceGrid;
