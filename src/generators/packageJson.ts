import type { ProjectConfig } from '../types';
import { detectPackageManagerVersion } from '../detection';

const ROOT_DIR = process.cwd();

export function generatePackageJson(config: ProjectConfig): string {
    const ignorePath = '../../.gitignore';
    const detectedPackageManager = detectPackageManagerVersion();

    const basePackageJson: any = {
        name: config.packageName,
        version: '1.0.0',
        private: config.type === 'app',
        scripts: {
            'check-types': 'tsc --noEmit',
            lint: `eslint ./ --ext .ts,.tsx --ignore-path ${ignorePath} --resolve-plugins-relative-to .`,
            'lint:fix': `eslint ./ --ext .ts,.tsx --ignore-path ${ignorePath} --fix`,
            format: `prettier . --ignore-path ${ignorePath} --check`,
            'format:fix': `prettier . --ignore-path ${ignorePath} --write`,
        },
    };

    if (detectedPackageManager) {
        basePackageJson.packageManager = detectedPackageManager;
    }

    if (config.type === 'app') {
        return JSON.stringify(
            {
                ...basePackageJson,
                type: 'module',
                scripts: {
                    ...basePackageJson.scripts,
                    dev: 'echo "Add your dev script here"',
                },
            },
            null,
            4
        );
    }

    return JSON.stringify(
        {
            ...basePackageJson,
            type: 'module',
            main: './src/index.ts',
            exports: {
                '.': './src/index.ts',
            },
            scripts: {
                ...basePackageJson.scripts,
                build: 'echo "Add your build script here"',
                dev: 'echo "Add your dev script here"',
            },
            keywords: [config.kebabName, 'monorepo'],
            author: '',
            license: 'ISC',
        },
        null,
        4
    );
}
