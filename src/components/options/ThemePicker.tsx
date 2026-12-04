import {
  ColorInput,
  Group,
  mergeThemeOverrides,
  SegmentedControl,
  Stack,
  Title,
  useMantineColorScheme,
  type MantineColorScheme,
} from "@mantine/core";
import { ThemeContext } from "@src/context/context";
import { useContext } from "react";
import { generateColors } from "@mantine/colors-generator";

const swatches = [
  "#2e2e2e",
  "#868e96",
  "#fa5252",
  "#e64980",
  "#be4bdb",
  "#7950f2",
  "#4c6ef5",
  "#228be6",
  "#15aabf",
  "#12b886",
  "#40c057",
  "#82c91e",
  "#fab005",
  "#fd7e14",
];

export const ThemePicker = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const { setColorScheme, colorScheme } = useMantineColorScheme();

  return (
    <Stack>
      <Title order={3}>Theme Defaults</Title>
      <Group>
        <SegmentedControl
          data={[
            { label: "Light Mode", value: "light" },
            { label: "Dark Mode", value: "dark" },
            { label: "Auto", value: "auto" },
          ]}
          defaultValue={colorScheme}
          onChange={(mode) => setColorScheme(mode as MantineColorScheme)}
        />
      </Group>
      <ColorInput
        w="150"
        label="Accent Color"
        onChange={(color) =>
          setTheme(
            mergeThemeOverrides(theme, {
              primaryColor: "custom-color",
              colors: {
                "custom-color": generateColors(color),
              },
            }),
          )
        }
        swatches={swatches}
      />
      <ColorInput
        w="150"
        label="Background Color"
        onChange={(color) =>
          setTheme(
            mergeThemeOverrides(theme, {
              colors: {
                gray: generateColors(color),
              },
            }),
          )
        }
        swatches={swatches}
      />
    </Stack>
  );
};
