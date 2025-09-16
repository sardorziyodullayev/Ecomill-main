import {
  createTheme,
  List,
  MantineProvider,
  MantineTheme,
  Text,
  TextProps,
  Title,
} from "@mantine/core";
import "@mantine/notifications/styles.css";
import "@mantine/carousel/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import { emotionTransform, MantineEmotionProvider } from "@mantine/emotion";
import { Notifications } from "@mantine/notifications";
import { ComponentType, createElement } from "react";

export const withMantine = (component: ComponentType) => () => {
  const theme = createTheme({
    fontFamily: "'Times New Roman', 'Be Vietnam Pro', 'Roboto', serif",
    components: {
      Title: Title.extend({
        defaultProps: {
          // tt: "uppercase",
        },
      }),
      Text: Text.extend({
        styles: (theme: MantineTheme, props: TextProps) => ({
          root: {
            textAlign: "center",
            fontFamily:
              props.variant === "custom"
                ? "'Sofia Sans Condensed', serif"
                : theme.fontFamily,
          },
        }),
      }),
      List: List.extend({
        styles: () => ({
          root: {
            // listStyle: "none",
          },
        }),
      }),
      ListItem: List.Item.extend({
        defaultProps: {
          ff: "'Sofia Sans Condensed', serif",
          // w: "max-content",
        },
      }),
    },
  });

  return (
    <MantineProvider
      theme={theme}
      withCssVariables
      defaultColorScheme="light"
      stylesTransform={emotionTransform}>
      <MantineEmotionProvider>
        <Notifications limit={3} position="bottom-center" zIndex={100000} />
        {createElement(component)}
      </MantineEmotionProvider>
    </MantineProvider>
  );
};
