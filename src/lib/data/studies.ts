import type { Component } from 'svelte';

export interface Study {
	id: string;
	title: string;
	note: string;
	load: () => Promise<{ default: Component }>;
}

export const studies: readonly Study[] = [
	{
		id: 'naira',
		title: 'Naira formatter',
		note: 'Full and compact amounts from Intl, no library.',
		load: () => import('$lib/components/studies/NairaInput.svelte')
	},
	{
		id: 'otp',
		title: 'One-time code',
		note: 'Auto-advance, backspace and paste, like a bank sign-in.',
		load: () => import('$lib/components/studies/OtpInput.svelte')
	},
	{
		id: 'segmented',
		title: 'Segmented control',
		note: 'Native radios under a sliding pill.',
		load: () => import('$lib/components/studies/SegmentedControl.svelte')
	},
	{
		id: 'toasts',
		title: 'Toast stack',
		note: 'New toasts push the older ones back, then leave on their own.',
		load: () => import('$lib/components/studies/ToastStack.svelte')
	},
	{
		id: 'cipher',
		title: 'Cipher text',
		note: 'A nod to WhisperBox: a message scrambles into ciphertext and back.',
		load: () => import('$lib/components/studies/CipherText.svelte')
	},
	{
		id: 'pencil',
		title: 'Grease pencil',
		note: 'The underline from the top of this page, on demand.',
		load: () => import('$lib/components/studies/PencilRedraw.svelte')
	}
];
