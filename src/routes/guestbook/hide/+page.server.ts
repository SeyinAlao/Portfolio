import { error, fail } from '@sveltejs/kit';
import { openGuestbook, type Guestbook } from '$lib/server/guestbook';
import type { Actions, PageServerLoad } from './$types';

export const prerender = false;

function guestbook(): Guestbook {
	const book = openGuestbook();
	if (!book) error(503, 'The visitors’ book is not connected yet.');
	return book;
}

export const load: PageServerLoad = async ({ url, setHeaders }) => {
	setHeaders({ 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });

	const id = url.searchParams.get('note') ?? '';
	const signature = url.searchParams.get('sig') ?? '';
	const book = guestbook();
	const entry = (await book.canHide(id, signature)) ? await book.find(id) : null;
	if (!entry) error(404, 'This link doesn’t match a note in the book.');

	return { entry, signature };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('note') ?? '');
		const signature = String(form.get('sig') ?? '');
		const book = guestbook();

		if (!(await book.canHide(id, signature))) return fail(403, { hidden: false });
		await book.hide(id);
		return { hidden: true };
	}
};
