type GsapModule = typeof import('gsap');
type ScrollTriggerModule = typeof import('gsap/ScrollTrigger');
type SplitTextModule = typeof import('gsap/SplitText');

export type Gsap = GsapModule['gsap'];
export type ScrollTriggerStatic = ScrollTriggerModule['ScrollTrigger'];
export type SplitTextStatic = SplitTextModule['SplitText'];

let scrollTrigger: Promise<{ gsap: Gsap; ScrollTrigger: ScrollTriggerStatic }> | undefined;
let splitText: Promise<{ gsap: Gsap; SplitText: SplitTextStatic }> | undefined;

export function loadScrollTrigger() {
	scrollTrigger ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
		([{ gsap }, { ScrollTrigger }]) => {
			gsap.registerPlugin(ScrollTrigger);
			return { gsap, ScrollTrigger };
		}
	);
	return scrollTrigger;
}

export function loadSplitText() {
	splitText ??= Promise.all([import('gsap'), import('gsap/SplitText')]).then(
		([{ gsap }, { SplitText }]) => {
			gsap.registerPlugin(SplitText);
			return { gsap, SplitText };
		}
	);
	return splitText;
}
