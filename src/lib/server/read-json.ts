/** Parses a JSON body no larger than `maxBytes`, or returns undefined. */
export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
	const declaredLength = Number(request.headers.get('content-length') ?? 0);
	if (declaredLength > maxBytes) return undefined;
	const body = await request.text();
	if (body.length > maxBytes) return undefined;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}
