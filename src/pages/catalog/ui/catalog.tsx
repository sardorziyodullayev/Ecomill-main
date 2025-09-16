import {
  BackgroundImage,
  Box,
  Container,
  Flex,
  Image,
  SegmentedControl,
  Stack,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { ReactElement, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

import { PageTitle } from "@/shared/ui";
import { CATALOG_SEGMENT_PRODUCTS } from "@/shared/constants";
import BG from "@/shared/assets/image/catalog.png";
import RAYS from "@/shared/assets/image/rays.png";

import classes from "./catalog.module.pcss";

/**
 * Catalog Component
 *
 * This component renders the main catalog page with a segmented control for navigation
 * between different catalog segments. It includes a title, description, and an outlet
 * for rendering nested routes.
 *
 * @returns {JSX.Element} The rendered Catalog component.
 */
const Catalog = (): ReactElement => {
  // State to manage the currently selected segment
  const [value, setValue] = useState("flour");

  // Hook for handling translations
  const { t } = useTranslation();

  // Hook for programmatic navigation
  const navigate = useNavigate();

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
      <Container size="xl" className={classes.catalogContainer}>
        {/* Redirect to the "all" segment by default */}
        <Navigate to="flour" replace />

        {/* Page title with translation */}
        <PageTitle title={t("catalog")} />

        {/* Header group containing the description and segmented control */}
        <Flex justify="center">
          {/* Segmented control for switching between catalog segments */}
          <SegmentedControl
            value={value} // Current selected value
            radius="md" // Border radius
            size="md" // Size of the control
            color="#FEBA5C" // Active segment color
            withItemsBorders={false}
            onChange={(val: string) => {
              // Navigate to the selected segment and update the state
              navigate(`/catalog/${val}`);
              setValue(val);
            }}
            data={CATALOG_SEGMENT_PRODUCTS()} // Data for the segmented control
          />
        </Flex>

        {/* Outlet for rendering nested routes */}
        <Outlet />
      </Container>
    </>
  );
};

export default Catalog;
