import { ReactElement } from "react";
import { Grid } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import { CATALOG_FLOUR_PRODUCTS } from "@/shared/constants";
import { ProductCard } from "@/featured/product-card";

import classes from "./all-catalog.module.pcss";

/**
 * AllCatalog Component
 *
 * This component renders a catalog of products in a responsive grid layout.
 * Each product is displayed using the ProductCard component.
 * The product descriptions are translated using the `useTranslation` hook from `react-i18next`.
 *
 * @returns {JSX.Element} The rendered AllCatalog component.
 */
const AllCatalog = (): ReactElement => {
  const { t } = useTranslation();

  return (
    <Grid grow className={classes.catalogContainerGrid}>
      {CATALOG_FLOUR_PRODUCTS.map((product: any, index: number) => (
        <Grid.Col span={{ base: 12, md: 4, sm: 6 }} key={index}>
          <ProductCard
            image={product.image}
            title={t(product.title)}
            description={t(product.description)}
            weight={product.weight}
            id={product.id}
          />
        </Grid.Col>
      ))}
    </Grid>
  );
};

export default AllCatalog;
