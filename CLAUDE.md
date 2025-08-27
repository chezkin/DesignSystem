# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React component library project built with:
- **React 19** + TypeScript
- **Vite** for development and build tooling 
- **Storybook** for component development and documentation
- **pnpm** as package manager (uses pnpm-lock.yaml)

## Common Commands

### Development
```bash
pnpm dev                 # Start Vite development server
pnpm storybook          # Start Storybook dev server on port 6006
```

### Build & Quality
```bash
pnpm build              # TypeScript compilation + Vite build
pnpm build-storybook    # Build static Storybook
pnpm lint               # Run ESLint
pnpm preview            # Preview production build
```

### Package Management
Use `pnpm` instead of `npm` or `yarn` for all package operations.

## Architecture

### Component Development
- Components should be developed in Storybook first
- Stories follow the pattern: `**/*.stories.@(js|jsx|mjs|ts|tsx)`
- MDX documentation supported: `**/*.mdx`

### Storybook Configuration
- **Addons enabled**: Chromatic, Docs, Onboarding, A11y, Vitest, Designs
- **Framework**: React + Vite
- Stories are automatically discovered in `src/` directory
- Control matchers configured for color and date properties

### TypeScript Setup
- Uses project references with `tsconfig.app.json` and `tsconfig.node.json`
- Strict mode enabled with additional linting rules
- JSX compilation set to `react-jsx`
- ES2022 target with DOM libraries

### Dependencies
- **UI**: classnames, react-icons available
- **Testing**: Vitest with browser testing and Playwright
- **Quality**: ESLint with React, TypeScript, and Storybook plugins

### File Structure
- `src/` - Main source code
- `.storybook/` - Storybook configuration
- `storybook-static/` - Built Storybook output
- `public/` - Static assets

## Development Notes

Current branch status shows deleted story files, indicating this may be in a transition state from template to custom component library.

Use TypeScript strict mode settings - the project has strict linting enabled including unused locals/parameters checking.