import { createContext, useContext } from "react";
import type { Session, User, UserProject } from "@server/src/models";
import { type MantineThemeOverride } from "@mantine/core";

export type UserContextType = {
  user: User;
  projects: UserProject[];
  currentSession: Session;
  changeCurrentSession: (s: Session) => void;
  refetchUserContext: () => Promise<string | void>;
  timerIsRunning: boolean;
  setTimerIsRunning: (isRunning: boolean) => void;
};

export const UserContext = createContext<UserContextType | null>(null);

// Asserts user is logged in
export const useLoginContext = () => {
  const data = useContext(UserContext);
  if (!data) throw new Error("Login context not found");
  return { ...data };
};

export const ThemeContext = createContext<{
  theme: MantineThemeOverride;
  setTheme: (theme: MantineThemeOverride) => void;
}>({ theme: {}, setTheme: () => {} });
