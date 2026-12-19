import { readStorage, writeStorage } from '$lib/utils/storage';
import { renderClick } from './click';
import { CLICKABLE_SELECTOR, DEFAULT_SOUND, SOUND_STORAGE_KEY, isSoundPreference } from './sound';

const VOLUME = 0.22;
const PITCH_SPREAD = 0.08;
const MIN_GAP_MS = 45;

class SoundController {
	enabled = $state(DEFAULT_SOUND === 'on');
	#context: AudioContext | null = null;
	#output: GainNode | null = null;
	#click: AudioBuffer | null = null;
	#lastPlayedAt = 0;

	sync(): void {
		const saved = readStorage(SOUND_STORAGE_KEY);
		this.enabled = (isSoundPreference(saved) ? saved : DEFAULT_SOUND) === 'on';
	}

	toggle(): void {
		this.enabled = !this.enabled;
		writeStorage(SOUND_STORAGE_KEY, this.enabled ? 'on' : 'off');
	}

	/** Document click listener: ticks for anything a visitor can press, never for typing into fields. */
	readonly handleClick = (event: MouseEvent): void => {
		if (!this.enabled || !(event.target instanceof Element)) return;
		const control = event.target.closest(CLICKABLE_SELECTOR);
		if (!control || control.closest('[aria-disabled="true"]')) return;
		this.#play();
	};

	#play(): void {
		const now = performance.now();
		if (now - this.#lastPlayedAt < MIN_GAP_MS) return;
		this.#lastPlayedAt = now;

		const context = this.#ensureContext();
		if (!context || !this.#output || !this.#click) return;
		if (context.state === 'suspended') void context.resume();

		const source = context.createBufferSource();
		source.buffer = this.#click;
		source.playbackRate.value = 1 + (Math.random() * 2 - 1) * PITCH_SPREAD;
		source.connect(this.#output);
		source.start();
	}

	#ensureContext(): AudioContext | null {
		if (this.#context) return this.#context;
		if (typeof AudioContext === 'undefined') return null;

		if (navigator.audioSession) navigator.audioSession.type = 'ambient';
		const context = new AudioContext();
		const samples = renderClick(context.sampleRate);
		const click = context.createBuffer(1, samples.length, context.sampleRate);
		click.copyToChannel(samples, 0);

		const output = context.createGain();
		output.gain.value = VOLUME;
		output.connect(context.destination);

		this.#context = context;
		this.#output = output;
		this.#click = click;
		return context;
	}
}

export const sound = new SoundController();
