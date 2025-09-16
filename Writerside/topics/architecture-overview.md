# Architecture Overview

The Ecomill project follows a modern React architecture with a focus on maintainability, scalability, and developer experience. This document provides a high-level overview of the architectural approach and key concepts used in the project.

## Architectural Approach

Ecomill is built using the **Feature-Sliced Design (FSD)** methodology, which is a architectural pattern for frontend applications. FSD organizes code into layers based on their domain and purpose, creating a clear separation of concerns and making the codebase more maintainable.

## Key Architectural Concepts

### Component-Based Architecture

The application is built using a component-based architecture, where UI elements are broken down into reusable components. This approach:

- Improves code reusability
- Makes the codebase more maintainable
- Enables easier testing
- Facilitates collaboration among team members

### Layers

The codebase is organized into the following layers, from highest to lowest level:

1. **App Layer**: Application initialization, routing, and global providers
2. **Pages Layer**: Page components that represent different routes
3. **Widgets Layer**: Complex UI blocks composed of multiple components
4. **Features Layer**: User interactions and business logic
5. **Entities Layer**: Business entities and their related logic
6. **Shared Layer**: Reusable utilities, UI components, and constants

Each layer can only import from layers below it, which helps maintain a clean dependency graph and prevents circular dependencies.

### State Management

The application uses a combination of state management approaches:

- **Local Component State**: For UI state that is only relevant to a specific component
- **React Context**: For state that needs to be shared across multiple components
- **Custom Hooks**: For encapsulating and reusing stateful logic

### Routing

Routing is implemented using **React Router v7**, which provides a declarative way to define routes and navigation. The main routing configuration is defined in `src/app/app-router.tsx`.

### Internationalization

The application supports multiple languages using **i18next**, a powerful internationalization framework for JavaScript. The internationalization setup is defined in `src/i18n.ts`.

### Styling

The application uses a combination of styling approaches:

- **Mantine UI**: A React components library with a focus on usability and accessibility
- **CSS Modules**: For component-specific styles with automatic class name scoping
- **PostCSS**: For processing CSS with plugins like autoprefixer

### Code Splitting

The application uses code splitting to improve performance by splitting the bundle into smaller chunks that are loaded on demand. This is implemented using React's `lazy` and `Suspense` features.

## Data Flow

The data flow in the application follows these principles:

1. **Unidirectional Data Flow**: Data flows from parent components to child components through props
2. **Container/Presentational Pattern**: Separating logic from presentation
3. **Custom Hooks**: Encapsulating and reusing stateful logic

## Performance Considerations

The application includes several performance optimizations:

- **Code Splitting**: Loading code on demand to reduce initial bundle size
- **Lazy Loading**: Loading components only when they are needed
- **Memoization**: Using React's `memo`, `useMemo`, and `useCallback` to prevent unnecessary re-renders
- **Optimized Assets**: Using optimized images and other assets

## Security Considerations

The application follows these security best practices:

- **Input Validation**: Validating user input to prevent injection attacks
- **Content Security Policy**: Restricting the sources of content that can be loaded
- **HTTPS**: Using secure connections for all API requests
- **Environment Variables**: Storing sensitive information in environment variables

## Next Steps

To learn more about the architectural approach used in the project, see:

- [Feature-Sliced Design](feature-sliced-design.md) for a detailed explanation of the FSD methodology
- [Routing](routing.md) for more information about the routing implementation
- [Internationalization](internationalization.md) for details on the i18next setup
