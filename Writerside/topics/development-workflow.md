# Development Workflow

This document outlines the development workflow for the Ecomill project, including coding standards, git workflow, and testing procedures. Following these guidelines ensures consistency and quality across the codebase.

## Development Environment Setup

Before you start contributing to the Ecomill project, make sure you have set up your development environment as described in the [Installation Guide](installation.md).

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define explicit types for function parameters and return values
- Use interfaces for object shapes
- Avoid using `any` type when possible
- Use type guards and type assertions when necessary

Example:

```typescript
// Good
interface User {
  id: string;
  name: string;
  email: string;
}

function getUserName(user: User): string {
  return user.name;
}

// Avoid
function getUserName(user: any): any {
  return user.name;
}
```

### React Components

- Use functional components with hooks
- Define explicit prop types using TypeScript interfaces
- Use destructuring for props
- Add JSDoc comments for component documentation
- Use React.memo for performance optimization when appropriate

Example:

```typescript
/**
 * Button Component
 *
 * A reusable button component with various styles and sizes.
 *
 * @param {ButtonProps} props - The component props
 * @returns {JSX.Element} The rendered Button component
 */
interface ButtonProps {
  /** The button text */
  children: React.ReactNode;
  /** The button variant */
  variant?: 'primary' | 'secondary' | 'outline';
  /** The button size */
  size?: 'small' | 'medium' | 'large';
  /** Click handler */
  onClick?: () => void;
  /** Whether the button is disabled */
  disabled?: boolean;
}

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
}: ButtonProps): JSX.Element => {
  // Component implementation
};
```

### CSS Modules

- Use CSS modules for component styling
- Follow BEM-like naming convention for class names
- Use variables for colors, spacing, and other design tokens
- Ensure responsive design for all components

Example:

```css
/* button.module.pcss */
.button {
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
  font-weight: 500;
}

.button_primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.button_secondary {
  background-color: var(--color-secondary);
  color: var(--color-white);
}

.button_outline {
  background-color: transparent;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
}
```

### Code Formatting

The project uses ESLint and Prettier for code formatting and linting. Before committing your changes, make sure to run:

```bash
yarn lint
yarn format
```

## Git Workflow

### Branching Strategy

The project follows a feature branch workflow:

1. **main**: The production branch, containing the stable version of the code
2. **develop**: The development branch, containing the latest features
3. **feature/[feature-name]**: Feature branches for new features or enhancements
4. **bugfix/[bug-name]**: Bugfix branches for fixing issues
5. **hotfix/[hotfix-name]**: Hotfix branches for critical production fixes

### Creating a New Feature

To create a new feature:

1. Create a new branch from `develop`:

```bash
git checkout develop
git pull
git checkout -b feature/my-new-feature
```

2. Implement your feature with regular commits
3. Push your branch to the remote repository:

```bash
git push -u origin feature/my-new-feature
```

4. Create a pull request to merge your branch into `develop`

### Commit Message Guidelines

Follow these guidelines for commit messages:

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests after the first line

Example:

```
Add product filtering functionality

- Implement filter by category
- Add price range slider
- Create filter reset button

Fixes #123
```

## Testing

### Unit Testing

The project uses Jest and React Testing Library for unit testing. When adding new features or fixing bugs, make sure to write appropriate tests.

Example:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByText('Click me')).toBeDisabled();
  });
});
```

To run tests:

```bash
yarn test
```

### Integration Testing

For integration testing, the project uses Cypress. Integration tests should be added for critical user flows.

Example:

```typescript
// cypress/integration/product-catalog.spec.ts
describe('Product Catalog', () => {
  beforeEach(() => {
    cy.visit('/catalog');
  });

  it('displays products', () => {
    cy.get('[data-testid="product-card"]').should('have.length.at.least', 1);
  });

  it('filters products by category', () => {
    cy.get('[data-testid="category-filter"]').click();
    cy.get('[data-testid="category-option"]').first().click();
    cy.get('[data-testid="product-card"]').should('have.length.at.least', 1);
  });
});
```

To run integration tests:

```bash
yarn cypress:open
```

## Pull Request Process

1. Ensure your code follows the coding standards
2. Update the documentation if necessary
3. Add or update tests as needed
4. Make sure all tests pass
5. Create a pull request with a clear description of the changes
6. Request a review from at least one team member
7. Address any feedback from the review
8. Once approved, the pull request will be merged by a maintainer

## Deployment

The deployment process is automated using CI/CD pipelines:

1. When a pull request is merged into `develop`, it triggers a deployment to the staging environment
2. When a release is created from `develop` to `main`, it triggers a deployment to the production environment

For more details on the deployment process, see the [Deployment Guide](deployment-guide.md).

## Troubleshooting

### Common Issues

#### Build Errors

If you encounter build errors, try the following:

1. Clean the build cache:

```bash
yarn clean
```

2. Reinstall dependencies:

```bash
rm -rf node_modules
yarn install
```

#### Test Failures

If tests are failing:

1. Make sure your changes don't break existing functionality
2. Update tests to match your changes if necessary
3. Run tests with the `--verbose` flag for more information:

```bash
yarn test --verbose
```

## Next Steps

To learn more about the development process, you might want to explore:

- [Code Style](code-style.md) for more detailed coding guidelines
- [Adding New Pages](adding-new-pages.md) for guidance on adding new pages to the application
- [Adding Translations](adding-translations.md) for information on adding new translations
