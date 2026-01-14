# How We Use TDD in XSP Fullstack Projects

## Overview
Test-Driven Development (TDD) is a software development approach where you write tests before implementing the actual code. This ensures that your code is testable and meets requirements from the start.

## The TDD Cycle: Red → Green → Refactor

### 1. Red: Write a Failing Test First
```typescript
// backend/tests/properties.test.ts
describe('Properties API', () => {
  it('should return a list of properties', async () => {
    const response = await request(app)
      .get('/api/properties')
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body).toHaveProperty('data');
    expect(Array.isArray(response.body.data)).toBe(true);
  });
});
```

**What we learned:** Writing tests first forces you to think about the API contract and expected behavior before implementation.

### 2. Green: Make the Test Pass with Minimal Code
```typescript
// backend/src/routes/properties.ts
router.get('/properties', (req, res) => {
  const response: ApiResponse<Property[]> = {
    success: true,
    data: mockProperties
  };
  res.json(response);
});
```

**What we learned:** Focus on making tests pass with the simplest implementation possible. This prevents over-engineering.

### 3. Refactor: Clean Up the Code
- Extract common logic into helper functions
- Improve naming and structure
- Ensure tests still pass after refactoring

## Tools We Use for TDD

### Backend Testing
- **Jest**: Test framework with great TypeScript support
- **SuperTest**: HTTP endpoint testing for Express apps
- **ts-jest**: TypeScript preprocessor for Jest

### Frontend Testing
- **React Testing Library**: Component testing utilities
- **Jest**: Test runner and assertion library
- **jsdom**: Browser environment simulation

## Benefits We Experienced

1. **Confidence in Refactoring**: Tests catch regressions when you change code
2. **Better API Design**: Thinking about tests first leads to cleaner APIs
3. **Documentation**: Tests serve as living documentation of expected behavior
4. **Fewer Bugs**: Catching issues early in development

## Common Patterns

### Testing API Endpoints
```typescript
it('should return 404 for non-existent property', async () => {
  await request(app)
    .get('/api/properties/999')
    .expect(404);
});
```

### Testing Components
```typescript
it('should display property price correctly', () => {
  render(<PropertyCard property={mockProperty} />);
  expect(screen.getByText('$250,000')).toBeInTheDocument();
});
```

## Tips for TDD Success

1. **Write Tests for Edge Cases**: Empty states, error conditions, invalid inputs
2. **Test Behavior, Not Implementation**: Focus on what the code does, not how
3. **Run Tests Frequently**: Use `npm test -- --watch` for continuous feedback
4. **Start Small**: Write one test, make it pass, then add the next test

## Challenges We Faced

- **Learning Curve**: TDD requires a mindset shift from "write code, then test" to "test, then code"
- **Time Investment**: Initially slower, but pays off with fewer bugs and easier maintenance
- **Test Maintenance**: Tests need updates when requirements change

## When to Use TDD

- **New Features**: Always use TDD for new functionality
- **Bug Fixes**: Write a test that reproduces the bug first
- **API Development**: Essential for backend API endpoints
- **Complex Logic**: Any code with conditional logic or calculations

## Example from Our Project

In our property listing project, we used TDD to build the `/api/properties` endpoint:

1. **Wrote test first**: Expected JSON response with success/data structure
2. **Implemented minimal API**: Basic Express route returning mock data
3. **Added validation**: Ensured proper data types and error handling
4. **Refactored**: Extracted route logic and added proper TypeScript types

This approach ensured our API was robust and well-tested from day one.