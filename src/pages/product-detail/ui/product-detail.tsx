import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useParams } from "react-router-dom";
// @ts-ignore
import { useTranslation } from "react-i18next";

import { CATALOG_FLOUR_PRODUCTS, CATALOG_PRODUCTS } from "@/shared/constants";
import { END_PATHS } from "@/shared/lib/types";

import classes from "./product-detail.module.pcss";

const ProductDetail = () => {
  const { productId, categoryId }: any = useParams();
  const { t } = useTranslation();

  const product = END_PATHS[categoryId];

  const DATA: any = {
    FLOUR: CATALOG_FLOUR_PRODUCTS,
    PASTA: CATALOG_PRODUCTS,
  };

  return (
    <Box>
      <Box className={classes.productDetailHeader}>
        <Container size="xl">
          <Group>
            <Title className={classes.productDetailHeaderTitle}>
              {t(DATA[product][productId].title)}
            </Title>
            <Divider ml={50} orientation="vertical" visibleFrom="sm" />
            <Text className={classes.productDetailHeaderText}>
              Kazakhstan flour
            </Text>
          </Group>
        </Container>
      </Box>
      <Container size="xl" className={classes.productDetailWrapper}>
        <Grid className={classes.productDetailWrapperGrid}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Image
              className={classes.productDetailWrapperGridCardI}
              src={DATA[product][productId].image}
              alt="Penne Pasta"
            />
          </Grid.Col>
          <Grid.Col
            span={{ base: 12, md: 6 }}
            className={classes.productDetailWrapperGridCardDescriptionC}>
            <Stack gap={0} className={classes.productDetailAbout}>
              <Title className={classes.productDetailWrapperGridCardTitle}>
                {t(DATA[product][productId].title)}
              </Title>
              <Title mt={24} className={classes.productCharacter}>
                {t("characteristics.characteristic-1")} №1: <span> 50 u</span>
              </Title>
              <Title className={classes.productCharacter}>
                {t("characteristics.characteristic-2")} №2: <span> 45%</span>
              </Title>
              <Title className={classes.productCharacter}>
                {t("characteristics.characteristic-3")} №3: <span> 75 %</span>
              </Title>
              <Title className={classes.productCharacter}>
                {t("characteristics.characteristic-4")} №4: <span> 30 t</span>
              </Title>
              <Title
                mt={24}
                className={classes.productDetailWrapperGridCardTitle}>
                Watering
              </Title>
              <Text
                mt={24}
                className={classes.productDetailWrapperGridCardDescription}>
                {t(DATA[product][productId].description)}
              </Text>
              <Button mt={50} className={classes.orderButton} w="max-content">
                {t("ordered")}
              </Button>
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
      <Divider size="xl" color="#FEBA5C" />
    </Box>
  );
};

export default ProductDetail;
