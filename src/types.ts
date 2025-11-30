export type ProjectType = 'app' | 'package';

export interface MonorepoConfig {
    appsDir?: string;
    packagesDir?: string;
    packageManager?: 'pnpm' | 'npm' | 'yarn';
    packagePrefix?: string;
    tsconfigExtends?: string;
    baseTsConfig?: any;
    baseEslintConfig?: any;
}

export interface ProjectConfig {
    name: string;
    type: ProjectType;
    kebabName: string;
    packageName: string;
    dir: string;
    monorepoConfig: MonorepoConfig;
}
