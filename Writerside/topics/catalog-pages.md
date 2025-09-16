# Catalog Pages

The Catalog section of the Ecomill application provides users with access to various product categories. This document explains the structure and functionality of the catalog pages.

## Overview

The Catalog section consists of several pages:

1. **Main Catalog Page**: The entry point for the catalog section
2. **All Catalog**: Displays all products
3. **Short Catalog**: A condensed view of products
4. **Small Catalog**: A compact view of products
5. **Children Catalog**: Products for children
6. **Special Catalog**: Special or featured products
7. **Product Detail**: Detailed view of a specific product

These pages are implemented as nested routes under the `/catalog` path.

## Route Structure

The catalog routes are defined in `src/app/app-router.tsx`:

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
},
{
  path: "catalog/product-detail/:productId",
  element: <ProductDetail />,
}
```

## Main Catalog Page

The main Catalog page serves as a container for the nested catalog views. It's implemented in `src/pages/catalog/ui/catalog.tsx`.

The Catalog component typically includes:

1. **Navigation**: Links or tabs to switch between different catalog views
2. **Filters**: Options to filter products by various criteria
3. **Outlet**: A placeholder where the nested route components are rendered

```typescript
import { Outlet } from "react-router-dom";

const Catalog = () => {
  return (
    <Container>
      <Title>Product Catalog</Title>
      
      {/* Navigation */}
      <Tabs defaultValue="all">
        <Tabs.List>
          <Tabs.Tab value="all" component={Link} to="/catalog/all">All Products</Tabs.Tab>
          <Tabs.Tab value="short" component={Link} to="/catalog/short">Short Catalog</Tabs.Tab>
          <Tabs.Tab value="small" component={Link} to="/catalog/small">Small Catalog</Tabs.Tab>
          <Tabs.Tab value="children" component={Link} to="/catalog/children">Children's Products</Tabs.Tab>
          <Tabs.Tab value="special" component={Link} to="/catalog/special">Special Offers</Tabs.Tab>
        </Tabs.List>
      </Tabs>
      
      {/* Filters */}
      <Box>
        {/* Filter components */}
      </Box>
      
      {/* Nested route content */}
      <Outlet />
    </Container>
  );
};
```

The `Outlet` component from React Router is used to render the content of the active nested route.

## All Catalog

The All Catalog page displays all available products. It's implemented in `src/pages/all-catalog/ui/all-catalog.tsx`.

```typescript
const AllCatalog = () => {
  return (
    <Grid>
      {ALL_PRODUCTS.map((product) => (
        <Grid.Col span={{ base: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
          <ProductCard product={product} />
        </Grid.Col>
      ))}
    </Grid>
  );
};
```

The page typically includes:

1. **Grid Layout**: A responsive grid of product cards
2. **Product Cards**: Components that display product information
3. **Pagination**: Controls to navigate through multiple pages of products

## Short Catalog

The Short Catalog page provides a condensed view of products, often with less detail than the All Catalog. It's implemented in `src/pages/short-catalog/ui/short-catalog.tsx`.

```typescript
const ShortCatalog = () => {
  return (
    <Grid>
      {SHORT_PRODUCTS.map((product) => (
        <Grid.Col span={{ base: 12, sm: 6 }} key={product.id}>
          <ShortProductCard product={product} />
        </Grid.Col>
      ))}
    </Grid>
  );
};
```

The Short Catalog typically uses a different layout or card design than the All Catalog, focusing on key information.

## Small Catalog

The Small Catalog page provides a compact view of products, often with minimal detail. It's implemented in `src/pages/small-catalog/ui/small-catalog.tsx`.

```typescript
const SmallCatalog = () => {
  return (
    <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 6 }}>
      {SMALL_PRODUCTS.map((product) => (
        <SmallProductCard key={product.id} product={product} />
      ))}
    </SimpleGrid>
  );
};
```

The Small Catalog typically uses a more compact layout with smaller cards.

## Children Catalog

The Children Catalog page displays products specifically for children. It's implemented in `src/pages/children-catalog/ui/children-catalog.tsx`.

```typescript
const ChildrenCatalog = () => {
  return (
    <Grid>
      {CHILDREN_PRODUCTS.map((product) => (
        <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={product.id}>
          <ProductCard product={product} />
        </Grid.Col>
      ))}
    </Grid>
  );
};
```

This page may include specific filters or categories relevant to children's products.

## Special Catalog

The Special Catalog page displays featured or special products. It's implemented in `src/pages/special-catalog/ui/special-catalog.tsx`.

```typescript
const SpecialCatalog = () => {
  return (
    <Grid>
      {SPECIAL_PRODUCTS.map((product) => (
        <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={product.id}>
          <SpecialProductCard product={product} />
        </Grid.Col>
      ))}
    </Grid>
  );
};
```

This page may include promotional content or highlight special offers.

## Product Detail Page

The Product Detail page displays detailed information about a specific product. It's implemented in `src/pages/product-detail/ui/product-detail.tsx`.

```typescript
const ProductDetail = () => {
  const { productId } = useParams();
  const product = getProductById(productId);

  if (!product) {
    return <Text>Product not found</Text>;
  }

  return (
    <Container>
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Image src={product.image} alt={product.name} />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Title>{product.name}</Title>
          <Text>{product.description}</Text>
          <Text size="xl" weight={700}>{product.price}</Text>
          <Button>Add to Cart</Button>
        </Grid.Col>
      </Grid>
      
      <Tabs defaultValue="description">
        <Tabs.List>
          <Tabs.Tab value="description">Description</Tabs.Tab>
          <Tabs.Tab value="specifications">Specifications</Tabs.Tab>
          <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
        </Tabs.List>
        
        <Tabs.Panel value="description">
          <Text>{product.fullDescription}</Text>
        </Tabs.Panel>
        <Tabs.Panel value="specifications">
          {/* Specifications content */}
        </Tabs.Panel>
        <Tabs.Panel value="reviews">
          {/* Reviews content */}
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
};
```

The Product Detail page typically includes:

1. **Product Images**: High-quality images of the product
2. **Product Information**: Name, description, price, etc.
3. **Action Buttons**: Add to cart, buy now, etc.
4. **Detailed Content**: Tabs or sections with additional information
5. **Related Products**: Suggestions for similar or complementary products

## Common Components

### ProductCard

The `ProductCard` component is used across different catalog pages to display product information in a consistent way:

```typescript
interface ProductCardProps {
  product: {
    id: string;
    name: string;
    image: string;
    price: string;
    description?: string;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card>
      <Card.Section>
        <Image src={product.image} alt={product.name} />
      </Card.Section>
      <Text weight={500}>{product.name}</Text>
      <Text size="sm" color="dimmed">{product.description}</Text>
      <Text weight={700}>{product.price}</Text>
      <Button component={Link} to={`/catalog/product-detail/${product.id}`}>
        View Details
      </Button>
    </Card>
  );
};
```

### Filters

Filter components allow users to narrow down the product list based on various criteria:

```typescript
const CatalogFilters = () => {
  return (
    <Box>
      <Title order={3}>Filters</Title>
      <Checkbox.Group label="Categories">
        <Checkbox value="category1" label="Category 1" />
        <Checkbox value="category2" label="Category 2" />
        <Checkbox value="category3" label="Category 3" />
      </Checkbox.Group>
      
      <RangeSlider
        label="Price Range"
        min={0}
        max={1000}
        defaultValue={[0, 500]}
      />
      
      <Button>Apply Filters</Button>
    </Box>
  );
};
```

## Data Sources

The catalog pages use various data sources:

1. **ALL_PRODUCTS**: Complete list of products
2. **SHORT_PRODUCTS**: Products for the short catalog
3. **SMALL_PRODUCTS**: Products for the small catalog
4. **CHILDREN_PRODUCTS**: Products for children
5. **SPECIAL_PRODUCTS**: Special or featured products

These constants are typically imported from `@/shared/constants` or fetched from an API.

## Customizing Catalog Pages

To customize the catalog pages:

1. **Add or modify products**: Update the product constants in `src/shared/constants/index.ts`
2. **Change the layout**: Modify the Grid and Card components in the respective catalog page components
3. **Add new filters**: Enhance the filter components with additional options
4. **Create a new catalog view**: Add a new nested route and corresponding component

## Next Steps

To learn more about the catalog pages and related components, you might want to explore:

- [Product Detail Page](product-detail-page.md) for more information about the product detail view
- [UI Components](ui-overview.md) for details on the UI components used in the catalog pages
- [Adding New Pages](adding-new-pages.md) for guidance on adding new catalog views
