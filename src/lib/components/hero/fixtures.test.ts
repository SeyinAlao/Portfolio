import { describe, expect, it } from 'vitest';
import hotspots from './hotspots.json';
import { hung } from './fixtures';

describe('hung', () => {
	it('hangs a project on every frame in the hero film', () => {
		expect(hung.map(({ exhibit }) => exhibit.slug).sort()).toEqual(Object.keys(hotspots).sort());
	});
});
