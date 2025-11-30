import { describe, it, expect } from 'vitest';
import { toKebabCase } from '../src/utils';

describe('utils', () => {
    describe('toKebabCase', () => {
        it('should convert camelCase to kebab-case', () => {
            expect(toKebabCase('myPackage')).toBe('my-package');
            expect(toKebabCase('myNewPackage')).toBe('my-new-package');
        });

        it('should convert PascalCase to kebab-case', () => {
            expect(toKebabCase('MyPackage')).toBe('my-package');
            expect(toKebabCase('MyNewPackage')).toBe('my-new-package');
        });

        it('should handle spaces', () => {
            expect(toKebabCase('my package')).toBe('my-package');
            expect(toKebabCase('my new package')).toBe('my-new-package');
        });

        it('should handle underscores', () => {
            expect(toKebabCase('my_package')).toBe('my-package');
            expect(toKebabCase('my_new_package')).toBe('my-new-package');
        });

        it('should handle mixed case', () => {
            expect(toKebabCase('myPackageName')).toBe('my-package-name');
            expect(toKebabCase('MyPackageName')).toBe('my-package-name');
        });

        it('should handle already kebab-case', () => {
            expect(toKebabCase('my-package')).toBe('my-package');
        });

        it('should handle empty string', () => {
            expect(toKebabCase('')).toBe('');
        });
    });
});
