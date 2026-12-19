export interface ScenePalette {
	paper: string;
	ink: string;
	green: string;
	pencil: string;
	surface: string;
}

export function readPalette(root: HTMLElement = document.documentElement): ScenePalette {
	const style = getComputedStyle(root);
	const read = (name: string) => style.getPropertyValue(name).trim();
	return {
		paper: read('--paper'),
		ink: read('--ink'),
		green: read('--green'),
		pencil: read('--pencil'),
		surface: read('--surface')
	};
}
