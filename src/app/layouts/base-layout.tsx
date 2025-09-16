import { AppShell } from "@mantine/core";
import { useDisclosure, useHeadroom } from "@mantine/hooks";
import { Outlet } from "react-router-dom";

import { Header } from "@/widgets/header";
import { Navbar } from "@/widgets/navbar";
import { Footer } from "@/widgets/footer";
import { ScrollToTop } from "@/shared/ui";

import classes from "./base-layout.module.pcss";

const BaseLayout = () => {
  const [opened, { toggle }] = useDisclosure();
  const pinned = useHeadroom({ fixedAt: 120 });

  return (
    <AppShell
      header={{ height: 115, collapsed: !pinned }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { mobile: !opened, desktop: true },
      }}
      className={classes.baseLayout}>
      <Header {...{ opened, toggle, pinned }} />
      <Navbar {...{ toggle }} />
      <AppShell.Main className={classes.baseLayoutMain}>
        <ScrollToTop />
        <Outlet />
        <Footer />
      </AppShell.Main>
    </AppShell>
  );
};

export default BaseLayout;
