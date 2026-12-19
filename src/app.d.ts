declare global {
	namespace App {}

	type AudioSessionType =
		| 'auto'
		| 'playback'
		| 'transient'
		| 'transient-solo'
		| 'ambient'
		| 'play-and-record';

	interface Navigator {
		readonly audioSession?: { type: AudioSessionType };
	}
}

export {};
