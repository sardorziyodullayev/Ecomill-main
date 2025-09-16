import { Box, Image, Title } from "@mantine/core";
import { NavigateFunction, useLocation, useNavigate } from "react-router-dom";

import { END_PATHS } from "@/shared/lib/types";

import classes from "./product-card.module.pcss";

export const ProductCard = ({ image, title, id, weight }: any) => {
  const navigate: NavigateFunction = useNavigate();

  const { pathname } = useLocation();

  const endPath: any = pathname
    .split("/")
    [pathname.split("/").length - 1].toUpperCase();

  const isPasta = END_PATHS[endPath];

  return (
    <Box
      className={classes.catalogCard}
      onClick={() => {
        navigate(`/catalog/product-detail/${isPasta}/${id}`);
      }}>
      <Image src={image} alt={title} className={classes.catalogCardImage} />
      <Box className={classes.catalogCardImageBox}>
        <Title className={classes.catalogCardTitle}>{title}</Title>
        <Title className={classes.catalogCardTitle}>{weight ?? ""}</Title>
      </Box>
      {/*<Text className={classes.catalogCardTitle}>{title}</Text>*/}
    </Box>
  );
};
