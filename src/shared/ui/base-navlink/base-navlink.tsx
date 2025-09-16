import { NavLink } from "@mantine/core";
import { FC, ReactElement } from "react";
// eslint-disable-next-line import/order
import { NavLink as NavL } from "react-router-dom";

// @ts-ignore
import { useTranslation } from "react-i18next";

import classes from "./base-navlink.module.pcss";

type EBaseNavlinkProps = {
  /** Optional function to toggle a state, typically used for closing menus */
  toggle?: () => void;
  /** The label text for the navigation link */
  label: string;
  /** Optional href attribute for external links (not used in this component) */
  href?: string;
  /** The route path for the navigation link */
  to: string;
  /** The variant style of the navigation link, either "header" or "navbar" */
  variant?: "header" | "navbar";
};

/**
 * BaseNavlink Component
 *
 * A reusable navigation link component that integrates with React Router and Mantine's NavLink.
 * It supports different styles based on the `variant` prop and can trigger an optional toggle function.
 *
 * @param {EBaseNavlinkProps} props - The props for the BaseNavlink component.
 * @param {() => void} [props.toggle] - Optional function to toggle a state, typically used for closing menus.
 * @param {string} props.label - The label text for the navigation link.
 * @param {string} [props.href] - Optional href attribute for external links (not used in this component).
 * @param {string} props.to - The route path for the navigation link.
 * @param {"header" | "navbar"} [props.variant] - The variant style of the navigation link, either "header" or "navbar".
 *
 * @returns {ReactElement} The rendered BaseNavlink component.
 */
export const BaseNavlink: FC<EBaseNavlinkProps> = ({
  toggle,
  label,
  to,
  variant,
}: EBaseNavlinkProps): ReactElement => {
  const { t } = useTranslation();

  return (
    <>
      <NavLink
        component={NavL}
        to={to}
        onClick={toggle}
        label={t(label)}
        variant="subtle"
        className={
          variant === "header" ? classes.headerNavlink : classes.navlink
        }
        aria-label={label}
      />
    </>
  );
};
