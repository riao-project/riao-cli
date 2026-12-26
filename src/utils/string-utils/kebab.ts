export function toKebabCase(name: string): string {
	if (typeof name !== 'string') {
		throw new Error('A feature name is required.');
	}

	return name
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
		.replace(/([a-z0-9])([A-Z])/g, '$1-$2')
		.replace(/_/g, '-')
		.toLowerCase();
}

export function assertValidKebabCase(name: string): void {
	if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
		throw new Error(
			'Feature and database names must use letters, ' +
				'numbers, and single separators (kebab-case, snake_case, ' +
				'or PascalCase), and must start with a letter.'
		);
	}
}

export function toDatabaseVariableName(kebabName: string): string {
	if (kebabName === 'main') {
		return 'maindb';
	}

	const camelCase = kebabName.replace(/-([a-z0-9])/g, (_, c: string) =>
		c.toUpperCase()
	);

	// If already ends with Db, don't add another suffix
	if (camelCase.endsWith('Db')) {
		return camelCase;
	}

	return camelCase + 'Db';
}
