import { describe, it, expect } from 'vitest';
import { generateTsConfig } from '../../src/generators/tsconfig';
import type { ProjectConfig } from '../../src/types';

describe('generators/tsconfig', () => {
    const createMockConfig = (type: 'app' | 'package', baseTsConfig?: any): ProjectConfig => ({
        name: 'test-project',
        type,
        kebabName: 'test-project',
        packageName: 'test-project',
        dir: `packages/test-project`,
        monorepoConfig: {
            appsDir: 'apps',
            packagesDir: 'packages',
            tsconfigExtends: '../../tsconfig.json',
            baseTsConfig,
        },
    });

    describe('generateTsConfig for packages', () => {
        it('should generate package tsconfig with base config', () => {
            const baseConfig = {
                compilerOptions: {
                    target: 'esnext',
                    module: 'ES2022',
                    lib: ['esnext'],
                },
            };

            const config = createMockConfig('package', baseConfig);
            const result = generateTsConfig(config);
            const parsed = JSON.parse(result);

            expect(parsed.extends).toBe('../../tsconfig.json');
            expect(parsed.compilerOptions.outDir).toBe('./dist');
            expect(parsed.compilerOptions.rootDir).toBe('./');
            expect(parsed.compilerOptions.declaration).toBe(true);
            expect(parsed.compilerOptions.declarationMap).toBe(true);
            expect(parsed.compilerOptions.target).toBe('esnext');
            expect(parsed.compilerOptions.module).toBe('ES2022');
        });

        it('should generate package tsconfig without base config', () => {
            const config = createMockConfig('package');
            const result = generateTsConfig(config);
            const parsed = JSON.parse(result);

            expect(parsed.extends).toBe('../../tsconfig.json');
            expect(parsed.compilerOptions.outDir).toBe('./dist');
            expect(parsed.compilerOptions.lib).toEqual(['DOM', 'esnext']);
        });
    });

    describe('generateTsConfig for apps', () => {
        it('should generate app tsconfig with base config', () => {
            const baseConfig = {
                compilerOptions: {
                    target: 'esnext',
                    lib: ['DOM', 'esnext'],
                },
            };

            const config = createMockConfig('app', baseConfig);
            const result = generateTsConfig(config);
            const parsed = JSON.parse(result);

            expect(parsed.extends).toBe('../../tsconfig.json');
            expect(parsed.compilerOptions.noEmit).toBe(true);
            expect(parsed.compilerOptions.baseUrl).toBe('.');
            expect(parsed.compilerOptions.target).toBe('esnext');
            expect(parsed.compilerOptions.lib).toEqual(['DOM', 'esnext']);
        });

        it('should include paths for apps', () => {
            const config = createMockConfig('app');
            const result = generateTsConfig(config);
            const parsed = JSON.parse(result);

            expect(parsed.compilerOptions.paths).toHaveProperty('src/*');
        });
    });
});
