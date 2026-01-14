# Building Reusable Components Using CDD in XSP Projects

## Overview
Component-Driven Development (CDD) is an approach where you build UIs from the bottom up, starting with individual components and composing them into larger interfaces. This leads to more maintainable, reusable, and testable code.

## Our PropertyCard Component Example

### Component Definition with Props
```typescript
interface PropertyCardProps {
  property: Property;
  variant?: 'small' | 'large';
  onClick?: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  variant = 'large',
  onClick
}) => {
  // Component implementation
};
```

### Two Variants Implementation
```typescript
if (variant === 'small') {
  return (
    <Card sx={{ maxWidth: 300, height: '100%' }}>
      <CardActionArea onClick={handleClick}>
        <CardMedia component="img" height="140" image={image} alt={title} />
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="h6" component="div" noWrap>
            {title}
          </Typography>
          {/* Compact layout */}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

// Large variant (default)
return (
  <Card sx={{ maxWidth: 400, height: '100%' }}>
    <CardActionArea onClick={handleClick}>
      <CardMedia component="img" height="200" image={image} alt={title} />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        {/* Full layout with description */}
      </CardContent>
    </CardActionArea>
  </Card>
);
```

## Benefits of CDD in Our Project

### 1. Reusability
- Same component used across different pages
- Variants for different contexts (small/large cards)
- Consistent styling and behavior

### 2. Maintainability
- Changes to PropertyCard affect all usages consistently
- Single source of truth for property display logic
- Easy to update styling or add new features

### 3. Testability
- Isolated component testing
- Props-based testing scenarios
- Easy to mock dependencies

## Component Composition Pattern

```typescript
// PropertyListPage.tsx
const PropertyListPage: React.FC = () => {
  return (
    <Container>
      <Grid container spacing={3}>
        {properties.map((property) => (
          <Grid item xs={12} sm={6} md={4} key={property.id}>
            <PropertyCard
              property={property}
              variant="large"
              onClick={handlePropertyClick}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
```

## Best Practices We Follow

### 1. Clear Component APIs
- Well-defined prop interfaces
- Sensible defaults for optional props
- TypeScript for type safety

### 2. Single Responsibility
- Each component has one clear purpose
- Avoid components that do too many things
- Extract logic into custom hooks if needed

### 3. Consistent Naming
- PascalCase for component names
- camelCase for props and functions
- Descriptive names that explain purpose

### 4. Accessibility
- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility

## Component Variants Strategy

### When to Use Variants
- Different visual styles for same data
- Different interaction patterns
- Responsive design needs

### Implementation Approaches
- **Props-based**: `variant="small" | "large"`
- **Compound components**: `PropertyCard.Header`, `PropertyCard.Content`
- **Render props**: Pass render functions as props

## Testing CDD Components

```typescript
describe('PropertyCard', () => {
  it('renders property information correctly in large variant', () => {
    render(<PropertyCard property={mockProperty} variant="large" />);
    expect(screen.getByText('Test Property')).toBeInTheDocument();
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

## Challenges and Solutions

### Challenge: Prop Drilling
**Solution**: Use React Context or state management libraries for deeply nested components

### Challenge: Styling Consistency
**Solution**: Use design systems (MUI, Tailwind) and component libraries

### Challenge: Component Coupling
**Solution**: Keep components focused and use dependency injection via props

## Component Library Structure

```
src/components/
├── PropertyCard/
│   ├── PropertyCard.tsx
│   ├── PropertyCard.test.tsx
│   ├── index.ts
│   └── README.md
├── Button/
│   └── ...
└── index.ts (barrel exports)
```

## When to Use CDD

- **Complex UIs**: Break down into manageable components
- **Reusable Elements**: Cards, forms, navigation components
- **Team Collaboration**: Components can be developed independently
- **Design Systems**: Building consistent UI libraries

## Lessons Learned

1. **Start Small**: Build atomic components first, then compose
2. **Think Reusability**: Design with multiple use cases in mind
3. **Test Thoroughly**: Component behavior should be well-tested
4. **Document Usage**: Include examples and prop documentation

Our PropertyCard component demonstrates how CDD leads to cleaner, more maintainable React applications by creating focused, reusable building blocks that can be composed into complex interfaces.