import {
  Card,
  Flex,
  Grid,
  Image,
  List,
  Space,
  Spoiler,
  Text,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import classes from "./recipe-card.module.pcss";

export const RecipeCard = ({ image, title, description, isReverse }: any) => {
  const { t } = useTranslation();
  const direction: any = useMatches({
    base: true,
    md: false,
  });

  return (
    <Card className={classes.recipeCardWrapper}>
      <Grid
        className={classes.recipeCardWrapperGroup}
        style={{ alignSelf: isReverse ? "flex-end" : "flex-start" }}>
        {direction ? (
          <>
            <Grid.Col
              span={{ base: 12, md: 5 }}
              className={classes.recipeCardImageBox}>
              <Image
                src={image}
                alt={title}
                className={classes.recipeCardImage}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Text className={classes.recipeCardTitle}>{title}</Text>
              <Spoiler
                maxHeight={90}
                className={classes.recipeCardSpoiler}
                showLabel={
                  <Text className={classes.recipeCardShowMore}>
                    {t("show-more")}{" "}
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      style={{ rotate: "45deg" }}
                    />
                  </Text>
                }
                hideLabel={
                  <Text className={classes.recipeCardShowMore}>
                    {t("less-more")}{" "}
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      style={{ rotate: "-45deg" }}
                    />
                  </Text>
                }>
                <List type="ordered">
                  {description.list.map((item: string) => (
                    <List.Item className={classes.recipeListItem}>
                      {t(`recipe-list.lists.${item}`)}
                    </List.Item>
                  ))}
                </List>
                <Space h="md" />
                <List type="unordered">
                  {description.ingredient.map((item: string) => (
                    <List.Item className={classes.recipeListItem}>
                      {t(`recipe-list.ingredients.${item}`)}
                    </List.Item>
                  ))}
                </List>
              </Spoiler>
            </Grid.Col>
          </>
        ) : isReverse ? (
          <Flex maw={1100}>
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Text className={classes.recipeCardTitle}>{title}</Text>
              <Spoiler
                maxHeight={90}
                className={classes.recipeCardSpoiler}
                showLabel={
                  <Text className={classes.recipeCardShowMore}>
                    {t("show-more")}{" "}
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      style={{ rotate: "45deg" }}
                    />
                  </Text>
                }
                hideLabel={
                  <Text className={classes.recipeCardShowMore}>
                    {t("less-more")}{" "}
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      style={{ rotate: "-45deg" }}
                    />
                  </Text>
                }>
                <List type="ordered">
                  {description.list.map((item: string) => (
                    <List.Item className={classes.recipeListItem}>
                      {t(`recipe-list.lists.${item}`)}
                    </List.Item>
                  ))}
                </List>
                <Space h="md" />
                <List type="unordered">
                  {description.ingredient.map((item: string) => (
                    <List.Item className={classes.recipeListItem}>
                      {t(`recipe-list.ingredients.${item}`)}
                    </List.Item>
                  ))}
                </List>
              </Spoiler>
            </Grid.Col>
            <Grid.Col
              span={{ base: 12, md: 5 }}
              className={classes.recipeCardImageBox}>
              <Image
                src={image}
                alt={title}
                className={classes.recipeCardImage}
              />
            </Grid.Col>
          </Flex>
        ) : (
          <Flex maw={1100}>
            <Grid.Col
              span={{ base: 12, md: 5 }}
              className={classes.recipeCardImageBox}>
              <Image
                src={image}
                alt={title}
                className={classes.recipeCardImage}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Text className={classes.recipeCardTitle}>{title}</Text>
              <Spoiler
                maxHeight={90}
                className={classes.recipeCardSpoiler}
                showLabel={
                  <Text className={classes.recipeCardShowMore}>
                    {t("show-more")}{" "}
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      style={{ rotate: "45deg" }}
                    />
                  </Text>
                }
                hideLabel={
                  <Text className={classes.recipeCardShowMore}>
                    {t("less-more")}{" "}
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      style={{ rotate: "-45deg" }}
                    />
                  </Text>
                }>
                <List type="ordered">
                  {description.list.map((item: string) => (
                    <List.Item className={classes.recipeListItem}>
                      {t(`recipe-list.lists.${item}`)}
                    </List.Item>
                  ))}
                </List>
                <Space h="md" />
                <List type="unordered">
                  {description.ingredient.map((item: string) => (
                    <List.Item className={classes.recipeListItem}>
                      {t(`recipe-list.ingredients.${item}`)}
                    </List.Item>
                  ))}
                </List>
              </Spoiler>
            </Grid.Col>
          </Flex>
        )}
      </Grid>
    </Card>
  );
};
