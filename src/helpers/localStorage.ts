export const getData = <T>(key: string): T | null | undefined => {
	if (!localStorage) return;

	try {
		return JSON.parse(localStorage.getItem(key) as string);
	} catch (err) {
		console.error(`Error getting item ${key} from localStorage`, err);
	}
};

export const storeData = <T>(key: string, item: T): void => {
	if (!localStorage) return;

	try {
		return localStorage.setItem(key, JSON.stringify(item));
	} catch (err) {
		console.error(`Error storing item ${key} to localStorage`, err);
	}
};
