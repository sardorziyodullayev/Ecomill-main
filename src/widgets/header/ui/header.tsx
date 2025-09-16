import {
  AppShell,
  Box,
  Burger,
  Container,
  Flex,
  Group,
  Image,
  Select,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { ReactElement, useEffect, useState } from "react";

// import { useLocation } from "react-router-dom";
import LOGO from "@/shared/assets/image/logo.png";
import { BaseNavlink } from "@/shared/ui";
import { NAVLINKS } from "@/shared/constants";

import classes from "./header.module.pcss";

type EHeaderProps = {
  /** Indicates whether the burger menu is open */
  opened: boolean;
  /** Function to toggle the burger menu */
  toggle: () => void;
  pinned: boolean;
};

/**
 * Header Component
 *
 * This component renders the header of the application, including navigation links,
 * a language selector, and a hero section. It adapts based on the current route and
 * provides a responsive layout.
 *
 * @param {EHeaderProps} props - The props for the Header component.
 * @param {boolean} props.opened - Indicates whether the burger menu is open.
 * @param {() => void} props.toggle - Function to toggle the burger menu.
 *
 * @returns {JSX.Element} The rendered Header component.
 */
export const Header = ({
  opened,
  toggle,
  pinned,
}: EHeaderProps): ReactElement => {
  // Get the current route path
  // const { pathname } = useLocation();
  // Translation hook for internationalization
  const { t, i18n } = useTranslation();
  // State to manage the selected language
  const [value, setValue] = useState(
    localStorage.getItem("i18nextLng") || "en",
  );

  // Check if the current route is the home page
  // const isHome = pathname === "/";

  /**
   * Changes the application language.
   *
   * @param {string} lng - The language code to switch to.
   */
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  // Update the language whenever the selected value changes
  useEffect(() => {
    changeLanguage(value);
  }, [value]);

  return (
    <>
      {/* Header section */}
      <AppShell.Header>
        <Flex
          pos="absolute"
          justify="center"
          align="center"
          h="190%"
          w="100%"
          style={{
            transition: "opacity 0.3s",
            zIndex: 100,
            opacity: pinned ? 1 : 0,
          }}
          visibleFrom="lg">
          <Image src={LOGO} w="20%" />
        </Flex>
        <Container size="xl" className={classes.headerContainer}>
          <Flex className={classes.headerWrapper}>
            {/* Burger menu button */}
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              aria-label="Menu burger button"
            />
            {/* Navigation links for larger screens */}
            <Group className={classes.headerGroup} visibleFrom="sm">
              {NAVLINKS.map(({ label, to }) => (
                <BaseNavlink
                  key={label}
                  variant="header"
                  {...{
                    label: t(label),
                    to,
                    toggle,
                  }}
                />
              ))}
            </Group>
            {/* Language selector dropdown */}
            <Select
              aria-label="Site language"
              variant="unstyled"
              value={value}
              className={classes.headerSelect}
              onChange={(val: string | null): void => setValue(val as any)}
              defaultValue={localStorage.getItem("i18nextLng") || "en"}
              rightSection={<FontAwesomeIcon icon={faChevronDown} />}
              data={[
                { value: "uz", label: "UZBEK" },
                { value: "en", label: "ENGLISH" },
                { value: "ru", label: "RUSSIAN" },
              ]}
            />
          </Flex>
          {/* Divider below the header */}
          <Box className={classes.headerDivider} />
        </Container>
      </AppShell.Header>
    </>
  );
};
