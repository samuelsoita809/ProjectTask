# Automated Testing in XSP Projects — Unit, Integration & E2E

## Overview
Automated testing ensures code quality, prevents regressions, and provides confidence when deploying. Our project implements multiple testing levels: unit tests, integration tests, and end-to-end tests.

## Testing Pyramid

```
End-to-End Tests (E2E)
    ↕️ Fewer, slower, highest confidence
Integration Tests
    ↕️ Medium number, medium speed
Unit Tests
    ↕️ Many, fast, focused
```

## Unit Testing

### Backend Unit Tests (Jest + SuperTest)

```typescript
// backend/tests/properties.test.ts
import request from 'supertest';
import app from '../src/index';
import { Property } from '@property-project/shared';

describe('Properties API', () => {
  it('should return a list of properties', async () => {
    const response = await request(app)
      .get('/api/properties')
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body).toHaveProperty('data');
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it('should return properties with correct structure', async () => {
    const response = await request(app)
      .get('/api/properties')
      .expect(200);

    const properties = response.body.data;
    if (properties.length > 0) {
      const property = properties[0];
      expect(property).toHaveProperty('id');
      expect(property).toHaveProperty('title');
      expect(property).toHaveProperty('price');
      expect(['available', 'sold', 'pending']).toContain(property.status);
    }
  });
});
```

**What we test:**
- HTTP status codes
- Response structure
- Data validation
- Error handling
- Business logic

### Frontend Unit Tests (Jest + React Testing Library)

```typescript
// frontend/src/components/PropertyCard.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PropertyCard from './PropertyCard';

const mockProperty = {
  id: '1',
  title: 'Test Property',
  price: 250000,
  status: 'available',
  description: 'A beautiful test property',
  location: 'Test City'
};

describe('PropertyCard', () => {
  it('renders property information correctly', () => {
    render(<PropertyCard property={mockProperty} variant="large" />);

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('$250,000')).toBeInTheDocument();
    expect(screen.getByText('A beautiful test property')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    const mockOnClick = jest.fn();
    render(
      <PropertyCard
        property={mockProperty}
        onClick={mockOnClick}
      />
    );

    fireEvent.click(screen.getByRole('button'));
    expect(mockOnClick).toHaveBeenCalledWith(mockProperty);
  });
});
```

**What we test:**
- Component rendering
- Props handling
- User interactions
- Conditional rendering
- Accessibility

## Integration Testing

### API Integration Tests

```typescript
describe('API Integration', () => {
  beforeAll(async () => {
    // Start test server
    // Seed test database
  });

  afterAll(async () => {
    // Clean up test database
    // Stop test server
  });

  it('should handle full property lifecycle', async () => {
    // Create property
    const createResponse = await request(app)
      .post('/api/properties')
      .send({
        title: 'Integration Test Property',
        price: 300000,
        status: 'available'
      })
      .expect(201);

    const propertyId = createResponse.body.data.id;

    // Read property
    await request(app)
      .get(`/api/properties/${propertyId}`)
      .expect(200);

    // Update property
    await request(app)
      .put(`/api/properties/${propertyId}`)
      .send({ status: 'sold' })
      .expect(200);

    // Delete property
    await request(app)
      .delete(`/api/properties/${propertyId}`)
      .expect(204);
  });
});
```

## End-to-End Testing (Cypress)

### Cypress Test Setup

```typescript
// cypress/integration/property-list.spec.ts
describe('Property List Application', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('displays property list', () => {
    cy.contains('Property Listings').should('be.visible');
    cy.get('[data-testid="property-card"]').should('have.length.greaterThan', 0);
  });

  it('switches between UI approaches', () => {
    // Test State-driven tab
    cy.contains('State-Driven').click();
    cy.get('[data-testid="add-property-btn"]').should('be.visible');

    // Test JSON File tab
    cy.contains('JSON File').click();
    cy.get('[data-testid="property-card"]').should('exist');

    // Test API-driven tab
    cy.contains('API-Driven').click();
    cy.get('[data-testid="property-card"]').should('exist');
  });

  it('handles empty states', () => {
    // Force empty state
    cy.intercept('GET', '/api/properties', { success: true, data: [] });

    cy.contains('API-Driven').click();
    cy.contains('No properties available').should('be.visible');
  });
});
```

### Cypress Configuration

```javascript
// cypress.config.js
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack'
    }
  }
});
```

## Testing Best Practices

### Test Organization

```
tests/
├── unit/
│   ├── components/
│   ├── utils/
│   └── hooks/
├── integration/
│   ├── api/
│   └── database/
└── e2e/
    ├── user-journeys/
    └── critical-paths/
```

