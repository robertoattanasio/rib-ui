import { Slider } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Column } from "./column.js";
import { Section } from "./section.js";

/* ───── SliderDemo ───── */

export const SliderDemo = () => {
  return (
    <Section
      title="Slider"
      description="A native range. The library writes --rib-slider-value and paints the fill with it."
    >
      <Unstyled />
      <UnstyledStates />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled"
      description="As rib-ui ships it: no class, no style, only its own CSS. Drag it: the fill follows, with no state in React."
    >
      <Column>
        <Slider className={classes.slider} defaultValue={40} aria-label="Volume" />
        <Slider className={classes.slider} min={0} max={10} step={1} defaultValue={7} aria-label="Steps" />
      </Column>
    </Case>
  );
};

/* ───── UnstyledStates ───── */

const UnstyledStates = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, disabled and not clickable"
      description="Disabled is native and dimmed by rib-ui. Not clickable looks the same."
    >
      <Column>
        <Slider className={classes.slider} defaultValue={60} aria-label="Disabled" disabled />
        <Slider className={classes.slider} defaultValue={20} aria-label="Not clickable" clickable={false} />
      </Column>
    </Case>
  );
};
