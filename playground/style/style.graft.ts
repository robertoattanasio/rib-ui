import { useState } from "react";
import { createGraft } from "react-graft";

import { STYLE } from "./style.constant.js";

const useStyle = () => {
  const [name, setName] = useState("base");

  const toggle = (next: string) => {
    setName((current) => (current === next ? "base" : next));
  };

  return { name, classes: STYLE[name], toggle };
};

export const StyleGraft = createGraft({ name: "StyleGraft", graft: useStyle });
