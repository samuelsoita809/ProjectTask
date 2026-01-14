# Monorepo Management with Turborepo in XSP Projects

## Overview
Monorepos manage multiple packages in a single repository, enabling better code sharing, dependency management, and team collaboration. Turborepo provides build orchestration and caching for optimal performance.

## Project Structure

```
property-project/
├── frontend/           # React/Next.js application
├── backend/            # Node.js/Express API server
├── shared/             # Shared TypeScript types and utilities
├── docs/               # Documentation and guides
├── package.json        # Root package.json with workspace config
├── turbo.json          # Turborepo configuration
└── README.md
```

## Turborepo Configuration

### turbo.json

```json
{
  "$schema": "https://turborepo.dev/schema.json",
  "ui": "tui",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "inputs": ["$TURBO_DEFAULT$", ".env*"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "check-types": {
      "dependsOn": ["^check-types"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["^test"],
      "inputs": ["src/**/*.ts", "src/**/*.tsx", "tests/**/*.ts", "**/*.test.ts"]
    }
  }
}
```

### Root package.json

```json
{
  "name": "property-project",
  "private": true,
  "scripts": {
    "build": "turbo run build",
    "dev": "turbo run dev",
    "lint": "turbo run lint",
    "test": "turbo run test",
    "clean": "turbo run clean",
    "dev:frontend": "turbo run dev --filter=frontend",
    "dev:backend": "turbo run dev --filter=backend",
    "build:frontend": "turbo run build --filter=frontend",
    "build:backend": "turbo run build --filter=backend",
    "test:frontend": "turbo run test --filter=frontend",
    "test:backend": "turbo run test --filter=backend"
  },
  "devDependencies": {
    "turbo": "^2.7.4",
    "typescript": "5.9.2",
    "prettier": "^3.7.4"
  },
  "engines": {
    "node": ">=18"
  },
  "packageManager": "npm@11.6.4",
  "workspaces": [
    "frontend",
    "backend",
    "shared/*"
  ]
}
```

## Package Organization

### Frontend Package (React/Next.js)

```
frontend/
├── package.json        # Package dependencies and scripts
├── next.config.js      # Next.js configuration
├── tsconfig.json       # TypeScript configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── jest.config.js      # Jest testing configuration
├── src/
│   ├── components/     # Reusable React components
│   ├── pages/          # Next.js pages
│   ├── types/          # Local type definitions
│   ├── data/           # Static data files
│   └── config/         # Configuration files
└── public/             # Static assets
```

### Backend Package (Node.js/Express)

```
backend/
├── package.json        # Package dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── jest.config.js      # Jest testing configuration
├── src/
│   ├── index.ts        # Express app entry point
│   ├── routes/         # API route handlers
│   ├── controllers/    # Business logic
│   ├── models/         # Data models
│   └── middleware/     # Express middleware
└── tests/              # Test files
```

### Shared Package (TypeScript Types)

```
shared/
└── types/
    ├── package.json    # Package configuration
    ├── tsconfig.json   # TypeScript configuration
    └── src/
        └── index.ts    # Shared type definitions
```

## Dependency Management

### Internal Dependencies

```json
// frontend/package.json
{
  "dependencies": {
    "@property-project/shared": "*",  // Internal workspace package
    "react": "^19.2.0",
    "next": "16.1.0"
    // ... other dependencies
  }
}
```

### External Dependencies

```json
// backend/package.json
{
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17",
    "jest": "^29.7.0",
    "supertest": "^6.3.3"
  }
}
```

## Development Workflow

### Starting Development Servers

```bash
# Start all packages in development mode
npm run dev

# Start only frontend
npm run dev:frontend

# Start only backend
npm run dev:backend
```

### Running Tests

```bash
# Run all tests
npm test

# Run frontend tests only
npm run test:frontend

# Run backend tests only
npm run test:backend
```

### Building for Production

```bash
# Build all packages
npm run build

# Build frontend only
npm run build:frontend

# Build backend only
npm run build:backend
```

## Caching and Performance

### Turborepo Remote Caching

