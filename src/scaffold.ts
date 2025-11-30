import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import type { ProjectType, ProjectConfig } from './types';
import { detectMonorepoConfig } from './detection';
import { toKebabCase } from './utils';
import {
    generatePackageJson,
    generateTsConfig,
    generateEslintrc,
    generateGitignore,
    generateReadme,
} from './generators';

const ROOT_DIR = process.cwd();

function getProjectConfig(type: ProjectType, name: string, monorepoConfig: any): ProjectConfig {
    const kebabName = toKebabCase(name);
    const packageName = monorepoConfig.packagePrefix ? `${monorepoConfig.packagePrefix}/${kebabName}` : kebabName;

    const parentDir = type === 'app' ? monorepoConfig.appsDir || 'apps' : monorepoConfig.packagesDir || 'packages';

    const dir = join(ROOT_DIR, parentDir, kebabName);

    return {
        name,
        type,
        kebabName,
        packageName,
        dir,
        monorepoConfig,
    };
}

function createDirectory(dir: string): void {
    if (existsSync(dir)) {
        throw new Error(`Directory ${dir} already exists`);
    }
    mkdirSync(dir, { recursive: true });
}

function generateIndexTs(type: ProjectType): string {
    if (type === 'package') {
        return `// Export your package's public API here
export {};
`;
    }
    return '';
}

export function scaffoldProject(type: ProjectType, name: string): void {
    const monorepoConfig = detectMonorepoConfig();
    const config = getProjectConfig(type, name, monorepoConfig);

    console.log(`Creating ${type}: ${config.packageName}...`);
    console.log(`Directory: ${config.dir}`);
    console.log(`Detected package manager: ${monorepoConfig.packageManager}`);

    // Ensure parent directories exist
    const parentDir =
        type === 'app'
            ? join(ROOT_DIR, monorepoConfig.appsDir || 'apps')
            : join(ROOT_DIR, monorepoConfig.packagesDir || 'packages');

    if (!existsSync(parentDir)) {
        mkdirSync(parentDir, { recursive: true });
    }

    createDirectory(config.dir);

    if (config.type === 'app') {
        mkdirSync(join(config.dir, 'src'), { recursive: true });
    } else {
        mkdirSync(join(config.dir, 'src'), { recursive: true });
        writeFileSync(join(config.dir, 'index.ts'), generateIndexTs(config.type));
    }

    writeFileSync(join(config.dir, 'package.json'), generatePackageJson(config));
    writeFileSync(join(config.dir, 'tsconfig.json'), generateTsConfig(config));
    writeFileSync(join(config.dir, '.eslintrc'), generateEslintrc(config));
    writeFileSync(join(config.dir, '.gitignore'), generateGitignore(config));
    writeFileSync(join(config.dir, 'README.md'), generateReadme(config));

    if (config.type === 'package') {
        writeFileSync(join(config.dir, 'src', 'index.ts'), generateIndexTs(config.type));
    }

    const parentDirName = type === 'app' ? monorepoConfig.appsDir || 'apps' : monorepoConfig.packagesDir || 'packages';

    console.log(`\n✅ Successfully created ${type}: ${config.packageName}`);
    console.log(`\nNext steps:`);
    console.log(`  1. cd ${parentDirName}/${config.kebabName}`);
    console.log(`  2. ${monorepoConfig.packageManager || 'pnpm'} install`);
    console.log(`  3. Start developing!`);
}
