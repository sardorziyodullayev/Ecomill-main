import { Grid } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import { CATALOG_PRODUCTS } from "@/shared/constants";
import { ProductCard } from "@/featured/product-card";

import classes from "./short-catalog.module.pcss";

const ShortCatalog = () => {
  const { t } = useTranslation();

  return (
    <>
      <Grid grow className={classes.catalogContainerGrid}>
        {CATALOG_PRODUCTS.map((product: any, index: number) => (
          <Grid.Col span={{ base: 12, md: 4, sm: 6 }} key={index}>
            <ProductCard
              image={product.image}
              title={t(product.title)}
              description={t(product.description)}
              id={product.id}
            />
          </Grid.Col>
        ))}
      </Grid>
    </>
  );
};
export default ShortCatalog;
