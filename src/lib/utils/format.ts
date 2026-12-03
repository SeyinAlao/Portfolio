export function catalogueNumber(index: number): string {
	return String(index + 1).padStart(3, '0');
}