```bash
# Login to Turborepo (optional, for remote caching)
npx turbo login

# Enable remote caching for your team
npx turbo link
```

### Build Optimization

Turborepo automatically:
- Caches build outputs based on file changes
- Runs tasks in parallel when possible
- Skips tasks when inputs haven't changed
- Shares cache across team members (with remote caching)

## Code Sharing Between Packages

### Shared TypeScript Types

```typescript
// shared/types/src/index.ts
export interface Property {
  id: string;
  title: string;
  image: string;
  price: number;
  status: 'available' | 'sold' | 'pending';
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

### Using Shared Types

```typescript
// frontend/src/components/PropertyCard.tsx
import { Property } from '@property-project/shared';

// backend/src/routes/properties.ts
import { Property, ApiResponse } from '@property-project/shared';
```

## Scripts and Automation

### Package-Specific Scripts

```json
// frontend/package.json
{
  "scripts": {
    "dev": "next dev --port 3000",
    "build": "next build",
    "start": "next start",
    "lint": "eslint --max-warnings 0",
    "check-types": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

### Root-Level Scripts

```json
// package.json (root)
{
  "scripts": {
    "format": "prettier --write \"**/*.{ts,tsx,md}\"",
    "clean": "turbo run clean && rm -rf node_modules",
    "install:all": "npm install",
    "update-deps": "npm update && npm run install:all"
  }
}
```

## Version Management

### Independent Versioning

Each package maintains its own version in package.json:

```json
// frontend/package.json
{
  "name": "@property-project/frontend",
  "version": "0.1.0"
}

// backend/package.json
{
  "name": "@property-project/backend",
  "version": "0.1.0"
}
```

### Publishing Packages

```bash
# Build all packages
npm run build

# Publish shared package (if public)
cd shared/types && npm publish

# Deploy applications separately
# Frontend: deploy to Vercel/Netlify
# Backend: deploy to Railway/Render/Heroku
```

## Team Collaboration

### Branching Strategy

```
main                    # Production branch
├── feature/property-card  # Feature branches
├── feature/api-endpoints
├── bugfix/api-validation
└── docs/testing-guide
```

### Code Review Process

1. Create feature branch from `main`
2. Make changes with proper commits
3. Push branch and create PR
4. CI/CD runs tests and builds
5. Code review and approval
6. Merge to `main`

### CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test
```

## Troubleshooting

### Common Issues

1. **Workspace Dependencies**
   ```bash
   # Ensure all workspaces are properly linked
   npm install
   ```

2. **Build Order**
   ```bash
   # Turborepo handles dependencies automatically
   # But you can force build order with dependsOn
   ```

3. **Cache Issues**
   ```bash
   # Clear Turborepo cache
   npx turbo clean
   ```

### Debugging

```bash
# See what Turborepo is doing
npm run build -- --verbose

# Run specific task with debug info
TURBO_FORCE=true npm run build
```

## Scaling the Monorepo

### Adding New Packages

1. Create new directory under workspace root
2. Add package.json with name and dependencies
3. Add to root package.json workspaces array
4. Update turbo.json if needed
5. Add appropriate scripts

### Performance Optimization

- Use Turborepo's remote caching for team performance
- Split large packages into smaller ones
- Use dependency analysis to optimize build order
- Implement proper .gitignore for build artifacts

## Benefits of Our Monorepo Setup

1. **Code Sharing**: Shared types and utilities across frontend/backend
2. **Consistent Tooling**: Same ESLint, TypeScript, and testing setup
3. **Atomic Changes**: Modify multiple packages in single commit
4. **Faster Builds**: Turborepo caching and parallel execution
5. **Team Coordination**: Easier dependency management and releases

## Migration from Single Repo

If migrating existing projects:

1. Set up Turborepo in new directory
2. Move existing code into appropriate packages
3. Update import paths for shared code
4. Configure build and test scripts
5. Update CI/CD pipelines
6. Train team on new workflow

This monorepo structure provides an excellent foundation for scalable, maintainable fullstack applications with clear separation of concerns and efficient development workflows.