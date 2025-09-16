import {
  Box,
  Container,
  Group,
  List,
  SimpleGrid,
  Text,
  Image,
  Stack,
  ActionIcon,
  TextInput,
  Title,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTelegram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faPaperPlane } from "@fortawesome/free-regular-svg-icons";

import LOGO from "@/shared/assets/image/logo.png";

import classes from "./footer.module.pcss";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <Box className={classes.footerWrapper} id="footer">
      <Container className={classes.footerContainer} size="xl">
        <SimpleGrid
          className={classes.footerGrid}
          cols={{ base: 1, md: 3 }}
          spacing={150}>
          <Group className={classes.footerGridLogo} grow>
            <Stack gap={10} align="flex-start">
              <Image
                src={LOGO}
                className={classes.footerLogoImage}
                alt="Company logo"
              />
              <Text className={classes.footerLogoText}>
                Copyright © 2025 Eco Mill Company.
              </Text>
              <Text className={classes.footerLogoText}>{t("all-right")}</Text>
              <Group mt={30}>
                {ICONS.map((icon, index) => (
                  <ActionIcon
                    size="lg"
                    key={index}
                    variant="default"
                    className={classes.footerSocialIcons}>
                    <FontAwesomeIcon icon={icon} color="#fff" />
                  </ActionIcon>
                ))}
              </Group>
            </Stack>
          </Group>
          <Group className={classes.footerGridGroup} grow visibleFrom="md">
            <List className={classes.footerGridGroupList}>
              <List.Item mb="lg">
                <Title className={classes.footerListTitle} fw={600}>
                  {t("company")}
                </Title>
              </List.Item>
              <List.Item>
                <Link
                  to="/catalog"
                  className={classes.footerGridGroupListLink}
                  aria-label={t("catalog")}>
                  {t("catalog")}
                </Link>
              </List.Item>
              <List.Item>
                <Link
                  to="/recipe"
                  className={classes.footerGridGroupListLink}
                  aria-label={t("recipe")}>
                  {t("recipe")}
                </Link>
              </List.Item>
            </List>
            <List className={classes.footerGridGroupList}>
              <List.Item mb="lg">
                <Title className={classes.footerListTitle} fw={600}>
                  {t("about-company")}
                </Title>
              </List.Item>
              <List.Item>
                <Link
                  to="about#about-us"
                  className={classes.footerGridGroupListLink}
                  aria-label={t("about-company")}>
                  {t("about-company")} ”ecomill”
                </Link>
              </List.Item>
              <List.Item>
                <Link
                  to="about#our-pasta"
                  className={classes.footerGridGroupListLink}
                  aria-label={t("our-pasta")}>
                  {t("our-pasta")}
                </Link>
              </List.Item>
              <List.Item>
                <Link
                  to="about#how-we-work"
                  className={classes.footerGridGroupListLink}
                  aria-label={t("how-make")}>
                  {t("how-make")}
                </Link>
              </List.Item>
            </List>
          </Group>
          <Stack gap={8} visibleFrom="md">
            <Text mb="lg" className={classes.footerListTitle} fw={600}>
              {t("stay")}
            </Text>
            <TextInput
              rightSection={<FontAwesomeIcon icon={faPaperPlane} />}
              placeholder={t("email")}
            />
          </Stack>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

const ICONS = [faInstagram, faTelegram, faFacebookF, faYoutube];
