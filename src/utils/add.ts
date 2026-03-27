export function add(a: number, b: number): number {
	if (typeof a !== "number" ||
		typeof b !== "number" ||
		Number.isNaN(a) ||
		Number.isNaN(b)) {
		throw new Error("Invalid Input");
	}
	return a + b;
}