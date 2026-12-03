import { Resend } from 'resend';
import type { ContactFields } from '$lib/contact/schema';

const FROM = 'Portfolio <onboarding@resend.dev>';

export interface MailerConfig {
	apiKey: string;
	to: string;
}

function singleLine(value: string): string {
	return value.replace(/\s+/g, ' ').trim();
}

export async function sendContactEmail(
	{ name, email, message }: ContactFields,
	{ apiKey, to }: MailerConfig
): Promise<boolean> {
	const sender = name ? `${singleLine(name)} <${email}>` : email;
	const { error } = await new Resend(apiKey).emails.send({
		from: FROM,
		to,
		replyTo: email,
		subject: `Portfolio enquiry from ${singleLine(name || email)}`,
		text: `From: ${sender}\n\n${message}`
	});

	if (error) console.error(`Resend rejected the contact email: ${error.name}`);
	return !error;
}
