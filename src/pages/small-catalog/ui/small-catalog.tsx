import { Center, Title } from "@mantine/core";
import { ReactElement } from "react";
// @ts-ignore
import { useTranslation } from "react-i18next";

/**
 * SmallCatalog Component
 *
 * This component renders a small catalog of products in a responsive grid layout.
 * Each product is displayed using the ProductCard component.
 *
 * @returns {JSX.Element} The rendered SmallCatalog component.
 */
const SmallCatalog = (): ReactElement => {
  const { t } = useTranslation();

  return (
    <>
      <Center h="30vh">
        <Title>{t("empty")}</Title>
      </Center>
    </>
  );
};

export default SmallCatalog;
