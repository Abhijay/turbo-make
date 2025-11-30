import type { ProjectConfig } from '../types';

export function generateGitignore(config: ProjectConfig): string {
    if (config.type === 'app') {
        return `# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

release
.vscode/.debug.env
package-lock.json
pnpm-lock.yaml
yarn.lock
dist-electron

# Auto-generated type definitions
public/automation-types.d.ts
`;
    }

    return `# Generated type bundles
dist/
.temp/

# Node modules
node_modules/

# Build artifacts
*.tsbuildinfo
`;
}
