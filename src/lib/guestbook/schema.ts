import * as v from 'valibot';
import { GUESTBOOK_LIMITS } from './limits';
import { GUESTBOOK_FIELDS, type GuestbookEntry, type GuestbookFieldErrors } from './types';

const INVISIBLE = /[\p{Cc}\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/gu;
const LINK =
	/https?:\/\/|www\.|\b[\w-]+\.(?:com|net|org|info|biz|xyz|top|ru|cn|io|co|link|site|online|shop|click|live)\b/i;

export const NO_LINKS_MESSAGE = 'Leave links out of the book.';

export function normaliseLine(value: string): string {
	return value.replace(INVISIBLE, ' ').replace(/\s+/g, ' ').trim();
}

export function containsLink(value: string): boolean {
	return LINK.test(value);
}

const line = (maxLength: number, tooLong: string) =>
	v.pipe(
		v.string(),
		v.transform(normaliseLine),
		v.maxLength(maxLength, tooLong),
		v.check((value) => !containsLink(value), NO_LINKS_MESSAGE)
	);

const fieldsSchema = v.object({
	name: v.pipe(
		line(GUESTBOOK_LIMITS.nameMax, `Keep your name under ${GUESTBOOK_LIMITS.nameMax} characters.`),
		v.nonEmpty('Add your name.')
	),
	from: v.optional(
		line(GUESTBOOK_LIMITS.fromMax, `Keep this under ${GUESTBOOK_LIMITS.fromMax} characters.`),
		''
	),
	note: v.pipe(
		line(GUESTBOOK_LIMITS.noteMax, `Keep your note under ${GUESTBOOK_LIMITS.noteMax} characters.`),
		v.nonEmpty('Write a short note.')
	)
});

const requestSchema = v.object({
	...fieldsSchema.entries,
	website: v.optional(v.string(), ''),
	startedAt: v.pipe(v.number(), v.integer())
});

const entrySchema = v.object({
	id: v.pipe(v.string(), v.nonEmpty()),
	name: v.string(),
	from: v.string(),
	note: v.string(),
	signedAt: v.pipe(v.string(), v.isoTimestamp())
});

export type SignatureFields = v.InferOutput<typeof fieldsSchema>;
export type ParsedSignatureRequest = v.InferOutput<typeof requestSchema>;

type ParseResult<T> =
	| { success: true; data: T }
	| { success: false; fieldErrors: GuestbookFieldErrors };

function parseWith<T extends v.GenericSchema>(
	schema: T,
	input: unknown
): ParseResult<v.InferOutput<T>> {
	const result = v.safeParse(schema, input);
	if (result.success) return { success: true, data: result.output };

	const nested = v.flatten(result.issues).nested ?? {};
	const fieldErrors: GuestbookFieldErrors = {};
	for (const field of GUESTBOOK_FIELDS) {
		const message = nested[field]?.[0];
		if (message) fieldErrors[field] = message;
	}
	return { success: false, fieldErrors };
}

export function parseSignatureFields(input: unknown): ParseResult<SignatureFields> {
	return parseWith(fieldsSchema, input);
}

export function parseSignatureRequest(input: unknown): ParseResult<ParsedSignatureRequest> {
	return parseWith(requestSchema, input);
}

export function parseEntry(input: unknown): GuestbookEntry | null {
	const result = v.safeParse(entrySchema, input);
	return result.success ? result.output : null;
}
