import {
  BackgroundImage,
  Box,
  Container,
  Image,
  Stack,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import { PageTitle } from "@/shared/ui";
import { RECIPE_LIST } from "@/shared/constants";
import { RecipeCard } from "@/featured/recipe-card";
import BG from "@/shared/assets/image/recipe.png";
import classes from "@/pages/guarantees/ui/guarantees.module.pcss";
import RAYS from "@/shared/assets/image/rays.png";

const RecipesCatalog = () => {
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
      <Container size="xl" mb={100}>
        <PageTitle title={t("recipe")} />
        {RECIPE_LIST.map(recipe => (
          <RecipeCard
            image={recipe.image}
            title={recipe.title}
            description={recipe.description}
            isReverse={recipe.isReverse}
          />
        ))}
      </Container>
    </>
  );
};

export default RecipesCatalog;
