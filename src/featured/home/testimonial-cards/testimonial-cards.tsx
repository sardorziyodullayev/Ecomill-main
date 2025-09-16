import { Container, Grid, Stack, Text, Title, useMatches } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import classes from "./testimonial-cards.module.pcss";

type TestimonialCardsProps = {
  id?: number;
  title: string;
  description: string;
  content: string;
  isReverse?: boolean;
};

const TestimonialCards = ({
  title,
  description,
  isReverse = false,
  content,
}: TestimonialCardsProps) => {
  const { t } = useTranslation();
  const direction: any = useMatches({
    base: true,
    md: false,
  });

  return (
    <Container size="xl">
      <Grid
        className={classes.testimonialWrapper}
        // gutter={direction ? 50 : 100}
        style={{ display: "flex", flexDirection: "row-reverse" }}>
        {direction ? (
          <>
            <Grid.Col span={{ base: 12, md: 6 }} mb={50}>
              <Stack>
                <Title className={classes.testimonialTitle}>{t(title)}</Title>
                <Text className={classes.testimonialDescription}>
                  {t(description)}
                </Text>
                <Text className={classes.testimonialContent}>{t(content)}</Text>
              </Stack>
            </Grid.Col>
            {!direction && <Grid.Col span={{ base: 12, md: 6 }}></Grid.Col>}
          </>
        ) : isReverse ? (
          <>
            <Grid.Col
              span={{ base: 12, md: 6 }}
              className={classes.testimonialContentBlur}>
              <Stack>
                <Title className={classes.testimonialTitle}>{t(title)}</Title>
                <Text className={classes.testimonialDescription}>
                  {t(description)}
                </Text>
                <Text className={classes.testimonialContent}>{t(content)}</Text>
              </Stack>
            </Grid.Col>
            {!direction && <Grid.Col span={{ base: 12, md: 6 }}></Grid.Col>}
          </>
        ) : (
          <>
            {!direction && <Grid.Col span={{ base: 12, md: 6 }}></Grid.Col>}
            <Grid.Col
              span={{ base: 12, md: 6 }}
              className={classes.testimonialContentBlur}>
              <Stack>
                <Title ta="right" className={classes.testimonialTitle}>
                  {t(title)}
                </Title>
                <Text ta="right" className={classes.testimonialDescription}>
                  {t(description)}
                </Text>
                <Text ta="right" className={classes.testimonialContent}>
                  {t(content)}
                </Text>
              </Stack>
            </Grid.Col>
          </>
        )}
      </Grid>
    </Container>
  );
};

export default TestimonialCards;
