import { describe, it, expect, beforeEach, vi } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'fs';
import { detectPackagePrefix, detectPackageManagerVersion } from '../src/detection';

// Mock fs module
vi.mock('fs', () => ({
    existsSync: vi.fn(),
    readFileSync: vi.fn(),
    readdirSync: vi.fn(),
    mkdirSync: vi.fn(),
    writeFileSync: vi.fn(),
}));

describe('detection', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('detectPackagePrefix', () => {
        it('should detect package prefix from packages directory', () => {
            vi.mocked(existsSync).mockImplementation((path: string) => {
                const pathStr = String(path);
                return (
                    pathStr.includes('packages') && (pathStr.endsWith('packages') || pathStr.includes('package.json'))
                );
            });

            vi.mocked(readdirSync).mockReturnValue([{ isDirectory: () => true, name: 'my-package' }] as any);

            vi.mocked(readFileSync).mockReturnValue(JSON.stringify({ name: '@test/my-package' }));

            const prefix = detectPackagePrefix();
            expect(prefix).toBe('@test');
        });

        it('should detect package prefix from apps directory', () => {
            vi.mocked(existsSync).mockImplementation((path: string) => {
                const pathStr = String(path);
                return pathStr.includes('apps') && (pathStr.endsWith('apps') || pathStr.includes('package.json'));
            });

            vi.mocked(readdirSync).mockReturnValue([{ isDirectory: () => true, name: 'my-app' }] as any);

            vi.mocked(readFileSync).mockReturnValue(JSON.stringify({ name: '@test/my-app' }));

            const prefix = detectPackagePrefix();
            expect(prefix).toBe('@test');
        });

        it('should return undefined if no prefix found', () => {
            vi.mocked(existsSync).mockReturnValue(false);
            const prefix = detectPackagePrefix();
            expect(prefix).toBeUndefined();
        });

        it('should return undefined if package name has no prefix', () => {
            vi.mocked(existsSync).mockImplementation((path: string) => {
                return path === 'packages' || path === 'packages/my-package/package.json';
            });

            vi.mocked(readdirSync).mockReturnValue([{ isDirectory: () => true, name: 'my-package' }] as any);

            vi.mocked(readFileSync).mockReturnValue(JSON.stringify({ name: 'my-package' }));

            const prefix = detectPackagePrefix();
            expect(prefix).toBeUndefined();
        });
    });

    describe('detectPackageManagerVersion', () => {
        it('should detect package manager from root package.json', () => {
            vi.mocked(existsSync).mockReturnValue(true);
            vi.mocked(readFileSync).mockReturnValue(JSON.stringify({ packageManager: 'pnpm@10.12.4' }));

            const version = detectPackageManagerVersion();
            expect(version).toBe('pnpm@10.12.4');
        });

        it('should return undefined if package.json does not exist', () => {
            vi.mocked(existsSync).mockReturnValue(false);
            const version = detectPackageManagerVersion();
            expect(version).toBeUndefined();
        });

        it('should return undefined if packageManager field is missing', () => {
            vi.mocked(existsSync).mockReturnValue(true);
            vi.mocked(readFileSync).mockReturnValue(JSON.stringify({}));

            const version = detectPackageManagerVersion();
            expect(version).toBeUndefined();
        });
    });
});
