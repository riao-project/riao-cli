import 'jasmine';
import {
	assertValidKebabCase,
	toDatabaseVariableName,
	toKebabCase,
} from '../../src/utils/string-utils/kebab';

describe('kebab string utilities', () => {
	it('converts supported names to kebab-case', () => {
		for (const name of ['blog-post', 'blog_post', 'BlogPost', 'blogPost']) {
			expect(toKebabCase(name)).toBe('blog-post');
		}
		expect(toKebabCase('HTTPServer2')).toBe('http-server2');
	});

	it('checks the converted name without changing it', () => {
		expect(() => assertValidKebabCase('audit-log2')).not.toThrow();
		expect(() => assertValidKebabCase(toKebabCase('audit_log2')))
			.not.toThrow();
		for (const name of ['', '123', 'bad--name', 'bad name', 'BlogPost']) {
			expect(() => assertValidKebabCase(name)).toThrowError(
				/Feature and database names/
			);
		}
	});

	it('converts kebab database names to camelCase variable names', () => {
		expect(toDatabaseVariableName('main')).toBe('maindb');
		expect(toDatabaseVariableName('audit-log')).toBe('auditLogDb');
		expect(toDatabaseVariableName('my-sql-db')).toBe('mySqlDb');
	});
});
