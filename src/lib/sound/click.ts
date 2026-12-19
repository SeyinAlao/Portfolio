const DURATION_S = 0.035;
const SNAP_DECAY_S = 0.0025;
const BODY_DECAY_S = 0.007;
const BODY_HZ = 640;
const BODY_LEVEL = 0.35;
const HIGHPASS_COEFFICIENT = 0.86;

/**
 * Renders a short mechanical click, like a pull-cord light switch: a bright
 * high-passed noise snap over a soft low knock, peak-normalised to 1.
 */
export function renderClick(
	sampleRate: number,
	random: () => number = Math.random
): Float32Array<ArrayBuffer> {
	const samples = new Float32Array(Math.round(sampleRate * DURATION_S));
	let previousNoise = 0;
	let snap = 0;
	let peak = 0;

	for (let index = 0; index < samples.length; index++) {
		const time = index / sampleRate;
		const noise = random() * 2 - 1;
		snap = HIGHPASS_COEFFICIENT * (snap + noise - previousNoise);
		previousNoise = noise;

		const body = Math.sin(2 * Math.PI * BODY_HZ * time) * Math.exp(-time / BODY_DECAY_S);
		const sample = snap * Math.exp(-time / SNAP_DECAY_S) + BODY_LEVEL * body;
		samples[index] = sample;
		peak = Math.max(peak, Math.abs(sample));
	}

	if (peak > 0) for (let index = 0; index < samples.length; index++) samples[index] /= peak;
	return samples;
}
