import type { ProjectConfig } from '../types';

export function generateReadme(config: ProjectConfig): string {
    return `# ${config.packageName}

${config.type === 'app' ? 'Application' : 'Package'} description here.

## Development

\`\`\`bash
${config.monorepoConfig.packageManager || 'pnpm'} dev
\`\`\`

## Build

\`\`\`bash
${config.monorepoConfig.packageManager || 'pnpm'} build
\`\`\`
`;
}
