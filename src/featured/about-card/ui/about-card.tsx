import { Box, Card, Group, Image, Text, useMatches } from "@mantine/core";

interface SectionCardProps {
  title: string;
  text: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
  id: string;
}

export const SectionCard = ({
  title,
  text,
  imageSrc,
  imageAlt,
  reverse,
  id,
}: SectionCardProps) => {
  const direction: any = useMatches({
    base: "column",
    md: reverse ? "row-reverse" : "row",
  });

  const imageWidth = useMatches({
    base: "100%",
    md: 540,
  });

  const imageHeight = useMatches({
    base: 300,
    md: "auto",
  });

  const textWidth = useMatches({
    base: "100%",
    md: 320,
  });

  return (
    <Card px={0} mb="xl" id={id} bg="transparent">
      <Group
        align="flex-start"
        style={{ flexDirection: direction }}
        justify="flex-end">
        <Box>
          <Text variant="custom" mb="sm" fw={700} fz={36} c="#38120C" lh={1}>
            {title}
          </Text>
          <Text
            variant="custom"
            fz={14}
            fw={600}
            c="#38120CB2"
            maw={textWidth}
            tt="uppercase">
            {text}
          </Text>
        </Box>
        <Box w={imageWidth}>
          <Image src={imageSrc} alt={imageAlt} h={imageHeight} fit="cover" />
        </Box>
      </Group>
    </Card>
  );
};
