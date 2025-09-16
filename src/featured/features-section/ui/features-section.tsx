import { ReactElement } from "react";
import { Button, Card, Container, Image, Text } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { Link } from "react-router-dom";
// @ts-ignore
import { useTranslation } from "react-i18next";

import { FEATURES } from "@/shared/constants";

import classes from "./features-section.module.pcss";

/**
 * FeaturesSection Component
 *
 * This component renders a section showcasing features in a carousel format.
 * Each feature is displayed as a card with an image, title, description, and a button link.
 *
 * @returns {JSX.Element} The rendered FeaturesSection component.
 */
export const FeaturesSection = (): ReactElement => {
  const { t } = useTranslation();

  return (
    <Container size="xl" className={classes.featuresSectionWrapper}>
      {/* Carousel to display feature cards */}
      <Carousel
        loop
        slideGap="md"
        align="start"
        withControls={false}
        slideSize={{ base: "100%", sm: "50%", md: "33.333333%" }}>
        {FEATURES.map(
          ({ id, title, buttonLabel, image, description, link }) => (
            <Carousel.Slide key={id}>
              {/* Card for each feature */}
              <Card className={classes.featuresSectionWrapperCard}>
                <Card.Section>
                  {/* Feature image */}
                  <Image
                    src={image}
                    alt={title}
                    className={classes.featuresSectionWrapperCardImage}
                  />
                </Card.Section>

                {/* Feature title */}
                <Text className={classes.featuresSectionWrapperCardTitle}>
                  {t(title)}
                </Text>

                {/* Feature description */}
                <Text className={classes.featuresSectionWrapperCardDescription}>
                  {t(description)}
                </Text>

                {/* Link with button to navigate to the feature */}
                <Link
                  to={link}
                  aria-label={title}
                  className={classes.featuresSectionWrapperCardLink}>
                  <Button className={classes.featuresSectionWrapperCardButton}>
                    {t(buttonLabel)}
                  </Button>
                </Link>
              </Card>
            </Carousel.Slide>
          ),
        )}
      </Carousel>
    </Container>
  );
};
