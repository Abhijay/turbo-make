#!/usr/bin/env node

import { scaffoldProject } from './scaffold';
import type { ProjectType } from './types';

function main(): void {
    const args = process.argv.slice(2);
    const typeArg = args[0]?.toLowerCase();

    if (typeArg === 'app' || typeArg === 'package') {
        const name = args[1];
        if (!name) {
            console.error('Error: Please provide a name for the project');
            console.error(`Usage: turbo-make ${typeArg} <name>`);
            process.exit(1);
        }
        scaffoldProject(typeArg as ProjectType, name);
    } else {
        console.log('Usage:');
        console.log('  turbo-make app <name>     - Create a new app');
        console.log('  turbo-make package <name> - Create a new package');
        console.log('\nExample:');
        console.log('  turbo-make app my-new-app');
        console.log('  turbo-make package my-new-package');
        console.log('\nThe tool will automatically detect your monorepo structure.');
        process.exit(1);
    }
}

main();
