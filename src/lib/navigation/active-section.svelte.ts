import type { Attachment } from 'svelte/attachments';

const VIEWPORT_BAND = '-40% 0px -55% 0px';

class ActiveSection {
	id = $state<string | null>(null);

	ariaCurrent(id: string): 'location' | undefined {
		return this.id === id ? 'location' : undefined;
	}

	track(ids: readonly string[]): Attachment {
		return () => {
			const sections = ids
				.map((id) => document.getElementById(id))
				.filter((section): section is HTMLElement => section !== null);

			const observer = new IntersectionObserver(
				(entries) => {
					const entered = entries.find((entry) => entry.isIntersecting);
					if (entered) this.id = entered.target.id;
					else if (entries.some((entry) => entry.target.id === this.id)) this.id = null;
				},
				{ rootMargin: VIEWPORT_BAND }
			);

			for (const section of sections) observer.observe(section);
			return () => {
				observer.disconnect();
				this.id = null;
			};
		};
	}
}

export const activeSection = new ActiveSection();
