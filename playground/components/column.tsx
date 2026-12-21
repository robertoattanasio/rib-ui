import { css } from "@linaria/core";
import type { ReactNode } from "react";

/* ───── Column ───── */

export const Column = ({ children }: { children: ReactNode }) => {
  return <div className={CSS_COLUMN}>{children}</div>;
};

const CSS_COLUMN = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(100%, 24rem);
`;
