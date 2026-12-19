export type WritingTopic = 'Engineering' | 'Career' | 'Finance' | 'Research';

export interface Piece {
	title: string;
	published: string;
	topic: WritingTopic;
	outlet: 'Medium' | 'DEV';
	url: string;
	draft?: true;
}

const pieces: readonly Piece[] = [
	{
		title: 'Oja: One Product Photo In, a Naija Pidgin Instagram Listing Out (Open-Weight Gemma)',
		published: '2026-10-16',
		topic: 'Engineering',
		outlet: 'DEV',
		url: 'https://dev.to/seyin/oja-one-product-photo-in-a-naija-pidgin-instagram-listing-out-open-weight-gemma-2fle'
	},
	{
		title: 'Why useQuery Is the Most Powerful React Hook (In My Opinion)',
		published: '2026-03-26',
		topic: 'Engineering',
		outlet: 'Medium',
		url: 'https://medium.com/@seyinalao/why-usequery-is-the-most-powerful-react-hook-in-my-opinion-0059ee7d7b4b'
	},
	{
		title: 'From “This Is Just 50%” to “We Did That!”: My Journey Building a SIWES Portal',
		published: '2025-06-02',
		topic: 'Career',
		outlet: 'Medium',
		url: 'https://medium.com/@seyinalao/from-this-is-just-50-to-we-did-that-my-journey-building-a-siwes-portal-99fc2c42f9c2'
	},
	{
		title: 'Why I Want to Be a Front-End Developer and How HNG Will Help Me Achieve My Goals',
		published: '2025-01-29',
		topic: 'Career',
		outlet: 'Medium',
		url: 'https://medium.com/@seyinalao/why-i-want-to-be-a-front-end-developer-and-how-hng-will-help-me-achieve-my-goals-eb14b46e0c7b'
	},
	{
		title: 'Understanding the Internet and Its Key Components',
		published: '2024-10-17',
		topic: 'Engineering',
		outlet: 'Medium',
		url: 'https://medium.com/@seyinalao/understanding-the-internet-and-its-key-components-cc50709d7fcf'
	}
];

export const writing: readonly Piece[] = pieces
	.filter((piece) => !piece.draft)
	.toSorted((a, b) => b.published.localeCompare(a.published));

export const writingInProgress: readonly WritingTopic[] = ['Finance', 'Research'];
