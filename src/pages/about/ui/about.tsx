import { Container } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import ONE from "@/shared/assets/image/1.png";
import TWO from "@/shared/assets/image/2.png";
import THREE from "@/shared/assets/image/3.png";
import { SectionCard } from "@/featured/about-card";
import { PageTitle } from "@/shared/ui";

const Catalog = () => {
  const { t } = useTranslation();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        const topPosition =
          element.getBoundingClientRect().top + window.scrollY - 100;

        window.scrollTo({ top: topPosition, behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <Container size="xl">
      <PageTitle title={t("about")} />
      <SectionCard
        id="about-us"
        title={t("about-us")}
        text={t("about-us-description")}
        imageSrc={ONE}
        imageAlt={t("about-us")}
        reverse={false}
      />

      <SectionCard
        id="our-pasta"
        title={t("our-pasta")}
        text={t("our-pasta-description")}
        imageSrc={TWO}
        imageAlt={t("our-pasta")}
        reverse={true}
      />

      <SectionCard
        id="how-we-work"
        title={t("how-we-work")}
        text={t("how-we-work-description")}
        imageSrc={THREE}
        imageAlt={t("how-we-work")}
        reverse={false}
      />
    </Container>
  );
};

export default Catalog;
