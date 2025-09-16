# Project Structure

The Ecomill project follows a feature-sliced design architecture, which organizes code into layers based on their domain and purpose. This approach helps maintain a clean and scalable codebase.

## Directory Structure

Here's an overview of the main directories in the project:

```
ecomill/
├── dist/                 # Compiled output (generated after build)
├── node_modules/         # Dependencies
├── public/               # Static assets
├── src/                  # Source code
│   ├── app/              # Application setup
│   ├── entities/         # Business entities
│   ├── featured/         # Feature components
│   ├── pages/            # Page components
│   ├── shared/           # Shared utilities and components
│   ├── widgets/          # Complex UI blocks
│   ├── i18n.ts           # Internationalization setup
│   ├── index.css         # Global styles
│   └── main.tsx          # Application entry point
├── Writerside/           # Documentation
├── .gitignore            # Git ignore file
├── eslint.config.js      # ESLint configuration
├── index.html            # HTML entry point
├── package.json          # Project dependencies and scripts
├── README.md             # Project readme
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── yarn.lock             # Yarn lock file
```

## Key Directories Explained

### src/app

The `app` directory contains the application's core setup:

- **app-router.tsx**: Defines the routing structure using React Router
- **Root.tsx**: The root component that wraps the entire application
- **layouts/**: Layout components that define the structure of pages
- **providers/**: Context providers for state management and other global features

### src/entities

The `entities` directory contains business entities that represent the core data models of the application:

- Each entity typically has its own directory with models, API calls, and UI components related to that entity

### src/featured

The `featured` directory contains feature components that implement specific business logic and user interactions:

- **home/**: Features specific to the home page
- **features-section/**: Components for the features section
- Each feature typically has its own directory with UI components and related logic

### src/pages

The `pages` directory contains page components that represent different routes in the application:

- **home/**: Home page components
- **about/**: About page components
- **catalog/**: Catalog page components
- **recipe/**: Recipe page components
- **reviews/**: Reviews page components
- **product-detail/**: Product detail page components
- Each page typically has a UI directory with the main component and related components

### src/shared

The `shared` directory contains utilities, constants, and components that are used across the application:

- **assets/**: Images, fonts, and other static assets
- **constants/**: Constant values and configuration
- **ui/**: Reusable UI components
- **lib/**: Utility functions and helpers
- **api/**: API client and related utilities

### src/widgets

The `widgets` directory contains complex UI blocks that are composed of multiple components:

- Each widget typically has its own directory with UI components and related logic

## File Naming Conventions

The project follows these naming conventions:

- **Component files**: PascalCase (e.g., `ProductCard.tsx`)
- **Utility files**: camelCase (e.g., `formatDate.ts`)
- **Constants files**: UPPER_SNAKE_CASE for constants, camelCase for files (e.g., `constants.ts` with `export const MAX_ITEMS = 10`)
- **CSS modules**: camelCase with `.module.pcss` extension (e.g., `productCard.module.pcss`)

## Import Aliases

The project uses TypeScript path aliases to simplify imports:

- `@/app`: Points to the `src/app` directory
- `@/entities`: Points to the `src/entities` directory
- `@/featured`: Points to the `src/featured` directory
- `@/pages`: Points to the `src/pages` directory
- `@/shared`: Points to the `src/shared` directory
- `@/widgets`: Points to the `src/widgets` directory

This allows for cleaner imports like:

```typescript
import { Button } from '@/shared/ui/button';
```

Instead of:

```typescript
import { Button } from '../../../shared/ui/button';
```

## Next Steps

Now that you understand the project structure, you might want to explore:

- [Architecture Overview](architecture-overview.md) for a deeper understanding of the design principles
- [Feature-Sliced Design](feature-sliced-design.md) for more details on the architectural approach
- [Development Workflow](development-workflow.md) to learn how to contribute to the project
