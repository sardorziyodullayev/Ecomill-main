import {
  BackgroundImage,
  Box,
  Card,
  Container,
  Divider,
  Image,
  SimpleGrid,
  Stack,
  Text,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { ReactElement } from "react";
import { Carousel } from "@mantine/carousel";

import { PageTitle } from "@/shared/ui";
import { CERTIFICATES } from "@/shared/constants";
import BG from "@/shared/assets/image/bg.png";
import RAYS from "@/shared/assets/image/rays.png";
import VECTOR from "@/shared/assets/logo/Vector.png";
import GOOGLE from "@/shared/assets/logo/google.png";
import MICROSOFT from "@/shared/assets/logo/microsoft.png";
import WALMART from "@/shared/assets/logo/walmart.png";
import FEDEX from "@/shared/assets/logo/fedex.png";
import Map from "@/featured/home/map";

import classes from "./guarantees.module.pcss";

/**
 * Guarantees Component
 *
 * This component renders a guarantee page that displays a list of certificates
 * in a responsive grid layout. Each certificate is represented as a card with an image
 * and a translated description.
 *
 * @returns {JSX.Element} The rendered Guarantees component.
 */
const Guarantees = (): ReactElement => {
  // Hook for handling translations
  const { t } = useTranslation();
  const isMd = useMatches({
    base: 300,
    md: 800,
  });

  return (
    <>
      <Stack gap={0} align="center" justify="center" pos="relative">
        <BackgroundImage src={BG} h={isMd}>
          <Box className={classes.headerHero} />
        </BackgroundImage>
        <Image
          src={RAYS}
          w="50%"
          pos="absolute"
          top="100%"
          alt="Rays"
          ml="-3%"
          style={{ zIndex: -1 }}
        />
      </Stack>
      <Container size="xl" className={classes.guaranteesWrapper}>
        {/* Page title with translation */}
        <PageTitle title={t("guarantees")} />

        {/* Grid layout for displaying certificates */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} mb={100}>
          {CERTIFICATES.map((cert, index) => (
            <Card className={classes.guaranteesCard} key={index}>
              <Card.Section>
                {/* Certificate image */}
                <Image
                  src={cert.image}
                  alt={t(cert.description)} // Translated an alt text for accessibility
                  className={classes.guaranteesCardImage}
                />
              </Card.Section>
              <Card.Section>
                {/* Certificate description */}
                <Text className={classes.guaranteesCardTitle}>
                  {t(cert.description)}
                </Text>
              </Card.Section>
            </Card>
          ))}
        </SimpleGrid>

        <PageTitle title={t("partner")} />
        <Divider />
        <Carousel
          type="container"
          slideSize={{
            base: "100%",
            "512px": "50%",
            "992px": "33.333333%",
            "1200px": "25%",
            "1408px": "20%",
          }}
          height={120}
          slideGap={50}
          controlsOffset="sm"
          controlSize={26}
          withControls={false}
          withIndicators={false}
          loop={true}>
          <Carousel.Slide style={{ display: "grid", placeItems: "center" }}>
            <Image src={VECTOR} height={30} fit="contain" />
          </Carousel.Slide>
          <Carousel.Slide style={{ display: "grid", placeItems: "center" }}>
            <Image src={GOOGLE} height={30} fit="contain" />
          </Carousel.Slide>
          <Carousel.Slide style={{ display: "grid", placeItems: "center" }}>
            <Image src={MICROSOFT} height={30} fit="contain" />
          </Carousel.Slide>
          <Carousel.Slide style={{ display: "grid", placeItems: "center" }}>
            <Image src={WALMART} height={30} fit="contain" />
          </Carousel.Slide>
          <Carousel.Slide style={{ display: "grid", placeItems: "center" }}>
            <Image src={FEDEX} height={30} fit="contain" />
          </Carousel.Slide>
        </Carousel>
        <Divider />
      </Container>

      <Map />
    </>
  );
};

export default Guarantees;
