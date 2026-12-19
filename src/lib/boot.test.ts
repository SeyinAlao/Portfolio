import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import bootScriptHash from '$lib/csp/boot-script-hash.json';
import { bootScript } from './boot';

describe('boot script', () => {
	it('matches the hash the Content Security Policy allows', () => {
		const sha256 = createHash('sha256').update(bootScript).digest('base64');
		expect(bootScriptHash.sha256, 'update src/lib/csp/boot-script-hash.json').toBe(sha256);
	});
});
