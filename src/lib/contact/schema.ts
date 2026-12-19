import * as v from 'valibot';
import { looksAutomated } from '$lib/forms/bot-check';
import { CONTACT_LIMITS } from './limits';
import { CONTACT_FIELDS, type ContactFieldErrors } from './types';

const fieldsSchema = v.object({
	name: v.optional(
		v.pipe(
			v.string(),
			v.trim(),
			v.maxLength(
				CONTACT_LIMITS.nameMax,
				`Keep your name under ${CONTACT_LIMITS.nameMax} characters.`
			)
		),
		''
	),
	email: v.pipe(
		v.string('Enter your email address.'),
		v.trim(),
		v.nonEmpty('Enter your email address.'),
		v.maxLength(CONTACT_LIMITS.emailMax, 'That email address is too long.'),
		v.email('Enter a valid email address, like name@example.com.')
	),
	message: v.pipe(
		v.string('Write a message.'),
		v.trim(),
		v.nonEmpty('Write a message.'),
		v.minLength(
			CONTACT_LIMITS.messageMin,
			`Tell me a little more (at least ${CONTACT_LIMITS.messageMin} characters).`
		),
		v.maxLength(
			CONTACT_LIMITS.messageMax,
			`Keep your message under ${CONTACT_LIMITS.messageMax} characters.`
		)
	)
});

const requestSchema = v.object({
	...fieldsSchema.entries,
	company: v.optional(v.string(), ''),
	startedAt: v.pipe(v.number(), v.integer()),
	challengeToken: v.pipe(v.string(), v.nonEmpty(), v.maxLength(CONTACT_LIMITS.challengeTokenMax))
});

export type ContactFields = v.InferOutput<typeof fieldsSchema>;
export type ParsedContactRequest = v.InferOutput<typeof requestSchema>;

type ParseResult<T> =
	| { success: true; data: T }
	| { success: false; fieldErrors: ContactFieldErrors };

function toFieldErrors(
	issues: [v.BaseIssue<unknown>, ...v.BaseIssue<unknown>[]]
): ContactFieldErrors {
	const nested = v.flatten(issues).nested ?? {};
	const errors: ContactFieldErrors = {};
	for (const field of CONTACT_FIELDS) {
		const message = nested[field]?.[0];
		if (message) errors[field] = message;
	}
	return errors;
}

function parseWith<T extends v.GenericSchema>(
	schema: T,
	input: unknown
): ParseResult<v.InferOutput<T>> {
	const result = v.safeParse(schema, input);
	return result.success
		? { success: true, data: result.output }
		: { success: false, fieldErrors: toFieldErrors(result.issues) };
}

export function parseContactFields(input: unknown): ParseResult<ContactFields> {
	return parseWith(fieldsSchema, input);
}

export function parseContactRequest(input: unknown): ParseResult<ParsedContactRequest> {
	return parseWith(requestSchema, input);
}

export function isLikelySpam(
	{ company, startedAt }: Pick<ParsedContactRequest, 'company' | 'startedAt'>,
	now = Date.now()
): boolean {
	return looksAutomated({ honeypot: company, startedAt }, CONTACT_LIMITS.minFillMs, now);
}
