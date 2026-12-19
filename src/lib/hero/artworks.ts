import type { ScenePalette } from './palette';

export type Artwork = (
	context: CanvasRenderingContext2D,
	size: number,
	palette: ScenePalette
) => void;

const stroke = (context: CanvasRenderingContext2D, color: string, width: number) => {
	context.strokeStyle = color;
	context.lineWidth = width;
	context.lineCap = 'round';
};

export const blockAndMark: Artwork = (context, size, { green, pencil }) => {
	context.fillStyle = green;
	context.fillRect(size * 0.18, size * 0.22, size * 0.5, size * 0.56);
	stroke(context, pencil, size * 0.022);
	context.beginPath();
	context.moveTo(size * 0.12, size * 0.84);
	context.quadraticCurveTo(size * 0.5, size * 0.76, size * 0.88, size * 0.83);
	context.stroke();
};

export const orbit: Artwork = (context, size, { ink, green }) => {
	stroke(context, ink, size * 0.012);
	context.beginPath();
	context.arc(size * 0.5, size * 0.5, size * 0.3, 0, Math.PI * 2);
	context.stroke();
	context.fillStyle = green;
	context.beginPath();
	context.arc(size * 0.71, size * 0.29, size * 0.07, 0, Math.PI * 2);
	context.fill();
};

export const branches: Artwork = (context, size, { ink, pencil }) => {
	const rows = [
		{ x: 0.16, width: 0.6 },
		{ x: 0.28, width: 0.42 },
		{ x: 0.28, width: 0.3 },
		{ x: 0.4, width: 0.36 }
	];
	context.fillStyle = ink;
	rows.forEach(({ x, width }, index) => {
		context.fillRect(size * x, size * (0.2 + index * 0.16), size * width, size * 0.05);
	});
	context.fillStyle = pencil;
	context.fillRect(size * 0.16, size * 0.84, size * 0.08, size * 0.05);
};
