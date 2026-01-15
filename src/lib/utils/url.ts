// converts object to url searchparams
export function buildQueryString(
	params: Record<string, string | number | boolean | null | undefined>
): string {
	const searchParams = new URLSearchParams();

	Object.entries(params).forEach(([key, value]) => {
		if (value !== undefined && value !== null && value !== '') {
			if (Array.isArray(value)) {
				value.forEach((v) => searchParams.append(key, String(v)));
			} else {
				searchParams.set(key, String(value));
			}
		}
	});

	const query = searchParams.toString();
	return query ? `?${query}` : '';
}

// update search param

export function updateSearchParam(
	current: URLSearchParams,
	key: string,
	value: string | null
): URLSearchParams {
	const params = new URLSearchParams(current);
}
