# Internationalization

Ecomill supports multiple languages through internationalization (i18n). This document explains how internationalization is implemented in the project and how to work with it.

## i18n Setup

The internationalization setup is defined in `src/i18n.ts`. The project uses the [i18next](https://www.i18next.com/) library along with several plugins:

- **i18next**: The core internationalization framework
- **i18next-browser-languagedetector**: Detects the user's preferred language
- **i18next-http-backend**: Loads translation files from the server
- **react-i18next**: React bindings for i18next

## Configuration

The i18n configuration in `src/i18n.ts` initializes i18next with the necessary plugins and options:

```typescript
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    debug: process.env.NODE_ENV === "development",
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;
```

This configuration:

- Uses the HTTP backend to load translation files
- Detects the user's preferred language
- Initializes React bindings
- Sets English as the fallback language
- Enables debug mode in development
- Configures interpolation and React options

## Translation Files

Translation files are stored in the `public/locales` directory, organized by language code:

```
public/
└── locales/
    ├── en/
    │   └── translation.json
    ├── ru/
    │   └── translation.json
    └── other languages...
```

Each language directory contains a `translation.json` file with key-value pairs for translations:

```json
{
  "welcome": "Welcome to Ecomill",
  "product": "Product",
  "home-product-description": "Eco-friendly products for your home",
  "show-more": "Show more",
  "fast-recipe": "Quick Recipes"
}
```

## Using Translations

### In Components

To use translations in a component, import the `useTranslation` hook from `react-i18next`:

```typescript
import { useTranslation } from "react-i18next";

const MyComponent = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("welcome")}</h1>
      <p>{t("home-product-description")}</p>
    </div>
  );
};
```

### With Variables

You can include variables in your translations:

```json
{
  "greeting": "Hello, {{name}}!"
}
```

And use them in your components:

```typescript
const MyComponent = () => {
  const { t } = useTranslation();
  const name = "John";

  return <p>{t("greeting", { name })}</p>; // Outputs: "Hello, John!"
};
```

### Pluralization

i18next supports pluralization:

```json
{
  "items": "{{count}} item",
  "items_plural": "{{count}} items"
}
```

In your component:

```typescript
const MyComponent = () => {
  const { t } = useTranslation();
  const count = 5;

  return <p>{t("items", { count })}</p>; // Outputs: "5 items"
};
```

## Changing Language

To change the language programmatically, use the `i18n.changeLanguage` method:

```typescript
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <button onClick={() => changeLanguage("en")}>English</button>
      <button onClick={() => changeLanguage("ru")}>Русский</button>
    </div>
  );
};
```

## TypeScript Integration

The project includes TypeScript definitions for i18next. To ensure type safety for translation keys, you can define a type for your translations:

```typescript
// src/shared/types/i18n.ts
import { Resource } from "i18next";

export interface I18nResources extends Resource {
  en: {
    translation: {
      welcome: string;
      product: string;
      "home-product-description": string;
      "show-more": string;
      "fast-recipe": string;
      // Add more keys as needed
    };
  };
  // Add more languages as needed
}
```

Then, update your `react-i18next.d.ts` file:

```typescript
// src/react-i18next.d.ts
import "react-i18next";
import { I18nResources } from "@/shared/types/i18n";

declare module "react-i18next" {
  interface CustomTypeOptions {
    resources: I18nResources;
  }
}
```

This will provide type checking for translation keys when using the `t` function.

## Adding New Translations

To add a new translation:

1. Add the translation key and value to each language's `translation.json` file
2. If using TypeScript with type definitions, update the `I18nResources` interface

For example, to add a "contact-us" translation:

```json
// public/locales/en/translation.json
{
  "contact-us": "Contact Us"
}

// public/locales/ru/translation.json
{
  "contact-us": "Свяжитесь с нами"
}
```

And update the TypeScript definition:

```typescript
export interface I18nResources extends Resource {
  en: {
    translation: {
      // Existing keys
      "contact-us": string;
    };
  };
}
```

## Adding a New Language

To add a new language:

1. Create a new directory in `public/locales` with the language code (e.g., `fr` for French)
2. Add a `translation.json` file with translations for all keys
3. Update the language switcher to include the new language
4. If using TypeScript with type definitions, update the `I18nResources` interface

## Best Practices

- Use meaningful keys that describe the content
- Keep translations organized by context or feature
- Ensure all keys are present in all language files
- Use variables for dynamic content
- Test your application with different languages

## Next Steps

To learn more about internationalization in the application, you might want to explore:

- [i18next Documentation](https://www.i18next.com/overview/introduction)
- [react-i18next Documentation](https://react.i18next.com/)
- [Adding Translations](adding-translations.md) for a step-by-step guide on adding new translations
