import { Container, Grid, Image } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import IMAGE_TWO from "@/shared/assets/image/spagetti.png";
import IMAGE_ONE from "@/shared/assets/image/PEROBIG.png";
import { PageTitle } from "@/shared/ui";
import { REVIEWS } from "@/shared/constants";
import { ReviewCard } from "@/featured/review-card";

import classes from "./reviews.module.pcss";

const REVIEW_IMAGES = [IMAGE_ONE, IMAGE_ONE, IMAGE_ONE, IMAGE_TWO];

const Reviews = () => {
  const { t } = useTranslation();

  return (
    <Container size="xl" className={classes.reviewsWrapper}>
      <PageTitle title={t("reviews")} />
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Grid className={classes.reviewsWrapperGrid}>
            {REVIEWS.map(review => (
              <Grid.Col span={12} key={review.id}>
                <ReviewCard text={review.text} />
              </Grid.Col>
            ))}
          </Grid>
        </Grid.Col>
        <Grid.Col
          visibleFrom="md"
          span={6}
          className={classes.reviewsImageWrapper}>
          {REVIEW_IMAGES.map(image => (
            <Image
              key={image}
              src={image}
              height={400}
              width={400}
              fit="contain"
              className={classes.backgroundImages}
            />
          ))}
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default Reviews;
