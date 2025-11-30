import type { ProjectConfig } from '../types';

export function generateEslintrc(config: ProjectConfig): string {
    const { baseEslintConfig } = config.monorepoConfig;

    // If we have a base ESLint config, use it as the foundation
    if (baseEslintConfig) {
        const eslintConfig: any = {
            ...baseEslintConfig,
            root: true,
        };

        // Update parserOptions to point to local tsconfig
        if (eslintConfig.parserOptions) {
            eslintConfig.parserOptions = {
                ...eslintConfig.parserOptions,
                project: './tsconfig.json',
            };
        }

        // Update import resolver to point to local tsconfig
        if (eslintConfig.settings?.['import/resolver']?.typescript) {
            eslintConfig.settings = {
                ...eslintConfig.settings,
                'import/resolver': {
                    ...eslintConfig.settings['import/resolver'],
                    typescript: {
                        ...eslintConfig.settings['import/resolver'].typescript,
                        project: './tsconfig.json',
                    },
                },
            };
        }

        // Update ignore patterns based on project type
        if (config.type === 'app') {
            eslintConfig.ignorePatterns = [
                ...(baseEslintConfig.ignorePatterns || []),
                'build/',
                'dist/',
                'dist-electron/',
                'release/',
            ];
        } else {
            eslintConfig.ignorePatterns = [...(baseEslintConfig.ignorePatterns || []), 'dist/'];
        }

        return JSON.stringify(eslintConfig, null, 4);
    }

    // Fallback to sensible defaults if no base config found
    const defaultConfig = {
        root: true,
        env: {
            browser: true,
            es6: true,
            node: true,
        },
        extends: ['eslint:recommended', 'prettier'],
        parser: '@typescript-eslint/parser',
        parserOptions: {
            project: './tsconfig.json',
            ecmaVersion: 2022,
            sourceType: 'module',
        },
        ignorePatterns:
            config.type === 'app'
                ? ['build/', 'dist/', 'dist-electron/', 'node_modules/', 'release/']
                : ['build/', 'dist/', 'node_modules/'],
        rules: {},
    };

    return JSON.stringify(defaultConfig, null, 4);
}
