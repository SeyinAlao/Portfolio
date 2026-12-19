import { Resend } from 'resend';
import type { GuestbookEntry } from '$lib/guestbook/types';
import type { MailerConfig } from '$lib/server/contact-mailer';

const FROM = "Visitors' book <onboarding@resend.dev>";

export async function sendSignatureNotice(
	{ name, from, note }: GuestbookEntry,
	hideUrl: string,
	{ apiKey, to }: MailerConfig
): Promise<void> {
	const signature = from ? `${name}, ${from}` : name;
	const { error } = await new Resend(apiKey).emails.send({
		from: FROM,
		to,
		subject: `${name} signed your visitors' book`,
		text: `${note}\n\n${signature}\n\nTo take this note off the site, open:\n${hideUrl}\n`
	});
	if (error) throw new Error(`Resend rejected the guestbook notice: ${error.name}`);
}
