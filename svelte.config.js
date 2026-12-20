import adapter from '@sveltejs/adapter-auto';
import bootScriptHash from './src/lib/csp/boot-script-hash.json' with { type: 'json' };

const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
	},
	kit: {
		adapter: adapter(),
		csp: {
			mode: 'hash',
			directives: {
				'default-src': ['self'],
				'script-src': ['self', `sha256-${bootScriptHash.sha256}`, TURNSTILE_ORIGIN],
				'frame-src': [TURNSTILE_ORIGIN],
				'style-src': ['self', 'unsafe-inline'],
				'img-src': ['self', 'data:'],
				'font-src': ['self'],
				'media-src': ['self'],
				'connect-src': ['self'],
				'manifest-src': ['self'],
				'object-src': ['none'],
				'base-uri': ['self'],
				'form-action': ['self']
			}
		}
	}
};

export default config;
