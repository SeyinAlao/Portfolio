import { exhibits, thisSite } from '$lib/data/projects';
import type { Exhibit } from '$lib/types/content';
import hotspots from './hotspots.json';

/** A box on the 16:9 stage, in percent of its width and height. */
export interface Outline {
	left: number;
	top: number;
	width: number;
	height: number;
}

/** Where a project still lies on its frame's paper, in fractions of the stage width. */
export interface ArtPlacement {
	box: readonly number[];
	homography: readonly number[];
}

export interface Fixture {
	frame: Outline;
	cord: Outline;
	art: ArtPlacement;
}

export interface HungExhibit {
	exhibit: Exhibit;
	fixture: Fixture;
}

const fixtures: ReadonlyMap<string, Fixture> = new Map(Object.entries(hotspots));

export const hung: readonly HungExhibit[] = [...exhibits, thisSite].flatMap((exhibit) => {
	const fixture = fixtures.get(exhibit.slug);
	return fixture ? [{ exhibit, fixture }] : [];
});

export function outlineStyle({ left, top, width, height }: Outline): string {
	return `left: ${left}%; top: ${top}%; width: ${width}%; height: ${height}%`;
}

/**
 * Splits the homography [a b c; d e f; g h 1] into a translation, a linear part and a perspective
 * divide whose depth is the stage width, so the picture stays on its paper at any stage size.
 */
export function artStyle({ box, homography }: ArtPlacement): string {
	const [width, height] = box;
	const [a, b, c, d, e, f, g, h] = homography;
	const unit = (n: number) => `calc(var(--stage-width) * ${n})`;
	const linear = [a - c * g, d - f * g, b - c * h, e - f * h].join(', ');
	return [
		`width: ${unit(width)}`,
		`height: ${unit(height)}`,
		`transform: translate(${unit(c)}, ${unit(f)}) matrix(${linear}, 0, 0) perspective(var(--stage-width)) matrix3d(1, 0, ${-g}, 0, 0, 1, ${-h}, 0, 0, 0, 1, 0, 0, 0, 0, 1)`
	].join('; ');
}
