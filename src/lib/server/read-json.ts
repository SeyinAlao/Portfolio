export function isJsonRequest(request: Request): boolean {
	const type = request.headers.get('content-type') ?? '';
	return type.split(';')[0].trim().toLowerCase() === 'application/json';
}

/**
 * Parses a JSON body of at most `maxBytes`, or returns undefined. The body is read as a stream and
 * abandoned once it passes the limit, so a missing or false Content-Length cannot make it buffer more.
 */
export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
	if (Number(request.headers.get('content-length') ?? 0) > maxBytes || !request.body) {
		return undefined;
	}

	const reader = request.body.getReader();
	const decoder = new TextDecoder();
	let text = '';
	let size = 0;
	for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
		size += chunk.value.byteLength;
		if (size > maxBytes) {
			await reader.cancel();
			return undefined;
		}
		text += decoder.decode(chunk.value, { stream: true });
	}

	try {
		return JSON.parse(text + decoder.decode());
	} catch {
		return undefined;
	}
}
