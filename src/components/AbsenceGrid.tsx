import { useState, useEffect } from "react";
import { getAbsences } from "@/api/absences";
import type { Absence } from "@/types/absence";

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
