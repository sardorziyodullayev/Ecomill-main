import { Text } from "@mantine/core";

import classes from "./page-description.module.pcss";

interface PageDescriptionProps {
  description: string;
}

export const PageDescription = ({ description }: PageDescriptionProps) => {
  return (
    <Text className={classes.pageDescription} variant="custom">
      {description}
    </Text>
  );
};
