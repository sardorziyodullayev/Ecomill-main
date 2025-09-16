import {
  Box,
  Center,
  Container,
  Flex,
  Grid,
  Image,
  Text,
  Title,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import classes from "./home-cards.module.pcss";

type HomeCardsProps = {
  id: number;
  header: string;
  title: string;
  description: string;
  image: string;
  isReverse?: boolean;
};

const HomeCards = ({
  id,
  header,
  title,
  description,
  image,
  isReverse = false,
}: HomeCardsProps) => {
  const { t } = useTranslation();

  const direction: any = useMatches({
    base: true,
    md: false,
  });

  return (
    <Container size="xl">
      <Grid
        className={classes.homeCardsWrapper}
        gutter={100}
        style={{ display: "flex", flexDirection: "row-reverse" }}>
        {direction ? (
          <>
            <Grid.Col span={{ base: 12, md: 6 }} mt={20}>
              <Image src={image} alt={t(title)} height={400} />
            </Grid.Col>
            <Grid.Col
              span={{ base: 12, md: 6 }}
              className={classes.homeCardsDetail}>
              <Title className={classes.homeCardsNumber}>0{id}</Title>
              <Center className={classes.homeCardsWrapperCenter}>
                <Flex align="center" gap={24} className={classes.homeCardsHead}>
                  <Box className={classes.homeCardsDivider} />
                  <Title className={classes.homeCardsHeadTitle}>
                    {t(header)}
                  </Title>
                </Flex>
                <Title className={classes.homeCardsTitle}>{t(title)}</Title>
                <Text className={classes.homeCardsText}>{t(description)}</Text>
              </Center>
            </Grid.Col>
          </>
        ) : isReverse ? (
          <>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Image src={image} alt={t(title)} height={700} />
            </Grid.Col>
            <Grid.Col
              span={{ base: 12, md: 6 }}
              className={classes.homeCardsDetail}>
              <Title className={classes.homeCardsNumber}>0{id}</Title>
              <Center className={classes.homeCardsWrapperCenter}>
                <Flex align="center" gap={24} className={classes.homeCardsHead}>
                  <Box className={classes.homeCardsDivider} />
                  <Title className={classes.homeCardsHeadTitle}>
                    {t(header)}
                  </Title>
                </Flex>
                <Title className={classes.homeCardsTitle}>{t(title)}</Title>
                <Text className={classes.homeCardsText}>{t(description)}</Text>
              </Center>
            </Grid.Col>
          </>
        ) : (
          <>
            <Grid.Col
              span={{ base: 12, md: 6 }}
              className={classes.homeCardsDetail}>
              <Title className={classes.homeCardsNumber}>0{id}</Title>
              <Center className={classes.homeCardsWrapperCenter}>
                <Flex align="center" gap={24} className={classes.homeCardsHead}>
                  <Box className={classes.homeCardsDivider} />
                  <Title className={classes.homeCardsHeadTitle}>
                    {t(header)}
                  </Title>
                </Flex>
                <Title className={classes.homeCardsTitle}>{t(title)}</Title>
                <Text className={classes.homeCardsText}>{t(description)}</Text>
              </Center>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Image src={image} alt={t(title)} height={700} />
            </Grid.Col>
          </>
        )}
      </Grid>
    </Container>
  );
};

export default HomeCards;
