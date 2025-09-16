import { AppShell, Group } from "@mantine/core";

import { NAVLINKS } from "@/shared/constants";
import { BaseNavlink } from "@/shared/ui";

import classes from "./navbar.module.pcss";

type EHeaderProps = {
  /** Function to toggle the state, typically used for opening or closing menus */
  toggle: () => void;
};

/**
 * Navbar Component
 *
 * This component renders the navigation bar of the application. It displays a list of navigation links
 * and supports a toggle function for managing state (e.g., opening or closing menus).
 *
 * @param {EHeaderProps} props - The props for the Navbar component.
 * @param {() => void} props.toggle - Function to toggle the state, typically used for opening or closing menus.
 *
 * @returns {JSX.Element} The rendered Navbar component.
 */
export const Navbar = ({ toggle }: EHeaderProps): JSX.Element => {
  return (
    <AppShell.Navbar className={classes.navbarWrapper}>
      <Group className={classes.navbarWrapperGroup}>
        {NAVLINKS.map(({ label, to }) => (
          <BaseNavlink
            key={label}
            variant="navbar"
            {...{ label, to, href: "#footer", toggle }}
          />
        ))}
      </Group>
    </AppShell.Navbar>
  );
};
