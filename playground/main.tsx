import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./config/token.config.js";
import { Playground } from "./screens/playground.js";
import "./style/style.motion.js";

import.meta.glob("../src/*.css", { eager: true });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
