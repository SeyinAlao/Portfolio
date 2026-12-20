import { Resend } from 'resend';
import type { ContactFields } from '$lib/contact/schema';

/** Sender on the domain verified in Resend. CONTACT_FROM_EMAIL overrides it, e.g. for a local test account. */
export const DEFAULT_FROM = 'Portfolio <contact@send.seyinalao.dev>';
const NOTICE =
	'Sent through the contact form on seyinalao.dev. The visitor typed this name and address, so neither is verified. Treat links and attachments with the same care as any email from a stranger.';

export interface MailerConfig {
	apiKey: string;
	to: string;
	from: string;
}

function singleLine(value: string): string {
	return value.replace(/\s+/g, ' ').trim();
}

export function composeContactEmail({ name, email, message }: ContactFields) {
	const sender = name ? `${singleLine(name)} <${email}>` : email;
	return {
		subject: `Portfolio enquiry from ${singleLine(name || email)}`,
		text: `From: ${sender}\n\n${message}\n\n--\n${NOTICE}`
	};
}

export async function sendContactEmail(
	fields: ContactFields,
	{ apiKey, to, from }: MailerConfig
): Promise<boolean> {
	const { error } = await new Resend(apiKey).emails.send({
		from,
		to,
		replyTo: fields.email,
		...composeContactEmail(fields)
	});

	if (error) console.error(`Resend rejected the contact email: ${error.name}`);
	return !error;
}
