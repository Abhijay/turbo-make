# turbo-make

A CLI tool to scaffold new apps and packages in monorepos. Automatically detects your monorepo structure and creates properly configured TypeScript projects with all the necessary config files.

## Installation

```bash
# Install globally
npm install -g turbo-make

# Or use with npx (no installation needed)
npx turbo-make app my-app
```

## Usage

```bash
# Create a new app
turbo-make app <name>

# Create a new package
turbo-make package <name>
```

## Examples

```bash
# Create a new app called "my-dashboard"
turbo-make app my-dashboard

# Create a new package called "my-utils"
turbo-make package my-utils
```

## Features

-   **Automatic Detection**: Detects your monorepo structure (apps/packages directories, package manager, package prefix)
-   **TypeScript Ready**: Creates projects with proper TypeScript configuration
-   **ESLint & Prettier**: Includes ESLint and Prettier configuration
-   **Package Manager Aware**: Detects and uses your package manager (pnpm, npm, or yarn)
-   **Flexible**: Works with different monorepo structures

## What Gets Created

For both apps and packages:

-   `package.json` - Configured with standard scripts and dependencies
-   `tsconfig.json` - Extends root config with appropriate settings
-   `.eslintrc` - ESLint configuration matching common TypeScript/React patterns
-   `.gitignore` - Appropriate ignore patterns
-   `README.md` - Basic README template
-   `src/` directory - Source code directory

For packages specifically:

-   `index.ts` - Entry point file at the root
-   `src/index.ts` - Source entry point

## Detection Logic

The tool automatically detects:

1. **Apps/Packages Directories**: Looks for `apps/` or `app/`, `packages/` or `package/`
2. **Package Manager**: Checks for `pnpm-lock.yaml`, `yarn.lock`, or `package-lock.json`
3. **Package Prefix**: Infers from existing packages (e.g., `@cloakedinc/package-name`)
4. **TypeScript Config**: Looks for `tsconfig.json` or `tsconfig.base.json` in root

## Development

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Run tests in watch mode
pnpm test

# Run tests with coverage
pnpm test:coverage

# Build
pnpm build
```

## Testing

The project uses [Vitest](https://vitest.dev/) for testing. Tests are located alongside source files with the `.test.ts` extension.

```bash
# Run all tests
pnpm test:run

# Run tests in watch mode
pnpm test

# Generate coverage report
pnpm test:coverage
```

## License

MIT
