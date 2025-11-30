import { existsSync, readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import type { MonorepoConfig } from './types';

const ROOT_DIR = process.cwd();

export function detectPackagePrefix(): string | undefined {
    // Check packages directory
    const packagesDir = join(ROOT_DIR, 'packages');
    if (existsSync(packagesDir)) {
        try {
            const dirs = readdirSync(packagesDir, { withFileTypes: true })
                .filter(dirent => dirent.isDirectory())
                .map(dirent => dirent.name);

            for (const dir of dirs) {
                const pkgPath = join(packagesDir, dir, 'package.json');
                if (existsSync(pkgPath)) {
                    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
                    if (pkg.name && pkg.name.includes('/')) {
                        return pkg.name.split('/')[0];
                    }
                }
            }
        } catch (e) {
            // Ignore errors
        }
    }

    // Check apps directory
    const appsDir = join(ROOT_DIR, 'apps');
    if (existsSync(appsDir)) {
        try {
            const dirs = readdirSync(appsDir, { withFileTypes: true })
                .filter(dirent => dirent.isDirectory())
                .map(dirent => dirent.name);

            for (const dir of dirs) {
                const pkgPath = join(appsDir, dir, 'package.json');
                if (existsSync(pkgPath)) {
                    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
                    if (pkg.name && pkg.name.includes('/')) {
                        return pkg.name.split('/')[0];
                    }
                }
            }
        } catch (e) {
            // Ignore errors
        }
    }

    return undefined;
}

export function readRootTsConfig(): any {
    const tsconfigPath = join(ROOT_DIR, 'tsconfig.json');
    const tsconfigBasePath = join(ROOT_DIR, 'tsconfig.base.json');

    let configPath: string | null = null;
    if (existsSync(tsconfigPath)) {
        configPath = tsconfigPath;
    } else if (existsSync(tsconfigBasePath)) {
        configPath = tsconfigBasePath;
    }

    if (configPath) {
        try {
            return JSON.parse(readFileSync(configPath, 'utf-8'));
        } catch (e) {
            // Ignore errors
        }
    }

    return null;
}

export function readRootEslintConfig(): any {
    const eslintPaths = [
        join(ROOT_DIR, '.eslintrc'),
        join(ROOT_DIR, '.eslintrc.json'),
        join(ROOT_DIR, '.eslintrc.js'),
        join(ROOT_DIR, '.eslintrc.cjs'),
        join(ROOT_DIR, 'eslint.config.js'),
    ];

    for (const eslintPath of eslintPaths) {
        if (existsSync(eslintPath)) {
            try {
                if (eslintPath.endsWith('.js') || eslintPath.endsWith('.cjs')) {
                    // For JS configs, we can't easily parse them, so return null
                    // The user will need to manually configure or we use defaults
                    return null;
                }
                return JSON.parse(readFileSync(eslintPath, 'utf-8'));
            } catch (e) {
                // Ignore errors
            }
        }
    }

    return null;
}

export function detectPackageManagerVersion(): string | undefined {
    const rootPackageJsonPath = join(ROOT_DIR, 'package.json');
    if (existsSync(rootPackageJsonPath)) {
        try {
            const rootPkg = JSON.parse(readFileSync(rootPackageJsonPath, 'utf-8'));
            if (rootPkg.packageManager) {
                return rootPkg.packageManager;
            }
        } catch (e) {
            // Ignore errors
        }
    }
    return undefined;
}

export function detectMonorepoConfig(): MonorepoConfig {
    const config: MonorepoConfig = {
        appsDir: 'apps',
        packagesDir: 'packages',
    };

    // Try to detect from existing structure
    if (existsSync(join(ROOT_DIR, 'apps'))) {
        config.appsDir = 'apps';
    } else if (existsSync(join(ROOT_DIR, 'app'))) {
        config.appsDir = 'app';
    }

    if (existsSync(join(ROOT_DIR, 'packages'))) {
        config.packagesDir = 'packages';
    } else if (existsSync(join(ROOT_DIR, 'package'))) {
        config.packagesDir = 'package';
    }

    // Detect package manager
    if (existsSync(join(ROOT_DIR, 'pnpm-lock.yaml'))) {
        config.packageManager = 'pnpm';
    } else if (existsSync(join(ROOT_DIR, 'yarn.lock'))) {
        config.packageManager = 'yarn';
    } else if (existsSync(join(ROOT_DIR, 'package-lock.json'))) {
        config.packageManager = 'npm';
    }

    // Detect package prefix intelligently
    config.packagePrefix = detectPackagePrefix();

    // Read root tsconfig
    const rootTsConfig = readRootTsConfig();
    if (rootTsConfig) {
        config.baseTsConfig = rootTsConfig;
        if (existsSync(join(ROOT_DIR, 'tsconfig.json'))) {
            config.tsconfigExtends = '../../tsconfig.json';
        } else if (existsSync(join(ROOT_DIR, 'tsconfig.base.json'))) {
            config.tsconfigExtends = '../../tsconfig.base.json';
        }
    }

    // Read root eslint config
    config.baseEslintConfig = readRootEslintConfig();

    return config;
}
