// @ts-ignore
import { useTranslation } from "react-i18next";

/**
 * CATALOG_SEGMENT_PRODUCTS Function
 *
 * This function generates an array of catalog segment products, each containing
 * a translated label and a corresponding value. The translations are handled
 * using the `useTranslation` hook from `react-i18next`.
 *
 * @returns {Array<{ label: string, value: string }>} An array of catalog segment products
 * with translated labels and their respective values.
 */
export const CATALOG_SEGMENT_PRODUCTS = () => {
  // Hook for handling translations
  const { t } = useTranslation();

  return [
    { label: t("flour"), value: "flour" },
    { label: t("pastas"), value: "pasta" },
    { label: t("others"), value: "others" },
  ];
};
