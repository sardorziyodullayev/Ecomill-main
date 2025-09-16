# Recipe Page

The Recipe page in the Ecomill application showcases eco-friendly recipes for users. This document explains the structure and functionality of the recipe page.

## Overview

The Recipe page is implemented in `src/pages/recipe/ui/recipe.tsx`. It displays a collection of recipes with images, descriptions, and preparation details. The page is designed to inspire users with eco-friendly cooking ideas that complement the products available in the catalog.

## Component Structure

The Recipe component is a functional React component that uses Mantine UI components for layout and styling:

```typescript
const Recipe = (): ReactElement => {
  const { t } = useTranslation();

  return (
    <Container size="xl" className={classes.recipeWrapper}>
      {/* Header Section */}
      <Title order={1} className={classes.recipeTitle}>
        {t("recipes")}
      </Title>
      <Text className={classes.recipeDescription}>
        {t("recipe-description")}
      </Text>

      {/* Recipe Grid */}
      <Grid gutter="xl" className={classes.recipeGrid}>
        {RECIPES.map((recipe) => (
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </Grid.Col>
        ))}
      </Grid>

      {/* Featured Recipe Section */}
      <Box className={classes.featuredRecipe}>
        <Title order={2} className={classes.featuredRecipeTitle}>
          {t("featured-recipe")}
        </Title>
        <FeaturedRecipe recipe={FEATURED_RECIPE} />
      </Box>
    </Container>
  );
};
```

## Page Sections

### Header Section

The header section includes a title and a description that introduces the recipe collection:

```typescript
<Title order={1} className={classes.recipeTitle}>
  {t("recipes")}
</Title>
<Text className={classes.recipeDescription}>
  {t("recipe-description")}
</Text>
```

The text content is translated using the `useTranslation` hook from `react-i18next`.

### Recipe Grid

The main content of the page is a responsive grid of recipe cards:

```typescript
<Grid gutter="xl" className={classes.recipeGrid}>
  {RECIPES.map((recipe) => (
    <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={recipe.id}>
      <RecipeCard recipe={recipe} />
    </Grid.Col>
  ))}
</Grid>
```

The grid is responsive, with:
- 1 column on mobile devices (base)
- 2 columns on small screens (sm)
- 3 columns on medium and larger screens (md)

### Featured Recipe Section

The featured recipe section highlights a special recipe:

```typescript
<Box className={classes.featuredRecipe}>
  <Title order={2} className={classes.featuredRecipeTitle}>
    {t("featured-recipe")}
  </Title>
  <FeaturedRecipe recipe={FEATURED_RECIPE} />
</Box>
```

## Recipe Card Component

The `RecipeCard` component displays information about a single recipe:

```typescript
interface RecipeCardProps {
  recipe: {
    id: string;
    name: string;
    image: string;
    description: string;
    preparationTime: string;
    difficulty: string;
    ingredients: string[];
  };
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const { t } = useTranslation();

  return (
    <Card className={classes.recipeCard}>
      <Card.Section>
        <Image
          src={recipe.image}
          alt={recipe.name}
          height={200}
          className={classes.recipeCardImage}
        />
      </Card.Section>
      <Title order={3} className={classes.recipeCardTitle}>
        {recipe.name}
      </Title>
      <Text className={classes.recipeCardDescription}>
        {recipe.description}
      </Text>
      <Group className={classes.recipeCardDetails}>
        <Badge>{recipe.difficulty}</Badge>
        <Text size="sm">
          <IconClock size={16} /> {recipe.preparationTime}
        </Text>
      </Group>
      <Button fullWidth className={classes.recipeCardButton}>
        {t("view-recipe")}
      </Button>
    </Card>
  );
};
```

The recipe card includes:
- An image of the prepared dish
- The recipe name
- A short description
- Details like difficulty and preparation time
- A button to view the full recipe

## Featured Recipe Component

The `FeaturedRecipe` component displays a more detailed view of a special recipe:

