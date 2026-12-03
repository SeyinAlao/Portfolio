export interface CardPose {
	x: number;
	y: number;
	z: number;
	rotation: number;
}

export const CARD = {
	width: 1,
	border: 0.05,
	bottomBorder: 0.18,
	photoAspect: 4 / 3,
	thickness: 0.01
} as const;

const photoWidth = CARD.width - CARD.border * 2;
const photoHeight = photoWidth / CARD.photoAspect;

export const CARD_HEIGHT = CARD.border + photoHeight + CARD.bottomBorder;
export const PHOTO = {
	width: photoWidth,
	height: photoHeight,
	offsetY: CARD_HEIGHT / 2 - CARD.border - photoHeight / 2
} as const;

export const STACK_BOUNDS = { width: 3.1, height: 1.75, centerY: 0.18 } as const;

const BASE_LIFT = 0.04;
const LAYER_GAP = 0.03;
const FAN_ANGLE = (18 * Math.PI) / 180;
const FAN_RADIUS = 2.4;
const FAN_PIVOT_Y = -2;

const REST_OFFSETS: readonly { x: number; y: number; degrees: number }[] = [
	{ x: 0, y: 0, degrees: -2 },
	{ x: 0.06, y: -0.04, degrees: 5 },
	{ x: -0.07, y: 0.03, degrees: -6 },
	{ x: 0.05, y: 0.05, degrees: 8 },
	{ x: -0.04, y: -0.05, degrees: -9 }
];

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const easeInOut = (t: number) => t * t * (3 - 2 * t);

function liftFor(index: number, count: number): number {
	return BASE_LIFT + (count - 1 - index) * LAYER_GAP;
}

export function restingPose(index: number, count: number): CardPose {
	const offset = REST_OFFSETS[index % REST_OFFSETS.length];
	return {
		x: offset.x,
		y: offset.y,
		z: liftFor(index, count),
		rotation: toRadians(offset.degrees)
	};
}

export function fannedPose(index: number, count: number): CardPose {
	const t = count > 1 ? index / (count - 1) : 0.5;
	const angle = lerp(FAN_ANGLE, -FAN_ANGLE, t);
	return {
		x: -FAN_RADIUS * Math.sin(angle),
		y: FAN_PIVOT_Y + FAN_RADIUS * Math.cos(angle),
		z: liftFor(index, count),
		rotation: angle
	};
}

export function poseAt(index: number, count: number, progress: number): CardPose {
	const rest = restingPose(index, count);
	const fan = fannedPose(index, count);
	const t = easeInOut(Math.min(Math.max(progress, 0), 1));
	return {
		x: lerp(rest.x, fan.x, t),
		y: lerp(rest.y, fan.y, t),
		z: lerp(rest.z, fan.z, t),
		rotation: lerp(rest.rotation, fan.rotation, t)
	};
}
