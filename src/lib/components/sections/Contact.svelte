<script lang="ts">
	import { profile } from '$lib/data/profile';
	import ContactForm from '$lib/components/contact/ContactForm.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';

	const links = [
		{ label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
		...profile.socials
	];
</script>

<section
	id="contact"
	aria-labelledby="contact-heading"
	class="relative z-30 border-t border-(--line) bg-(--bg) py-32 text-ink transition-colors duration-500 render-when-near"
>
	<div class="mx-auto max-w-[1200px] px-6 md:px-[52px]">
		<SectionHeading id="contact-heading" label="Get In Touch" />

		<div class="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
			<div class="space-y-12 lg:col-span-7">
				<p class="font-space text-4xl font-bold tracking-tight uppercase md:text-5xl">
					Let's build something <br /><span class="font-normal text-green italic">exceptional.</span
					>
				</p>

				<ContactForm />
			</div>

			<div
				class="flex flex-col justify-between gap-12 border-(--line) lg:col-span-5 lg:border-l lg:pl-16"
			>
				<div>
					<h3 class="mb-1 font-mono text-[9px] font-normal tracking-widest text-soft uppercase">
						Status
					</h3>
					<p class="font-space text-sm text-ink-muted">{profile.status}</p>
				</div>

				<ul class="grid w-full grid-cols-1 gap-8 sm:grid-cols-2">
					{#each links as link (link.label)}
						<li class="border-b border-(--line) pb-4">
							<span class="mb-1 block font-mono text-[9px] tracking-[0.2em] text-soft uppercase">
								{link.label}
							</span>
							<a
								href={link.href}
								target={link.href.startsWith('mailto:') ? undefined : '_blank'}
								rel="external noopener noreferrer"
								class="font-space text-sm font-medium break-words text-ink transition-colors hover:text-green md:text-base"
							>
								{link.handle}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>