```typescript
interface FeaturedRecipeProps {
  recipe: {
    id: string;
    name: string;
    image: string;
    description: string;
    preparationTime: string;
    difficulty: string;
    ingredients: string[];
    steps: string[];
  };
}

const FeaturedRecipe = ({ recipe }: FeaturedRecipeProps) => {
  const { t } = useTranslation();

  return (
    <Card className={classes.featuredRecipeCard}>
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Image
            src={recipe.image}
            alt={recipe.name}
            className={classes.featuredRecipeImage}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Title order={2} className={classes.featuredRecipeCardTitle}>
            {recipe.name}
          </Title>
          <Text className={classes.featuredRecipeCardDescription}>
            {recipe.description}
          </Text>
          <Group className={classes.featuredRecipeCardDetails}>
            <Badge size="lg">{recipe.difficulty}</Badge>
            <Text>
              <IconClock size={18} /> {recipe.preparationTime}
            </Text>
          </Group>
          
          <Title order={3} className={classes.featuredRecipeIngredients}>
            {t("ingredients")}
          </Title>
          <List>
            {recipe.ingredients.map((ingredient, index) => (
              <List.Item key={index}>{ingredient}</List.Item>
            ))}
          </List>
          
          <Title order={3} className={classes.featuredRecipeSteps}>
            {t("preparation")}
          </Title>
          <List type="ordered">
            {recipe.steps.map((step, index) => (
              <List.Item key={index}>{step}</List.Item>
            ))}
          </List>
        </Grid.Col>
      </Grid>
    </Card>
  );
};
```

The featured recipe includes:
- A larger image
- A more detailed description
- A list of ingredients
- Step-by-step preparation instructions

## Data Sources

The Recipe page uses two main data sources:

1. `RECIPES`: An array of recipe objects with basic information
2. `FEATURED_RECIPE`: A single recipe object with more detailed information

These constants are imported from `@/shared/constants`.

## Recipe Object Structure

A basic recipe object has the following structure:

```typescript
interface Recipe {
  id: string;
  name: string;
  image: string;
  description: string;
  preparationTime: string;
  difficulty: string;
  ingredients: string[];
}
```

A featured recipe extends this with additional properties:

```typescript
interface FeaturedRecipe extends Recipe {
  steps: string[];
  nutritionalInfo?: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
  };
}
```

## Responsive Design

The Recipe page is fully responsive, adapting to different screen sizes:

- On mobile devices (base), recipe cards and the featured recipe take up the full width
- On small screens (sm), recipe cards are displayed in two columns
- On medium and larger screens (md), recipe cards are displayed in three columns and the featured recipe has a two-column layout

## Internationalization

The Recipe page uses the `useTranslation` hook from `react-i18next` to support multiple languages:

```typescript
const { t } = useTranslation();
```

Text content is displayed using translation keys:

```typescript
<Title order={1} className={classes.recipeTitle}>
  {t("recipes")}
</Title>
```

## Styling

The Recipe page uses CSS modules for styling, with the styles defined in `recipe.module.pcss`:

```typescript
import classes from "./recipe.module.pcss";
```

The styles are applied using the `className` prop:

```typescript
<Container size="xl" className={classes.recipeWrapper}>
  {/* Content */}
</Container>
```

## Customizing the Recipe Page

To customize the Recipe page:

1. **Add or modify recipes**: Update the `RECIPES` and `FEATURED_RECIPE` constants in `src/shared/constants/index.ts`
2. **Change the layout**: Modify the Grid and Card components in `src/pages/recipe/ui/recipe.tsx`
3. **Update the styling**: Modify the CSS classes in `src/pages/recipe/ui/recipe.module.pcss`
4. **Add new sections**: Add new components or sections to the Recipe component

## Next Steps

To learn more about the Recipe page and related components, you might want to explore:

- [UI Components](ui-overview.md) for details on the UI components used in the Recipe page
- [Internationalization](internationalization.md) for information on adding translations for recipe content
- [Adding New Pages](adding-new-pages.md) for guidance on adding new recipe-related pages
