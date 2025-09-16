import { Avatar, Card, Flex, Group, Spoiler, Text } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { useRef, useState } from "react";

import classes from "./review-card.module.pcss";

export const ReviewCard = ({ text }: any) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const spoilerControlRef = useRef<HTMLButtonElement>(null);

  return (
    <Card className={classes.reviewCardWrapper}>
      <Spoiler
        controlRef={spoilerControlRef}
        maxHeight={95}
        className={classes.recipeCardSpoiler}
        expanded={expanded}
        showLabel={false}
        hideLabel={false}>
        <Text variant="custom" className={classes.reviewCardWrapperText}>
          {text}
        </Text>
      </Spoiler>
      <Flex justify="space-between" mt="sm" align="center">
        <Group>
          <Avatar src="https://img.freepik.com/photos-gratuite/portrait-belle-jeune-femme-coiffure-elegante-lunettes_1142-40217.jpg" />
          <Text variant="custom" className={classes.reviewCardWrapperGroupText}>
            Иван Иванов
          </Text>
        </Group>
        <Text
          className={classes.recipeCardShowMore}
          onClick={() => {
            setExpanded(prev => !prev);
            spoilerControlRef.current?.click();
          }}>
          {expanded ? t("less-more") : t("show-more")}
        </Text>
      </Flex>
    </Card>
  );
};
