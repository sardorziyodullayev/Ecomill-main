# Home Page

The Home page is the main entry point for users visiting the Ecomill application. It showcases the key features and products of the platform in an engaging and user-friendly way.

## Overview

The Home page is implemented in `src/pages/home/ui/home.tsx`. It consists of several sections:

1. **Product Section**: Displays featured products with images and descriptions
2. **Recipe Section**: Shows quick recipes with links to the full recipe page
3. **Parallax Effect**: An interactive visual element that adds depth to the page

## Component Structure

The Home component is a functional React component that uses various Mantine UI components for layout and styling:

```typescript
const Home = (): ReactElement => {
  const { t } = useTranslation();

  return (
    <Container size="xl" className={classes.homeWrapper}>
      {/* Product Section */}
      <Grid columns={12} className={classes.homeWrapperGrid}>
        {/* Product description card */}
        {/* Product cards */}
      </Grid>

      {/* Recipe Section Header */}
      <Flex className={classes.homeFlex}>
        {/* Recipe title */}
        {/* Show more link */}
      </Flex>

      {/* Recipe Cards */}
      <Grid gutter="md" grow className={classes.homeWrapperGridRecipe}>
        {/* Recipe cards */}
      </Grid>

      {/* Parallax Effect */}
      <Box className={classes.homeParallax}>
        <Parallax />
      </Box>
    </Container>
  );
};
```

## Product Section

The product section displays a description card and a grid of featured products:

```typescript
<Grid columns={12} className={classes.homeWrapperGrid}>
  {/* Static card for the product description */}
  <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
    <Card className={classes.homeWrapperGridCard}>
      <Title order={2} className={classes.homeWrapperGridCardT}>
        {t("product")}
      </Title>
      <Text className={classes.homeWrapperGridText}>
        {t("home-product-description")}
      </Text>
      <Title
        visibleFrom="md"
        order={3}
        className={classes.homeWrapperGridTitle}
      >
        {t("show-more")}
      </Title>
    </Card>
  </Grid.Col>

  {/* Dynamically rendered product cards */}
  {HOME_PRODUCTS.map((product) => (
    <Grid.Col span={{ base: 12, sm: 6, md: 3 }} key={product.name}>
      <Card className={classes.homeWrapperGridCard2}>
        <Card.Section className={classes.homeWrapperGridCard2Section}>
          <Image
            src={product.image}
            alt={product.name}
            className={classes.homeWrapperGridCard2SectionI}
          />
        </Card.Section>
        <Text className={classes.homeWrapperGridCard2Text}>
          {product.name}
        </Text>
      </Card>
    </Grid.Col>
  ))}
</Grid>
```

The product cards are dynamically generated from the `HOME_PRODUCTS` constant imported from `@/shared/constants`.

## Recipe Section

The recipe section consists of a header with a title and a "Show More" link, followed by a grid of recipe cards:

```typescript
{/* Flex layout for the recipe section */}
<Flex className={classes.homeFlex}>
  <Title order={2} className={classes.homeFlexTitle}>
    {t("fast-recipe")}
  </Title>
  <Link to={"recipe"} className={classes.homeFlexLink}>
    <Title order={2} visibleFrom="sm" className={classes.homeFlexTitle2}>
      {t("show-more")}
    </Title>
  </Link>
</Flex>

{/* Grid layout for the recipe cards */}
<Grid gutter="md" grow className={classes.homeWrapperGridRecipe}>
  {RECIPES.map((recipe) => (
    <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={recipe.name}>
      <Card className={classes.homeWrapperGridRecipeCard}>
        <Card.Section>
          <Image
            src={recipe.image}
            alt={recipe.name}
            className={classes.homeWrapperGridRecipeCardI}
          />
        </Card.Section>
        <Text className={classes.homeWrapperGridRecipeCardText}>
          {recipe.name}
        </Text>
      </Card>
    </Grid.Col>
  ))}
</Grid>
```

The recipe cards are dynamically generated from the `RECIPES` constant imported from `@/shared/constants`.

## Parallax Effect

The parallax effect is implemented as a separate component imported from `@/featured/home`:

```typescript
<Box className={classes.homeParallax}>
  <Parallax />
</Box>
```

The `Parallax` component creates a visually engaging effect where elements move at different speeds as the user scrolls, creating a sense of depth.

## Responsive Design

The Home page is fully responsive, adapting to different screen sizes:

- On mobile devices (base), each product and recipe card takes up the full width (12 columns)
- On small screens (sm), product cards take up half the width (6 columns) and recipe cards take up half the width (6 columns)
- On medium and larger screens (md), product cards take up a quarter of the width (3 columns) and recipe cards take up a third of the width (4 columns)

This is achieved using Mantine's responsive props:

```typescript
<Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
  {/* Product card content */}
</Grid.Col>
```

## Internationalization

The Home page uses the `useTranslation` hook from `react-i18next` to support multiple languages:

```typescript
const { t } = useTranslation();
```

Text content is displayed using translation keys:

```typescript
<Title order={2} className={classes.homeWrapperGridCardT}>
  {t("product")}
</Title>
<Text className={classes.homeWrapperGridText}>
  {t("home-product-description")}
</Text>
```

## Styling

The Home page uses CSS modules for styling, with the styles defined in `home.module.pcss`:

```typescript
import classes from "./home.module.pcss";
```

The styles are applied using the `className` prop:

```typescript
<Container size="xl" className={classes.homeWrapper}>
  {/* Content */}
</Container>
```

## Data Sources

The Home page uses two main data sources:

1. `HOME_PRODUCTS`: An array of product objects with `name` and `image` properties
2. `RECIPES`: An array of recipe objects with `name` and `image` properties

These constants are imported from `@/shared/constants`.

## Customizing the Home Page

To customize the Home page:

1. **Add or modify products**: Update the `HOME_PRODUCTS` constant in `src/shared/constants/index.ts`
2. **Add or modify recipes**: Update the `RECIPES` constant in `src/shared/constants/index.ts`
3. **Change the layout**: Modify the Grid and Flex components in `src/pages/home/ui/home.tsx`
4. **Update the styling**: Modify the CSS classes in `src/pages/home/ui/home.module.pcss`
5. **Add new sections**: Add new components or sections to the Home component

## Next Steps

To learn more about the Home page and related components, you might want to explore:

- [Parallax Effect](parallax-effect.md) for details on how the parallax effect is implemented
- [Mantine Components](mantine-components.md) for information on the UI components used
- [Recipe Page](recipe-page.md) for details on the recipe page that is linked from the Home page
