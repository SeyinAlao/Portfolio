import type { CaseStudy } from '$lib/types/content';

export const caseStudies: readonly CaseStudy[] = [
	{
		slug: 'oja',
		description:
			'How Oja turns product photos into Instagram and WhatsApp listings in Naija Pidgin and two other voices without inventing facts about the product.',
		intro:
			'Oja writes product listings for small Nigerian sellers on Instagram and WhatsApp. A seller adds one to three photos, picks a voice (Clear English, Naija Pidgin or Yoruba-flavoured English) and gets a title, a caption with hashtags, a description, a WhatsApp status and a rough price guide. I built it for the Week 2 Side Hustle round of the Hacktoberfest 2026 Open-Source AI Challenge.',
		sections: [
			{
				heading: 'The problem',
				paragraphs: [
					'Writing a fresh listing for every product takes time a one-person shop rarely has. The obvious fix is to let a model write it, but a model that adds a detail the photo does not show, like a material, a size or the word original, puts the seller in an argument with a buyer.',
					'So the bar was copy that sounds like the seller and never claims more than the photos prove.'
				]
			},
			{
				heading: 'Make the model look before it writes',
				paragraphs: [
					'The model first lists what it can actually see, the visible parts and colours, in a field the app checks and then drops from the response. The listing is written against that list.',
					'The prompt allows one short, generic suggestion of how the product is used, like enjoying jam on bread. It rules out anything the photos or hints do not support: material, size, quantity, ingredients, brand, authenticity, condition, origin and health claims. Each voice has a right and a wrong example to learn from.'
				]
			},
			{
				heading: 'Treat the output as untrusted',
				paragraphs: [
					'The model is asked for one strict JSON object. Its reply goes through markdown fence stripping, a brace-balanced extractor and a Zod schema. If that fails, one repair call tells the model what was wrong. If the endpoint answers with a 429 or a 5xx, the call is retried once, and every attempt shares one deadline so a retry cannot stretch the timeout.'
				]
			},
			{
				heading: 'Keep the model swappable',
				paragraphs: [
					'Oja talks to any open-weight vision model behind an OpenAI-compatible endpoint. Local Ollama, OpenRouter and Google AI Studio are a config change apart, and an optional fallback model can take over when the main one has a bad hour.',
					'I measured before tuning. Shrinking photos to 768px looked like an easy speed win, but the first reply was invalid JSON in all nine runs and each listing took about 26 seconds instead of about 8, so photos stay at 1024px.'
				]
			},
			{
				heading: 'What came of it',
				paragraphs: [
					'I read 60 listings per prompt by hand from the hosted gemma-4-26b-a4b-it model on 16 October 2026. Listings with an unsupported claim went from 2 in 60 to 0 in 60, listings with a sensible use suggestion went from 32 to 57, and all 60 came back as valid JSON on the first try. On the hosted model a listing takes roughly 7 to 30 seconds.'
				]
			},
			{
				heading: 'What it does not do yet',
				paragraphs: [
					'Zero in 60 is not a guarantee, so every result ends with a reminder to fix anything that is not true before posting. Yoruba-flavoured English is English with light Yoruba touches, not Yoruba. The free hosted endpoint sometimes errors, and the app has not been tested with a screen reader yet.'
				]
			}
		]
	},
	{
		slug: 'querycraft',
		description:
			'How QueryCraft builds nested database filters on one recursive tree and turns it into SQL, MongoDB and GraphQL as you edit.',
		intro:
			"QueryCraft is a visual query builder. You stack rules and groups, nest them as deep as you like, and a live preview shows the same query as SQL, MongoDB and GraphQL. I built it for one of HNG i14's challenge stages.",
		sections: [
			{
				heading: 'The problem',
				paragraphs: [
					'Filters with nested AND and OR groups are easy to get wrong by hand, and every database wants its own syntax for the same idea. The builder had to handle any depth, stay fast as the tree grows and never produce a query that does not make sense for a field.'
				]
			},
			{
				heading: 'One recursive tree',
				paragraphs: [
					'Everything rests on one type: a node is either a rule or a group, and a group holds more nodes. The group component renders itself for every nested group, so depth costs no extra code, and depth only changes the colour of the group border.'
				]
			},
			{
				heading: 'One way to change it',
				paragraphs: [
					'Every edit in the Zustand store, from adding a rule to dragging a node into another group, goes through one tree walk that returns a new tree and reuses every node it did not touch. Rules and groups are memoised, so editing one condition re-renders that condition and not the whole builder.',
					'I picked Zustand over Redux for the smaller amount of code around recursive updates. The cost is weaker time-travel debugging on deep changes.'
				]
			},
			{
				heading: 'Three outputs, one walk',
				paragraphs: [
					'The SQL, MongoDB and GraphQL generators share the same traversal and only differ in what they write at each rule and group. A validator runs on the same tree: the field must exist, the operator must suit its type, a between range needs a smaller minimum, and empty groups are flagged.'
				]
			},
			{
				heading: 'What came of it',
				paragraphs: [
					'The engine and store are covered by 98 Vitest tests. Queries can be dragged into place with DnD Kit, exported and imported as JSON, and driven from the keyboard.'
				]
			},
			{
				heading: 'What it does not do yet',
				paragraphs: [
					'Queries run in the browser against mock data. A real product would send the tree to a backend and run it there.'
				]
			}
		]
	}
];

export function findCaseStudy(slug: string): CaseStudy | undefined {
	return caseStudies.find((study) => study.slug === slug);
}
