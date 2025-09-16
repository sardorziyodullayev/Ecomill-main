import {
  BackgroundImage,
  Box,
  Button,
  Container,
  Grid,
  Group,
  InputBase,
  Stack,
  Text,
  useMatches,
} from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { useForm } from "@mantine/form";
import { useRef } from "react";
import { IMaskInput } from "react-imask";

import { CONTACT_FIELDS } from "@/shared/constants";
import BG from "@/shared/assets/image/catalog.png";

import classes from "./contact.module.pcss";

const Contact = () => {
  const phoneInputRef = useRef(null);
  const { t } = useTranslation();
  const isMd = useMatches({
    base: 300,
    md: 800,
  });

  const PhoneNumberRegex = /^\+998\d{9}$/;

  const form = useForm({
    initialValues: {
      name: "",
      phone: "",
      mail: "",
      comment: "",
    },

    validate: {
      name: (value: any) => (value.trim().length > 0 ? null : t("name-error")),
      phone: (value: any) =>
        PhoneNumberRegex.test(value) ? null : t("phone-error"),
      mail: (value: any) =>
        /^\S+@\S+\.\S+$/.test(value) ? null : t("mail-error"),
      comment: (value: any) =>
        value.trim().length >= 10 ? null : t("comment-error"),
    },
  });

  return (
    <>
      <Stack gap={0} align="center" justify="center" pos="relative">
        <BackgroundImage src={BG} h={isMd}>
          <Box className={classes.headerHero} />
        </BackgroundImage>
      </Stack>
      <Container size="xl" className={classes.reviewsWrapper} my={100}>
        <Grid mt={32}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack className={classes.footerGridGroupC} gap={32}>
              <Text
                c="#165601"
                fw={400}
                fz={20}
                lh={1.3}
                ta={"start"}
                tt="uppercase">
                {t("contact")}
              </Text>
              <Text c="#165601" fw={700} fz={40} lh={1.3} ta={"start"}>
                {t("questions")}
              </Text>
              <Text
                variant="custom"
                className={classes.footerGridGroupCGStackT3}
                ta={"start"}
                c="#165601"
                fs="18px">
                {t("contact-text")}
              </Text>
              <Group className={classes.footerGridGroupCG}>
                <Stack className={classes.footerGridGroupCGStack}>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT1}>
                    {t("phone")}
                  </Text>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT2}>
                    +880 123 456 789
                  </Text>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT2}>
                    +880 987 654 321
                  </Text>
                </Stack>
              </Group>
              <Group className={classes.footerGridGroupCG}>
                <Stack className={classes.footerGridGroupCGStack}>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT1}>
                    {t("mail")}
                  </Text>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT3}>
                    {t("connect-with-us")}: info@ecomill.com
                  </Text>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT3}>
                    {t("connect-zone")}: export@ecomill.com
                  </Text>
                </Stack>
              </Group>
              <Group className={classes.footerGridGroupCG}>
                <Stack className={classes.footerGridGroupCGStack}>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT1}>
                    {t("address")}
                  </Text>
                  <Text
                    variant="custom"
                    className={classes.footerGridGroupCGStackT3}>
                    {t("adress-with-us")}
                  </Text>
                </Stack>
              </Group>
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box
              component="form"
              className={classes.form}
              onSubmit={form.onSubmit(values => console.log(values))}>
              <InputBase
                component={IMaskInput}
                mask="{+998} 00 000 00 00"
                variant="filled"
                className={classes.contactInput}
                radius="md"
                size="md"
                unmask
                ref={phoneInputRef}
                {...form.getInputProps("phone")}
                {...{ lazy: false, placeholderChar: " " }}
                onAccept={(value: any) => {
                  if (typeof value === "string")
                    form
                      .getInputProps("phone")
                      .onChange(value, value.length === 13);
                }}
              />
              {CONTACT_FIELDS.map(item => (
                <item.element
                  key={form.key(item.placeholder)}
                  className={classes.contactInput}
                  {...form.getInputProps(item.placeholder)}
                  radius="md"
                  variant="filled"
                  placeholder={t(item.placeholder)}
                  {...item.props}
                />
              ))}
              <Button
                type="submit"
                radius="md"
                color="#F7C35F"
                size="lg"
                w="max-content">
                {t("submit")}
              </Button>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </>
  );
};

export default Contact;
