type GsapModule = typeof import('gsap');
type ScrollTriggerModule = typeof import('gsap/ScrollTrigger');

export type Gsap = GsapModule['gsap'];
export type ScrollTriggerStatic = ScrollTriggerModule['ScrollTrigger'];

let scrollTrigger: Promise<{ gsap: Gsap; ScrollTrigger: ScrollTriggerStatic }> | undefined;

export function loadScrollTrigger() {
	scrollTrigger ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
		([{ gsap }, { ScrollTrigger }]) => {
			gsap.registerPlugin(ScrollTrigger);
			return { gsap, ScrollTrigger };
		}
	);
	return scrollTrigger;
}
