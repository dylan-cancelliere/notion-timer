import { useContext, useEffect, useState } from "react";
import {
  TextInput,
  Modal,
  Stack,
  Text,
  Button,
  type MantineThemeOverride,
  MantineProvider,
} from "@mantine/core";
import { IconLogin } from "@tabler/icons-react";
import { UserContextProvider } from "@src/context/UserContextProvider";

import { notify } from "@src/utils";
import { ThemeContext, UserContext } from "@src/context/context";
import { Timer } from "@src/components/timer/Timer";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";

const LOCAL_STORAGE_KEY = "notion-timer-user-id";

const AuthWrapper = () => {
  const searchParams = new URLSearchParams(location.search);
  const [userId, setUserId] = useState(searchParams.get("userId"));
  const [theme, setTheme] = useState<MantineThemeOverride>({});

  useEffect(() => {
    if (!userId) {
      // check local storage
      const maybeId = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (maybeId) setUserId(maybeId.replace(/['"]+/g, ""));
    }
  }, []);

  useEffect(() => {
    if (userId) localStorage.setItem(LOCAL_STORAGE_KEY, userId);
  }, [userId]);

  return (
    <MantineProvider
      theme={{ autoContrast: false, ...theme }}
      defaultColorScheme="auto"
    >
      <UserContextProvider
        userId={userId}
        sessionSearchParam={searchParams.get("sessionId")}
      >
        <ThemeContext value={{ theme, setTheme }}>
          <Notifications position="top-right" />
          <ModalsProvider modalProps={{ centered: true, xOffset: 0 }}>
            <App setUserId={setUserId} />
          </ModalsProvider>
        </ThemeContext>
      </UserContextProvider>
    </MantineProvider>
  );
};

const App = ({ setUserId }: { setUserId: (id: string) => void }) => {
  const [userInput, setUserInput] = useState<string>();
  const auth = useContext(UserContext);

  return (
    <Stack h="100%" w="100%" align="center">
      <Stack h="100%" justify="center">
        {auth?.currentSession ? (
          <Timer />
        ) : (
          <Modal
            centered
            opened
            withCloseButton={false}
            onClose={() => {}}
            title={<Text size="xl">Login</Text>}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!userInput) {
                  notify.error("Invalid user ID");
                  return;
                }
                setUserId(userInput);
              }}
            >
              <Stack>
                <TextInput
                  label="Enter user ID"
                  placeholder="Enter ID..."
                  onChange={(e) => setUserInput(e.currentTarget.value)}
                />
                <Button rightSection={<IconLogin />} type="submit">
                  Login
                </Button>
              </Stack>
            </form>
          </Modal>
        )}
      </Stack>
    </Stack>
  );
};

export default AuthWrapper;
