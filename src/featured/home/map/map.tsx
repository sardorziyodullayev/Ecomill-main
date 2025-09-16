import { Box, Container, Grid, Image, Stack, Text, Title } from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
// @ts-ignore
import { useTranslation } from "react-i18next";

import MAP from "@/shared/assets/image/map.png";

import classes from "./map.module.pcss";

const Map = () => {
  const { t } = useTranslation();

  return (
    <Box className={classes.homeDelivery}>
      <Container size="xl">
        <Grid className={classes.deliveryGrid}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack className={classes.deliveryGridStack}>
              <Title className={classes.deliveryTitle}>
                {t("delivery.title")}
              </Title>
              <Text className={classes.deliveryText}>
                {t("delivery.description")}
              </Text>
              <Link to="/contact" className={classes.deliveryTitle2}>
                {t("connect-with-us")}{" "}
                <FontAwesomeIcon
                  icon={faArrowRight}
                  style={{ rotate: "-45deg" }}
                />
              </Link>
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Image src={MAP} />
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
};
export default Map;
