import { css } from "@linaria/core";

import { Checkbox, Toggle } from "../../index.js";
import { TOKEN } from "../config/token.config.js";
import { StyleGraft } from "../style/style.graft.js";
import { Check } from "./check.js";

/* ───── Top ───── */

export const Top = () => {
  return (
    <div className={CSS_TOP}>
      <p className={CSS_TITLE}>rib-ui playground</p>
      <p className={CSS_DESCRIPTION}>
        With no style checked, every component is rib-ui as it ships. Each style is a map of Linaria classes the
        playground passes to the same components.
      </p>
      <div className={CSS_PANEL}>
        <Style />
        <Theme />
        <Animated />
      </div>
    </div>
  );
};

const CSS_TOP = css`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-block: 2rem;
`;

const CSS_TITLE = css`
  font-size: ${TOKEN.text.xl};
  font-weight: 700;
`;

const CSS_DESCRIPTION = css`
  max-width: 40rem;
  color: ${TOKEN.color.muted};
  font-size: ${TOKEN.text.md};
`;

const CSS_PANEL = css`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: ${TOKEN.z.top};
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid ${TOKEN.color.border};
  border-radius: ${TOKEN.radius.md};
  background-color: ${TOKEN.color.surface};
  font-family: system-ui, sans-serif;
`;

/* ───── Style ───── */

const Style = () => {
  return (
    <div role="group" aria-label="Style" className={CSS_STYLE}>
      <StyleOption name="soft" />
      <StyleOption name="sharp" />
      <StyleOption name="line" />
    </div>
  );
};

const CSS_STYLE = css`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

/* ───── StyleOption ───── */

const StyleOption = ({ name }: { name: string }) => {
  const { name: current, toggle } = StyleGraft.use();

  return (
    <Checkbox>
      <Checkbox.Control checked={current === name} onChange={() => toggle(name)} />
      <Checkbox.Indicator>
        <Check />
      </Checkbox.Indicator>
      {name}
    </Checkbox>
  );
};

/* ───── Theme ───── */

const Theme = () => {
  return (
    <Toggle>
      <Toggle.Control
        defaultChecked
        onChange={(event) => document.documentElement.classList.toggle("dark", event.target.checked)}
      />
      <Toggle.Track>
        <Toggle.Thumb />
      </Toggle.Track>
      dark
    </Toggle>
  );
};

/* ───── Animated ───── */

const Animated = () => {
  return (
    <Toggle>
      <Toggle.Control
        onChange={(event) => document.documentElement.classList.toggle("animated", event.target.checked)}
      />
      <Toggle.Track>
        <Toggle.Thumb />
      </Toggle.Track>
      animated
    </Toggle>
  );
};
