import {
  BackgroundImage,
  Box,
  Container,
  Divider,
  Flex,
  Grid,
  Image,
  Stack,
  Text,
  Title,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { ReactElement } from "react";

import IMG1 from "@/shared/assets/image/st.png";
import IMG2 from "@/shared/assets/image/macaron.png";
import IMG3 from "@/shared/assets/image/macaron2.png";
import ICON_ONE from "@/shared/assets/icon/home_1.png";
import ICON_TWO from "@/shared/assets/icon/home_2.png";
import ICON_THREE from "@/shared/assets/icon/home_3.png";
import BACKGROUND_1 from "@/shared/assets/image/thing.png";
import HomeCards from "@/featured/home/home-cards";
import { HOME_PRODUCTS_CARD } from "@/shared/constants";
import { TESTIMONIAL_CARDS } from "@/shared/constants/testimonial-cards.ts";
import TestimonialCards from "@/featured/home/testimonial-cards";
import Parallax from "@/featured/home/parallax";
import BG from "@/shared/assets/image/bg.png";
import Map from "@/featured/home/map";

import classes from "./home.module.pcss";

// Extract card data as a reusable array
const aboutCards = [
  {
    image: IMG1,
    label: "abouts.about-1.label",
    description: "abouts.about-1.description",
  },
  {
    image: IMG2,
    label: "abouts.about-2.label",
    description: "abouts.about-2.description",
  },
  {
    image: IMG3,
    label: "abouts.about-3.label",
    description: "abouts.about-3.description",
  },
];

const Home = (): ReactElement => {
  const { t } = useTranslation();
  const isMd = useMatches({
    base: 300,
    md: 600,
  });

  // Helper function to render cards
  const renderAboutCard = (card: {
    image: string;
    label: string;
    description: string;
  }) => (
    <Box className={classes.homeAboutBox} key={card.label}>
      <Image src={card.image} className={classes.homeAboutBoxImage} />
      <Box className={classes.homeAboutBoxBefore}>
        <Title className={classes.boxBeforeTitle}>{t(card.label)}</Title>
        <Text className={classes.boxBeforeText}>{t(card.description)}</Text>
      </Box>
    </Box>
  );

  return (
    <>
      <BackgroundImage src={BG} h={isMd}>
        <Box className={classes.headerHero} />
      </BackgroundImage>
      <Box className={classes.homeAbout}>
        <Divider size="xl" color="#FEBA5C" mb="xl" />
        <Container size="xl">
          <Title className={classes.homeAboutTitle}>{t("about-us")}</Title>
          <Text className={classes.homeAboutText}>
            {t("about-us-description")}
          </Text>
          <Flex className={classes.homeAboutRoundCard}>
            {aboutCards.map(renderAboutCard)}
          </Flex>
        </Container>
      </Box>

      <Map />

      <Box className={classes.advantages}>
        <Divider size="xl" color="#FEBA5C" mb="xl" />
        <Container size="xl" className={classes.advantagesContainer}>
          <Title className={classes.advantagesTitle}>
            {t("advantages.label")}
          </Title>
          <Text className={classes.advantagesText}>
            Lorem ipsum is common placeholder text used to demonstrate the
            graphic elements of a document or visual presentation.
          </Text>
          <Grid grow className={classes.advantagesGrid}>
            {[
              {
                title: "advantages.advantages-1.title",
                text: "advantages.advantages-1.description",
                icon: ICON_ONE,
              },
              {
                title: "advantages.advantages-2.title",
                text: "advantages.advantages-2.description",
                icon: ICON_TWO,
              },
              {
                title: "advantages.advantages-3.title",
                text: "advantages.advantages-3.description",
                icon: ICON_THREE,
              },
            ].map(({ title, text, icon }, index) => (
              <Grid.Col span={4} key={index}>
                <Stack className={classes.advantagesStack}>
                  <Image src={icon} w={32} />
                  <Title className={classes.advantagesGridTitle}>
                    {t(title)}
                  </Title>
                  <Text className={classes.advantagesGridText}>{t(text)}</Text>
                </Stack>
              </Grid.Col>
            ))}
          </Grid>
        </Container>
      </Box>

      {HOME_PRODUCTS_CARD.map(product => (
        <HomeCards key={product.id} {...product} />
      ))}

      <Box className={classes.homeParallax}>
        <Parallax />
      </Box>

      <Box className={classes.testimonials}>
        <Image
          visibleFrom="md"
          src={BACKGROUND_1}
          className={`${classes.testimonialsBack} ${classes.testimonialsBack1}`}
        />
        <Image
          visibleFrom="md"
          src={BACKGROUND_1}
          className={`${classes.testimonialsBack} ${classes.testimonialsBack2}`}
        />
        <Image
          visibleFrom="md"
          src={BACKGROUND_1}
          className={`${classes.testimonialsBack} ${classes.testimonialsBack3}`}
        />
        <Divider size="xl" color="#FEBA5C" mb="xl" />
        <Container size="xl" style={{ zIndex: 100 }}>
          <Flex justify="flex-end">
            <Stack>
              <Title className={classes.testimonialsTitle}>
                {t("manufacturing")
                  .split(" ")
                  .map((word: string) => (
                    <>
                      {word} <br />
                    </>
                  ))}
              </Title>
              <Text className={classes.testimonialsDescription}>
                Lorem ipsum is common placeholder text used to demonstrate the
              </Text>
            </Stack>
          </Flex>
        </Container>

        {TESTIMONIAL_CARDS.map(testimonial => (
          <TestimonialCards key={testimonial.id} {...testimonial} />
        ))}
        <Divider size="xl" color="#FEBA5C" mt={100} />
      </Box>
    </>
  );
};

export default Home;
