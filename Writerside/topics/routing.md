# Routing

The Ecomill application uses React Router v7 for handling routing and navigation. This document explains how routing is implemented in the project and how to work with it.

## Routing Setup

The main routing configuration is defined in `src/app/app-router.tsx`. This file exports a `Router` function that creates a browser router using the `createBrowserRouter` function from React Router.

```typescript
export const Router = () => {
  return createBrowserRouter([
    // Route configuration
  ]);
};
```

## Route Structure

The application uses a nested route structure with a base layout that wraps all routes. Here's a simplified version of the route structure:

```typescript
{
  path: "/",
  element: <BaseLayout />,
  children: [
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "about",
      element: <About />,
    },
    // Other routes
  ],
}
```

The `BaseLayout` component provides the common layout for all pages, including the header, footer, and main content area. Each route is rendered within this layout.

## Lazy Loading

To improve performance, all page components are lazy-loaded using React's `lazy` function. This means that the code for each page is only loaded when the user navigates to that page.

```typescript
const Home: Component = lazy(() => import("@/pages/home"));
const About: Component = lazy(() => import("@/pages/about"));
// Other page components
```

The `Component` type is defined as:

```typescript
type Component = LazyExoticComponent<() => JSX.Element>;
```

## Main Routes

The application includes the following main routes:

- **Home** (`/`): The landing page of the application
- **About** (`/about`): Information about the company
- **Catalog** (`/catalog`): The product catalog with nested routes for different catalog types
- **Contact** (`/contact`): Contact information and form
- **Guarantees** (`/guarantees`): Information about product guarantees
- **Recipe** (`/recipe`): Recipes section
- **Reviews** (`/reviews`): Customer reviews
- **Product Detail** (`/catalog/product-detail/:productId`): Details of a specific product

## Nested Routes

The Catalog route has several nested routes for different catalog types:

```typescript
{
  path: "catalog",
  element: <Catalog />,
  children: [
    {
      path: "all",
      element: <AllCatalog />,
    },
    {
      path: "short",
      element: <ShortCatalog />,
    },
    {
      path: "small",
      element: <SmallCatalog />,
    },
    {
      path: "children",
      element: <ChildrenCatalog />,
    },
    {
      path: "special",
      element: <SpecialCatalog />,
    },
  ],
}
```

These nested routes are rendered within the `Catalog` component using the `Outlet` component from React Router.

## Route Parameters

Some routes use parameters to identify specific resources. For example, the Product Detail route uses the `productId` parameter:

```typescript
{
  path: "catalog/product-detail/:productId",
  element: <ProductDetail />,
}
```

In the `ProductDetail` component, the `productId` parameter can be accessed using the `useParams` hook:

```typescript
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { productId } = useParams();
  // Use productId to fetch product details
};
```

## Navigation

To navigate between routes, the application uses the `Link` component from React Router:

```typescript
import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/catalog">Catalog</Link>
      {/* Other links */}
    </nav>
  );
};
```

For programmatic navigation, the `useNavigate` hook is used:

```typescript
import { useNavigate } from "react-router-dom";

const SomeComponent = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/catalog");
  };

  return <button onClick={handleClick}>Go to Catalog</button>;
};
```

## Not Found Route

The application includes a catch-all route that renders the `NotFound` component for any URL that doesn't match a defined route:

```typescript
{
  path: "*",
  element: <NotFound />,
}
```

## Adding New Routes

To add a new route to the application:

1. Create a new page component in the `src/pages` directory
2. Export the component as the default export
3. Import the component in `src/app/app-router.tsx` using the `lazy` function
4. Add a new route configuration to the router

Example:

```typescript
// 1. Create a new page component in src/pages/new-page/ui/new-page.tsx
import { Container, Title } from "@mantine/core";

const NewPage = () => {
  return (
    <Container>
      <Title>New Page</Title>
      {/* Page content */}
    </Container>
  );
};

export default NewPage;

// 2. Create an index.ts file in src/pages/new-page
export { default } from "./ui/new-page";

// 3. Import the component in src/app/app-router.tsx
const NewPage: Component = lazy(() => import("@/pages/new-page"));

// 4. Add a new route configuration
{
  path: "new-page",
  element: <NewPage />,
}
```

## Next Steps

To learn more about routing in the application, you might want to explore:

- [React Router Documentation](https://reactrouter.com/en/main)
- [Code Splitting in React](https://reactjs.org/docs/code-splitting.html)
- [Catalog Pages](catalog-pages.md) for more information about the catalog routes
