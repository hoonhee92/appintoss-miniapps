import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GlobalConfigProvider } from "@toss/tds-mobile";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalConfigProvider config={{}}>
      <App />
    </GlobalConfigProvider>
  </StrictMode>
);
