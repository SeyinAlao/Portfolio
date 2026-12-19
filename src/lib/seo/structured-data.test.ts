import { describe, expect, it } from 'vitest';
import { jsonLdScript, personSchema } from './structured-data';

describe('jsonLdScript', () => {
	it('cannot be closed early by the data it carries', () => {
		const script = jsonLdScript({ name: '</script><script>alert(1)</script>' });
		expect(script.match(/<\/script>/g)).toHaveLength(1);
		expect(JSON.parse(script.slice(script.indexOf('>') + 1, -'</script>'.length))).toEqual({
			name: '</script><script>alert(1)</script>'
		});
	});

	it('describes the owner of the site with absolute links', () => {
		expect(personSchema.url).toMatch(/^https:\/\//);
		expect(personSchema.image).toMatch(/^https:\/\/.+\/og\.jpg$/);
	});
});
