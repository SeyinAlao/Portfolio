import { SOUND } from '$lib/motion/tokens';
import { readStorage, writeStorage } from '$lib/utils/browser';
import { playShutter } from './shutter';

const STORAGE_KEY = 'ao:sound';
const ON = 'on';
const OFF = 'off';
const localStore = () => window.localStorage;

class SoundController {
	enabled = $state(false);

	#source: string | null = null;
	#context: AudioContext | null = null;
	#track: HTMLAudioElement | null = null;
	#gain: GainNode | null = null;
	#pauseTimer: ReturnType<typeof setTimeout> | undefined;

	connect(source: string, toggle: HTMLElement): () => void {
		this.#source = source;
		const listeners = new AbortController();

		if (readStorage(localStore, STORAGE_KEY) === ON) {
			const resume = (event: Event) => {
				listeners.abort();
				if (!toggle.contains(event.target as Node)) this.enable();
			};
			const options = { signal: listeners.signal, capture: true };
			window.addEventListener('pointerdown', resume, options);
			window.addEventListener('keydown', resume, options);
		}

		return () => {
			listeners.abort();
			this.#teardown();
		};
	}

	toggle(): void {
		if (this.enabled) this.disable();
		else this.enable();
	}

	enable(): void {
		if (!this.#source || this.enabled) return;
		const { context, track, gain } = this.#ensureGraph(this.#source);

		clearTimeout(this.#pauseTimer);
		this.enabled = true;
		writeStorage(localStore, STORAGE_KEY, ON);

		void context.resume();
		this.#ramp(gain, SOUND.volume, SOUND.fadeIn);
		track.play().catch(() => this.disable());
	}

	disable(): void {
		this.enabled = false;
		writeStorage(localStore, STORAGE_KEY, OFF);
		if (!this.#gain || !this.#track) return;

		const track = this.#track;
		this.#ramp(this.#gain, 0, SOUND.fadeOut);
		clearTimeout(this.#pauseTimer);
		this.#pauseTimer = setTimeout(() => track.pause(), SOUND.fadeOut * 1000);
	}

	shutter(): void {
		if (this.enabled && this.#context) playShutter(this.#context);
	}

	#ensureGraph(source: string) {
		if (!this.#context || !this.#track || !this.#gain) {
			const context = new AudioContext();
			const track = new Audio(source);
			track.loop = true;
			const gain = new GainNode(context, { gain: 0 });
			context.createMediaElementSource(track).connect(gain).connect(context.destination);
			this.#context = context;
			this.#track = track;
			this.#gain = gain;
		}
		return { context: this.#context, track: this.#track, gain: this.#gain };
	}

	#ramp(gain: GainNode, value: number, duration: number): void {
		const now = gain.context.currentTime;
		gain.gain.cancelScheduledValues(now);
		gain.gain.setValueAtTime(gain.gain.value, now);
		gain.gain.linearRampToValueAtTime(value, now + duration);
	}

	#teardown(): void {
		clearTimeout(this.#pauseTimer);
		this.#track?.pause();
		void this.#context?.close();
		this.#context = null;
		this.#track = null;
		this.#gain = null;
		this.#source = null;
		this.enabled = false;
	}
}

export const sound = new SoundController();
