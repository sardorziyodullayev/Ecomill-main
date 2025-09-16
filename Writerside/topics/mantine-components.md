# Mantine UI Components

The Ecomill project uses [Mantine](https://mantine.dev/) as its primary UI component library. Mantine provides a comprehensive set of accessible and customizable React components that help maintain a consistent design across the application.

## Overview

Mantine is a React UI library with a focus on usability, accessibility, and developer experience. The library includes more than 100 customizable components and hooks to cover most of the use cases in modern web applications.

## Installation and Setup

Mantine is already set up in the Ecomill project. The core packages are installed as dependencies in `package.json`:

```json
{
  "dependencies": {
    "@mantine/core": "^7.17.1",
    "@mantine/hooks": "^7.17.1",
    "@mantine/form": "^7.17.1",
    "@mantine/dates": "^7.17.1",
    "@mantine/notifications": "^7.17.1",
    "@mantine/carousel": "^7.17.1",
    "@mantine/modals": "^7.17.1",
    "@emotion/react": "^11.14.0",
    "@emotion/cache": "^11.14.0",
    "@emotion/serialize": "^1.3.3",
    "@emotion/utils": "^1.4.2"
  }
}
```

## Core Components

Here are some of the most commonly used Mantine components in the Ecomill project:

### Layout Components

#### Container

`Container` is used to center content horizontally with a maximum width:

```tsx
import { Container } from "@mantine/core";

function MyComponent() {
  return (
    <Container size="xl">
      {/* Content */}
    </Container>
  );
}
```

#### Grid

`Grid` is used for creating responsive layouts:

```tsx
import { Grid } from "@mantine/core";

function MyComponent() {
  return (
    <Grid>
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        {/* Column content */}
      </Grid.Col>
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        {/* Column content */}
      </Grid.Col>
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        {/* Column content */}
      </Grid.Col>
    </Grid>
  );
}
```

#### Flex

`Flex` is used for one-dimensional layouts using the flexbox model:

```tsx
import { Flex } from "@mantine/core";

function MyComponent() {
  return (
    <Flex
      direction={{ base: "column", sm: "row" }}
      gap="md"
      justify="space-between"
      align="center"
    >
      {/* Flex items */}
    </Flex>
  );
}
```

### Typography Components

#### Title

`Title` is used for headings:

```tsx
import { Title } from "@mantine/core";

function MyComponent() {
  return (
    <>
      <Title order={1}>Heading 1</Title>
      <Title order={2}>Heading 2</Title>
      <Title order={3}>Heading 3</Title>
    </>
  );
}
```

#### Text

`Text` is used for paragraphs and other text content:

```tsx
import { Text } from "@mantine/core";

function MyComponent() {
  return (
    <>
      <Text>Regular text</Text>
      <Text size="sm" color="dimmed">Small dimmed text</Text>
      <Text weight={700}>Bold text</Text>
    </>
  );
}
```

### Input Components

#### TextInput

`TextInput` is used for text input fields:

```tsx
import { TextInput } from "@mantine/core";

function MyComponent() {
  return (
    <TextInput
      label="Email"
      placeholder="your@email.com"
      required
      error="Invalid email"
    />
  );
}
```

#### Select

`Select` is used for dropdown selection:

```tsx
import { Select } from "@mantine/core";

function MyComponent() {
  return (
    <Select
      label="Category"
      placeholder="Select a category"
      data={[
        { value: "category1", label: "Category 1" },
        { value: "category2", label: "Category 2" },
        { value: "category3", label: "Category 3" },
      ]}
    />
  );
}
```

### Interactive Components

#### Button

`Button` is used for actions:

```tsx
import { Button } from "@mantine/core";

function MyComponent() {
  return (
    <>
      <Button>Primary Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button variant="light">Light Button</Button>
      <Button disabled>Disabled Button</Button>
      <Button loading>Loading Button</Button>
    </>
  );
}
```

#### Card

`Card` is used for displaying content in a card format:

```tsx
import { Card, Text, Button, Group } from "@mantine/core";

function MyComponent() {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Card.Section>
        {/* Card header content */}
      </Card.Section>
      
      <Group position="apart" mt="md" mb="xs">
        <Text weight={500}>Card Title</Text>
      </Group>
      
      <Text size="sm" color="dimmed">
        Card description
      </Text>
      
      <Button variant="light" color="blue" fullWidth mt="md" radius="md">
        Action
      </Button>
    </Card>
  );
}
```

#### Tabs

`Tabs` is used for tabbed interfaces:

```tsx
import { Tabs } from "@mantine/core";

function MyComponent() {
  return (
    <Tabs defaultValue="gallery">
      <Tabs.List>
        <Tabs.Tab value="gallery">Gallery</Tabs.Tab>
        <Tabs.Tab value="messages">Messages</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="gallery">Gallery panel</Tabs.Panel>
      <Tabs.Panel value="messages">Messages panel</Tabs.Panel>
      <Tabs.Panel value="settings">Settings panel</Tabs.Panel>
    </Tabs>
  );
}
```

## Hooks

Mantine provides a set of hooks that can be used to enhance your components:

### useForm

`useForm` is used for form state management:

```tsx
import { useForm } from "@mantine/form";
import { TextInput, Button, Group, Box } from "@mantine/core";

function MyForm() {
  const form = useForm({
    initialValues: {
      email: "",
      name: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      name: (value) => (value.length < 2 ? "Name must have at least 2 letters" : null),
    },
  });

  return (
    <Box component="form" onSubmit={form.onSubmit((values) => console.log(values))}>
      <TextInput
        label="Email"
        placeholder="your@email.com"
        {...form.getInputProps("email")}
      />
      <TextInput
        label="Name"
        placeholder="John Doe"
        mt="md"
        {...form.getInputProps("name")}
      />
      <Group position="right" mt="md">
        <Button type="submit">Submit</Button>
      </Group>
    </Box>
  );
}
```

### useDisclosure

`useDisclosure` is used for controlling the open/closed state:

```tsx
import { useDisclosure } from "@mantine/hooks";
import { Modal, Button } from "@mantine/core";

function MyComponent() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal opened={opened} onClose={close} title="Modal Title">
        Modal content
      </Modal>
    </>
  );
}
```

## Responsive Design

Mantine components support responsive props that allow you to define different values for different screen sizes:

```tsx
import { Grid } from "@mantine/core";

function MyComponent() {
  return (
    <Grid>
      <Grid.Col span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
        {/* This column will take:
            - 12/12 columns on mobile (base)
            - 6/12 columns on small screens (sm)
            - 4/12 columns on medium screens (md)
            - 3/12 columns on large screens (lg)
        */}
      </Grid.Col>
    </Grid>
  );
}
```

## Theming

The Ecomill project uses a custom Mantine theme to maintain a consistent look and feel across the application. The theme is defined in `src/app/providers/theme-provider.tsx`:

```tsx
import { MantineProvider, createTheme } from "@mantine/core";

const theme = createTheme({
  colors: {
    // Custom colors
  },
  fontFamily: "Inter, sans-serif",
  // Other theme settings
});

export function ThemeProvider({ children }) {
  return (
    <MantineProvider theme={theme}>
      {children}
    </MantineProvider>
  );
}
```

## Best Practices

When using Mantine components in the Ecomill project, follow these best practices:

1. **Use Mantine components whenever possible** instead of creating custom components for basic UI elements
2. **Leverage responsive props** to ensure your components work well on all screen sizes
3. **Use the theme variables** for colors, spacing, and other design tokens to maintain consistency
4. **Combine with CSS modules** for component-specific styling that can't be achieved with Mantine props
5. **Use Mantine hooks** for common patterns like forms, modals, and other UI interactions

## Example: Product Card

Here's an example of how Mantine components are used to create a product card in the Ecomill project:

```tsx
import { Card, Image, Text, Badge, Button, Group } from "@mantine/core";
import { Link } from "react-router-dom";
import classes from "./product-card.module.pcss";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    image: string;
    price: string;
    category: string;
    isNew?: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder className={classes.card}>
      <Card.Section>
        <Image
          src={product.image}
          height={160}
          alt={product.name}
          className={classes.image}
        />
      </Card.Section>

      <Group position="apart" mt="md" mb="xs">
        <Text weight={500}>{product.name}</Text>
        {product.isNew && (
          <Badge color="green" variant="light">
            New
          </Badge>
        )}
      </Group>

      <Text size="sm" color="dimmed" className={classes.description}>
        Category: {product.category}
      </Text>

      <Text weight={700} size="xl" mt="md">
        {product.price}
      </Text>

      <Button
        component={Link}
        to={`/catalog/product-detail/${product.id}`}
        variant="light"
        color="blue"
        fullWidth
        mt="md"
        radius="md"
      >
        View Details
      </Button>
    </Card>
  );
}
```

## Next Steps

To learn more about Mantine and how it's used in the Ecomill project, you might want to explore:

- [Mantine Documentation](https://mantine.dev/getting-started/) for comprehensive information about all components and hooks
- [Custom Components](custom-components.md) for information about custom UI components built on top of Mantine
- [UI Overview](ui-overview.md) for a high-level overview of the UI architecture in the Ecomill project
