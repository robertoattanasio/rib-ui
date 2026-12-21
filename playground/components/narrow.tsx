import { css } from "@linaria/core";
import type { ReactNode } from "react";

import { TOKEN } from "../config/token.config.js";

/* ───── Narrow ───── */

export const Narrow = ({ children }: { children: ReactNode }) => {
  return <div className={CSS_NARROW}>{children}</div>;
};

const CSS_NARROW = css`
  width: 12rem;
  outline: 1px dashed ${TOKEN.color.muted};
  outline-offset: 0.25rem;
`;
