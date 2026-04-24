import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../paytm-common-storybook/src/commonStyles/sass-generated/variables.css";
import "../paytm-common-storybook/src/commonStyles/sass-generated/index.css";
import "../paytm-common-storybook/src/commonStyles/light-mode-only.css";
import "@paytm-h5-common/paytm_common_ui";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
