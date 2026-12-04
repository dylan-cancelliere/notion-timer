import { ActionIcon, Card, Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconSettings } from "@tabler/icons-react";
import { useState } from "react";
import { ProjectsTable } from "@src/components/options/ProjectsTable/ProjectsTable";
import { useLoginContext } from "@src/context/context";
import { ShowUserId } from "./ShowUserId";
import { ThemePicker } from "./ThemePicker";

const OptionsList = () => {
  const options = [
    { key: "sessionDisplay", component: <ProjectsTable /> },
    { key: "themePicker", component: <ThemePicker /> },
    { key: "showId", component: <ShowUserId /> },
  ];
  return (
    <Stack>
      {options.map((it) => (
        <Card shadow="md" key={it.key}>
          {it.component}
        </Card>
      ))}
    </Stack>
  );
};

export const OptionsModal = () => {
  const { refetchUserContext } = useLoginContext();
  const [loading, setLoading] = useState(false);

  return (
    <ActionIcon
      variant="subtle"
      aria-label="Show options"
      disabled={loading}
      onClick={() => {
        setLoading(true);
        refetchUserContext()
          .then(() => setLoading(false))
          .then(() =>
            modals.open({
              title: (
                <Text fz="h2" fw="700">
                  Settings
                </Text>
              ),
              children: <OptionsList />,
              centered: true,
              size: "xl",
            }),
          );
      }}
    >
      <IconSettings />
    </ActionIcon>
  );
};
