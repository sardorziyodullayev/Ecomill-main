import { Flex, Text } from "@mantine/core";

import classes from "./page-title.module.pcss";

interface PageTitleProps {
  title: string;
}

export const PageTitle = ({ title }: PageTitleProps) => {
  return (
    <Flex justify="center">
      <Text className={classes.pageTitle} variant="custom">
        {title}
      </Text>
    </Flex>
  );
};
