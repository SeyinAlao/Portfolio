import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AMBIENT_TRACK_PATH } from '$lib/config/site';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => ({
	ambientTrack: existsSync(join('static', AMBIENT_TRACK_PATH)) ? AMBIENT_TRACK_PATH : null
});
