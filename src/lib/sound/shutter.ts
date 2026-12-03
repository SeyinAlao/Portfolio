interface Click {
	at: number;
	frequency: number;
	gain: number;
	decay: number;
}

const CLICKS: readonly Click[] = [
	{ at: 0, frequency: 3200, gain: 0.45, decay: 0.03 },
	{ at: 0.07, frequency: 1700, gain: 0.3, decay: 0.05 }
];
const NOISE_SECONDS = 0.1;
const FILTER_Q = 0.9;
const SILENCE = 0.001;

const noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>();

function noiseBuffer(context: BaseAudioContext): AudioBuffer {
	const cached = noiseBuffers.get(context);
	if (cached) return cached;

	const buffer = context.createBuffer(1, context.sampleRate * NOISE_SECONDS, context.sampleRate);
	const samples = buffer.getChannelData(0);
	for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
	noiseBuffers.set(context, buffer);
	return buffer;
}

export function playShutter(context: AudioContext): void {
	const now = context.currentTime;

	for (const click of CLICKS) {
		const startAt = now + click.at;
		const source = new AudioBufferSourceNode(context, { buffer: noiseBuffer(context) });
		const filter = new BiquadFilterNode(context, {
			type: 'bandpass',
			frequency: click.frequency,
			Q: FILTER_Q
		});
		const envelope = new GainNode(context, { gain: 0 });

		envelope.gain.setValueAtTime(click.gain, startAt);
		envelope.gain.exponentialRampToValueAtTime(SILENCE, startAt + click.decay);
		source.connect(filter).connect(envelope).connect(context.destination);
		source.start(startAt);
		source.stop(startAt + click.decay);
	}
}