### Naming Conventions

```typescript
// Unit tests
describe('PropertyCard Component', () => {
  describe('when rendered with valid props', () => {
    it('displays the property title', () => {
      // test implementation
    });
  });
});

// E2E tests
describe('Property Management', () => {
  it('allows users to view and interact with property listings', () => {
    // test implementation
  });
});
```

### Test Data Management

```typescript
// test-helpers/testData.ts
export const createMockProperty = (overrides = {}) => ({
  id: 'test-id',
  title: 'Test Property',
  price: 250000,
  status: 'available',
  ...overrides
});

export const createMockUser = (overrides = {}) => ({
  id: 'user-id',
  name: 'Test User',
  email: 'test@example.com',
  ...overrides
});
```

## Mocking Strategies

### API Mocking (Frontend Tests)

```typescript
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';

const mock = new MockAdapter(axios);

beforeEach(() => {
  mock.reset();
});

it('loads properties from API', async () => {
  mock.onGet('/api/properties').reply(200, {
    success: true,
    data: [createMockProperty()]
  });

  render(<PropertyListPage />);

  await waitFor(() => {
    expect(screen.getByText('Test Property')).toBeInTheDocument();
  });
});
```

### Database Mocking (Backend Tests)

```typescript
import { db } from '../src/db';

jest.mock('../src/db', () => ({
  db: {
    select: jest.fn(),
    insert: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  }
}));

it('fetches properties from database', async () => {
  (db.select as jest.Mock).mockResolvedValue([
    createMockProperty()
  ]);

  const properties = await getProperties();
  expect(properties).toHaveLength(1);
});
```

## Test Execution

### NPM Scripts

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:e2e": "cypress run",
    "test:e2e:open": "cypress open",
    "test:all": "npm run test && npm run test:e2e"
  }
}
```

### CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Tests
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
      - run: npm run test:all
      - run: npm run test:coverage
```

## Code Coverage

### Coverage Configuration

```javascript
// jest.config.js
module.exports = {
  collectCoverageFrom: [
    'src/**/*.(ts|tsx)',
    '!src/**/*.d.ts',
    '!src/index.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

### Coverage Report Analysis

```bash
# Generate coverage report
npm run test:coverage

# Open HTML report
open coverage/lcov-report/index.html
```

## Performance Testing

### Load Testing with Artillery

```yaml
# artillery-config.yml
config:
  target: 'http://localhost:3001'
  phases:
    - duration: 60
      arrivalRate: 10

scenarios:
  - name: 'Get properties'
    weight: 1
    requests:
      - get:
          url: '/api/properties'
```

## Debugging Tests

### Common Issues and Solutions

1. **Async Tests**: Use `async/await` and `waitFor` in React Testing Library
2. **Timing Issues**: Use `waitFor` for dynamic content
3. **Mock Cleanup**: Reset mocks between tests
4. **DOM Queries**: Prefer semantic queries over CSS selectors

### Debugging Tools

```typescript
// Add console.log for debugging
it('debugs component behavior', () => {
  const { debug } = render(<Component />);
  debug(); // Prints component tree
});

// Use screen.debug for specific elements
screen.debug(screen.getByText('Property'));
```

## Test Maintenance

### Keeping Tests Healthy

1. **Regular Review**: Remove obsolete tests
2. **Refactor Tests**: Improve readability and maintainability
3. **Update Dependencies**: Keep testing libraries current
4. **Monitor Flakiness**: Address intermittent failures

### Test Documentation

```typescript
/**
 * Tests for PropertyCard component
 *
 * Covers:
 * - Rendering with different variants
 * - User interactions (clicks)
 * - Prop validation
 * - Accessibility features
 */
describe('PropertyCard', () => {
  // tests...
});
```

## Benefits We Experienced

1. **Confidence in Deployment**: Comprehensive test suite catches regressions
2. **Faster Development**: Tests provide immediate feedback
3. **Better Code Design**: Testable code is often better designed
4. **Documentation**: Tests serve as usage examples
5. **Refactoring Safety**: Tests enable safe code changes

## Challenges and Solutions

### Challenge: Test Flakiness
**Solution**: Use stable selectors, avoid timing dependencies, mock external services

### Challenge: Test Maintenance Overhead
**Solution**: Focus on testing behavior, not implementation details

### Challenge: Slow Test Suites
**Solution**: Parallel execution, selective test running, proper mocking

Our comprehensive testing strategy ensures code reliability while enabling rapid development and confident deployments. The combination of unit, integration, and E2E tests provides multiple layers of quality assurance.