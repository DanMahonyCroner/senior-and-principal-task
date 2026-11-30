import { addBusinessDays } from "date-fns";

export const getEndDate = (startDate: Date, days: number) => {
	// use Math.max to ensure that anything less than 1 is converted to 1 day
	// add -1 as the start date will be day 1 of the absence
	return addBusinessDays(startDate, Math.max(days, 1) - 1);
};
