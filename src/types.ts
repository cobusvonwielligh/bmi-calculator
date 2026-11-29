export interface BmiFormValues {
	weight: string;
	height: string;
	date: string;
}

export interface BmiEntry extends BmiFormValues {
	id: string;
	bmi: string;
}
