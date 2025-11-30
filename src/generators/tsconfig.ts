import type { ProjectConfig } from '../types';

export function generateTsConfig(config: ProjectConfig): string {
    const { tsconfigExtends, baseTsConfig } = config.monorepoConfig;
    const baseCompilerOptions = baseTsConfig?.compilerOptions || {};

    if (config.type === 'app') {
        const appConfig: any = {
            extends: tsconfigExtends || '../../tsconfig.json',
            compilerOptions: {
                tsBuildInfoFile: './node_modules/.tmp/tsconfig.tsbuildinfo',
                baseUrl: '.',
                noEmit: true,
                ...baseCompilerOptions,
                // Override with app-specific settings
                target: baseCompilerOptions.target || 'ESNext',
                useDefineForClassFields: baseCompilerOptions.useDefineForClassFields ?? true,
                lib: baseCompilerOptions.lib || ['DOM', 'DOM.Iterable', 'ESNext'],
                jsx: baseCompilerOptions.jsx || 'react-jsx',
                isolatedModules: baseCompilerOptions.isolatedModules ?? true,
                typeRoots: baseCompilerOptions.typeRoots || ['./node_modules/@types', './@types'],
                paths: {
                    'src/*': ['src/*'],
                    ...(baseCompilerOptions.paths || {}),
                },
            },
            include: baseTsConfig?.include || ['src/**/*', '@types'],
            exclude: baseTsConfig?.exclude || ['node_modules', 'build', 'dist'],
        };

        // Remove noEmit override if base config has it set differently
        if (baseCompilerOptions.noEmit !== undefined) {
            appConfig.compilerOptions.noEmit = baseCompilerOptions.noEmit;
        }

        return JSON.stringify(appConfig, null, 4);
    }

    // Package config
    const packageConfig: any = {
        extends: tsconfigExtends || '../../tsconfig.json',
        tsBuildInfoFile: './node_modules/.tmp/tsconfig.tsbuildinfo',
        compilerOptions: {
            outDir: './dist',
            rootDir: './',
            declaration: true,
            declarationMap: true,
            ...baseCompilerOptions,
            // Override with package-specific settings
            lib: baseCompilerOptions.lib || ['DOM', 'esnext'],
        },
        include: baseTsConfig?.include || ['./src/**/*', 'index.ts'],
        exclude: baseTsConfig?.exclude || ['node_modules', 'dist'],
    };

    return JSON.stringify(packageConfig, null, 4);
}
