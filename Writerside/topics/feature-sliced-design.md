# Feature-Sliced Design

Feature-Sliced Design (FSD) is an architectural methodology for frontend applications that helps organize code in a way that is maintainable, scalable, and understandable. Ecomill uses FSD as its core architectural approach.

## Core Concepts

FSD is based on three key principles:

1. **Slice-Based Decomposition**: The codebase is divided into "slices" based on features or business domains.
2. **Layer-Based Organization**: Each slice is organized into layers based on their technical purpose.
3. **Isolation and Sharing**: Code is isolated within its slice and shared through explicit boundaries.

## Layers

FSD organizes code into the following layers, from highest to lowest level:

### App Layer

The `app` layer is the entry point of the application. It contains:

- Application initialization
- Global providers
- Routing configuration
- Layout components

In Ecomill, this layer is represented by the `src/app` directory.

### Pages Layer

The `pages` layer contains components that represent different routes in the application. Each page:

- Corresponds to a specific URL
- Composes widgets, features, and entities to create a complete page
- Doesn't contain business logic

In Ecomill, this layer is represented by the `src/pages` directory.

### Widgets Layer

The `widgets` layer contains complex UI blocks that are composed of multiple components. Widgets:

- Are independent and reusable across different pages
- Can contain business logic specific to the widget
- Compose features and entities

In Ecomill, this layer is represented by the `src/widgets` directory.

### Features Layer

The `features` layer contains user interactions and business logic. Features:

- Implement specific user scenarios or business requirements
- Are independent and can be enabled or disabled
- Can be reused across different widgets and pages

In Ecomill, this layer is represented by the `src/featured` directory.

### Entities Layer

The `entities` layer contains business entities and their related logic. Entities:

- Represent core business concepts (e.g., User, Product, Order)
- Contain models, API calls, and UI components related to the entity
- Are independent and can be reused across different features

In Ecomill, this layer is represented by the `src/entities` directory.

### Shared Layer

The `shared` layer contains utilities, constants, and components that are used across the application. The shared layer:

- Doesn't depend on any other layer
- Contains code that is not specific to any business domain
- Is organized into segments like `ui`, `lib`, `api`, etc.

In Ecomill, this layer is represented by the `src/shared` directory.

## Dependency Rules

FSD enforces strict dependency rules to maintain a clean architecture:

1. **Vertical Dependencies**: A layer can only import from layers below it.
   - Example: A feature can import from entities and shared, but not from widgets or pages.

2. **Horizontal Dependencies**: A slice can only import from other slices through public APIs.
   - Example: The `user` entity can't directly import from the `product` entity's internal implementation.

3. **Segment Dependencies**: Within the shared layer, segments have their own dependency rules.
   - Example: The `ui` segment can import from the `lib` segment, but not vice versa.

## Benefits of FSD in Ecomill

Using FSD in the Ecomill project provides several benefits:

1. **Maintainability**: The clear separation of concerns makes the codebase easier to maintain.
2. **Scalability**: New features can be added without affecting existing ones.
3. **Onboarding**: New developers can quickly understand the codebase structure.
4. **Testability**: The isolation of components makes them easier to test.
5. **Reusability**: Components are designed to be reusable across the application.

## Implementation in Ecomill

In Ecomill, FSD is implemented with the following structure:

```
src/
├── app/              # Application setup
├── pages/            # Page components
├── widgets/          # Complex UI blocks
├── featured/         # Feature components
├── entities/         # Business entities
└── shared/           # Shared utilities and components
```

Each directory follows the FSD principles and dependency rules, creating a clean and maintainable architecture.

## Example: Product Catalog Feature

To illustrate how FSD is applied in Ecomill, let's look at the product catalog feature:

1. **Shared Layer**: Contains reusable UI components like `Button`, `Card`, and utilities like `formatPrice`.
2. **Entities Layer**: Contains the `Product` entity with its model, API calls, and UI components.
3. **Features Layer**: Contains the `ProductFiltering` and `ProductSorting` features.
4. **Widgets Layer**: Contains the `ProductList` widget that composes the features and entities.
5. **Pages Layer**: Contains the `CatalogPage` that uses the widgets to create a complete page.
6. **App Layer**: Contains the routing configuration that maps the URL to the `CatalogPage`.

## Further Reading

To learn more about Feature-Sliced Design, you can visit the official documentation:

- [Feature-Sliced Design Official Website](https://feature-sliced.design/)
- [Feature-Sliced Design GitHub Repository](https://github.com/feature-sliced/documentation)
