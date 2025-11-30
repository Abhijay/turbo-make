import { describe, it, expect, beforeEach, vi } from 'vitest';
import { generatePackageJson } from '../../src/generators/packageJson';
import type { ProjectConfig } from '../../src/types';
import * as detection from '../../src/detection';

vi.mock('../../src/detection', () => ({
    detectPackageManagerVersion: vi.fn(),
}));

describe('generators/packageJson', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    const createMockConfig = (type: 'app' | 'package', packagePrefix?: string): ProjectConfig => ({
        name: 'test-project',
        type,
        kebabName: 'test-project',
        packageName: packagePrefix ? `${packagePrefix}/test-project` : 'test-project',
        dir: `packages/test-project`,
        monorepoConfig: {
            appsDir: 'apps',
            packagesDir: 'packages',
            packageManager: 'pnpm',
            packagePrefix,
        },
    });

    describe('generatePackageJson for packages', () => {
        it('should generate package.json with prefix', () => {
            vi.mocked(detection.detectPackageManagerVersion).mockReturnValue('pnpm@10.12.4');
            const config = createMockConfig('package', '@test');
            const result = generatePackageJson(config);
            const parsed = JSON.parse(result);

            expect(parsed.name).toBe('@test/test-project');
            expect(parsed.type).toBe('module');
            expect(parsed.main).toBe('./src/index.ts');
            expect(parsed.exports).toEqual({ '.': './src/index.ts' });
            expect(parsed.private).toBe(false);
            expect(parsed.packageManager).toBe('pnpm@10.12.4');
        });

        it('should generate package.json without prefix', () => {
            vi.mocked(detection.detectPackageManagerVersion).mockReturnValue(undefined);
            const config = createMockConfig('package');
            const result = generatePackageJson(config);
            const parsed = JSON.parse(result);

            expect(parsed.name).toBe('test-project');
            expect(parsed.packageManager).toBeUndefined();
        });

        it('should include all required scripts', () => {
            vi.mocked(detection.detectPackageManagerVersion).mockReturnValue('pnpm@10.12.4');
            const config = createMockConfig('package');
            const result = generatePackageJson(config);
            const parsed = JSON.parse(result);

            expect(parsed.scripts).toHaveProperty('check-types');
            expect(parsed.scripts).toHaveProperty('lint');
            expect(parsed.scripts).toHaveProperty('lint:fix');
            expect(parsed.scripts).toHaveProperty('format');
            expect(parsed.scripts).toHaveProperty('format:fix');
            expect(parsed.scripts).toHaveProperty('build');
            expect(parsed.scripts).toHaveProperty('dev');
        });
    });

    describe('generatePackageJson for apps', () => {
        it('should generate app package.json', () => {
            vi.mocked(detection.detectPackageManagerVersion).mockReturnValue('pnpm@10.12.4');
            const config = createMockConfig('app', '@test');
            const result = generatePackageJson(config);
            const parsed = JSON.parse(result);

            expect(parsed.name).toBe('@test/test-project');
            expect(parsed.type).toBe('module');
            expect(parsed.private).toBe(true);
            expect(parsed.main).toBeUndefined();
            expect(parsed.exports).toBeUndefined();
            expect(parsed.scripts).toHaveProperty('dev');
        });
    });
});
