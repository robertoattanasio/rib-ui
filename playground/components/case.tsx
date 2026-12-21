import { css } from "@linaria/core";
import type { ReactNode } from "react";

import { TOKEN } from "../config/token.config.js";

/* ───── Case ───── */

export const Case = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => {
  return (
    <div className={CSS_CASE}>
      <div className={CSS_HEAD}>
        <p className={CSS_TITLE}>{title}</p>
        <p className={CSS_DESCRIPTION}>{description}</p>
      </div>
      <div className={CSS_BODY}>{children}</div>
    </div>
  );
};

const CSS_CASE = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CSS_HEAD = css`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const CSS_TITLE = css`
  font-size: ${TOKEN.text.md};
  font-weight: 600;
`;

const CSS_DESCRIPTION = css`
  color: ${TOKEN.color.muted};
  font-size: ${TOKEN.text.sm};
`;

const CSS_BODY = css`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1rem 0.5rem;
`;
