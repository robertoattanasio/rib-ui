import { css } from "@linaria/core";
import type { ReactNode } from "react";

import { TOKEN } from "../config/token.config.js";

/* ───── Section ───── */

export const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) => {
  return (
    <section className={CSS_SECTION}>
      <div className={CSS_HEAD}>
        <p className={CSS_TITLE}>{title}</p>
        <p className={CSS_DESCRIPTION}>{description}</p>
      </div>
      {children}
    </section>
  );
};

const CSS_SECTION = css`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-block: 2.5rem;
  border-top: 1px solid ${TOKEN.color.border};
`;

const CSS_HEAD = css`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

const CSS_TITLE = css`
  font-size: ${TOKEN.text.lg};
  font-weight: 700;
`;

const CSS_DESCRIPTION = css`
  color: ${TOKEN.color.muted};
  font-size: ${TOKEN.text.md};
`;
