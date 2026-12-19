type Rgb = readonly [number, number, number];

const WALL = 'rgb(23 21 18)';
const MAT_DARK: Rgb = [74, 69, 61];
const MAT_LIT: Rgb = [248, 242, 230];
const MAT_SHADE: Rgb = [214, 201, 180];
const INK_DARK: Rgb = [38, 35, 31];
const INK_LIT: Rgb = [26, 26, 26];
const BRASS_DARK: Rgb = [110, 88, 46];
const BRASS_LIT: Rgb = [222, 186, 102];
const FRAME_DARK: Rgb = [62, 48, 32];
const FRAME_LIT: Rgb = [150, 112, 60];
const GLOW = 'rgb(255 214 140)';

function mix(from: Rgb, to: Rgb, amount: number): string {
	const channel = (index: number) => Math.round(from[index] + (to[index] - from[index]) * amount);
	return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
}

function clampLevel(level: number): number {
	return Math.min(1, Math.max(0, level));
}

/** The AO monogram hung on a gallery wall under a picture light; `level` runs from lights off (0) to fully lit (1). */
export function faviconSvg(level: number): string {
	const light = clampLevel(level);
	const glow = (0.55 * light).toFixed(3);

	return [
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
		'<defs>',
		`<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${GLOW}" stop-opacity="${glow}"/><stop offset="1" stop-color="${GLOW}" stop-opacity="0"/></linearGradient>`,
		`<linearGradient id="mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(MAT_DARK, MAT_LIT, light)}"/><stop offset="1" stop-color="${mix(MAT_DARK, MAT_SHADE, light)}"/></linearGradient>`,
		'</defs>',
		`<rect width="32" height="32" rx="7" fill="${WALL}"/>`,
		'<path d="M8.5 6.5h15L30 30H2z" fill="url(#beam)"/>',
		`<g fill="${mix(BRASS_DARK, BRASS_LIT, light)}">`,
		'<rect x="8" y="4.75" width="16" height="2" rx="1"/>',
		'<rect x="15.4" y="6.5" width="1.2" height="2.5"/>',
		'</g>',
		`<rect x="6" y="9" width="20" height="20" rx="1.5" fill="${mix(FRAME_DARK, FRAME_LIT, light)}"/>`,
		`<rect x="7.5" y="10.5" width="17" height="17" rx="0.5" fill="url(#mat)"/>`,
		`<g fill="none" stroke="${mix(INK_DARK, INK_LIT, light)}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">`,
		'<path d="M10.25 23.75 13 14.75l2.75 9M11.1 20.75h3.8"/>',
		'<ellipse cx="20.25" cy="19.25" rx="2.5" ry="4.5"/>',
		'</g>',
		'</svg>'
	].join('');
}

const SWITCH_ON: readonly (readonly [ms: number, level: number])[] = [
	[0, 0],
	[90, 0.45],
	[170, 0.15],
	[290, 0.7],
	[380, 0.55],
	[1300, 1]
];

export const SWITCH_ON_MS = SWITCH_ON[SWITCH_ON.length - 1][0];

/** Light level while the lamp switches on: two quick flickers, then a slow warm-up to full. */
export function switchOnLevel(elapsedMs: number): number {
	const next = SWITCH_ON.findIndex(([ms]) => ms > elapsedMs);
	if (next === -1) return 1;
	if (next === 0) return 0;

	const [fromMs, fromLevel] = SWITCH_ON[next - 1];
	const [toMs, toLevel] = SWITCH_ON[next];
	const progress = (elapsedMs - fromMs) / (toMs - fromMs);
	const eased = 1 - (1 - progress) ** 3;
	return fromLevel + (toLevel - fromLevel) * eased;
}

export function faviconHref(level: number): string {
	return `data:image/svg+xml,${encodeURIComponent(faviconSvg(level))}`;
}
