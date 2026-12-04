import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "@src/App.tsx";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "mantine-react-table/styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
