const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const TOKEN_TIMEOUT_MS = 30_000;

interface TurnstileOptions {
	sitekey: string;
	action: string;
	appearance: 'always' | 'execute' | 'interaction-only';
	'refresh-expired': 'auto' | 'manual' | 'never';
	callback: (token: string) => void;
	'error-callback': () => void;
	'expired-callback': () => void;
}

interface TurnstileApi {
	render(container: HTMLElement, options: TurnstileOptions): string;
	reset(widgetId: string): void;
	remove(widgetId: string): void;
}

declare global {
	interface Window {
		turnstile?: TurnstileApi;
	}
}

export interface Challenge {
	/** Resolves with a fresh single-use token once Cloudflare is satisfied a person is present. */
	token(): Promise<string>;
	/** Discards the spent token and starts a new challenge for the next submission. */
	reset(): void;
	destroy(): void;
}

let turnstileLoad: Promise<TurnstileApi> | undefined;

function loadTurnstile(): Promise<TurnstileApi> {
	turnstileLoad ??= new Promise<TurnstileApi>((resolve, reject) => {
		const script = document.createElement('script');
		script.src = SCRIPT_URL;
		script.async = true;
		script.onload = () =>
			window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile is missing'));
		script.onerror = () => reject(new Error('Turnstile failed to load'));
		document.head.append(script);
	}).catch((error: unknown) => {
		turnstileLoad = undefined;
		throw error;
	});
	return turnstileLoad;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<never>((_, reject) => {
		timer = setTimeout(() => reject(new Error('Turnstile timed out')), ms);
	});
	return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

type Waiter = { resolve: (token: string) => void; reject: (error: Error) => void };

export async function mountChallenge(container: HTMLElement, sitekey: string): Promise<Challenge> {
	const turnstile = await loadTurnstile();
	let current: string | undefined;
	let waiters: Waiter[] = [];

	const settle = (outcome: { token: string } | { error: Error }) => {
		const pending = waiters;
		waiters = [];
		for (const waiter of pending) {
			if ('token' in outcome) waiter.resolve(outcome.token);
			else waiter.reject(outcome.error);
		}
	};

	const widgetId = turnstile.render(container, {
		sitekey,
		action: 'contact',
		appearance: 'interaction-only',
		'refresh-expired': 'auto',
		callback: (token) => {
			current = token;
			settle({ token });
		},
		'error-callback': () => settle({ error: new Error('Turnstile challenge failed') }),
		'expired-callback': () => {
			current = undefined;
		}
	});

	return {
		token() {
			if (current) return Promise.resolve(current);
			const next = new Promise<string>((resolve, reject) => waiters.push({ resolve, reject }));
			return withTimeout(next, TOKEN_TIMEOUT_MS);
		},
		reset() {
			current = undefined;
			turnstile.reset(widgetId);
		},
		destroy() {
			settle({ error: new Error('Turnstile was removed') });
			turnstile.remove(widgetId);
		}
	};
}
