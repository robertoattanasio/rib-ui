import { useState } from "react";

import { Progress, Slider } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Column } from "./column.js";
import { Section } from "./section.js";

/* ───── ProgressDemo ───── */

export const ProgressDemo = () => {
  return (
    <Section
      title="Progress"
      description="A progressbar. The library writes --rib-progress-value as the width of the indicator."
    >
      <Unstyled />
      <UnstyledLive />
      <UnstyledIndeterminate />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled"
      description="As rib-ui ships it: no class, no style, only its own CSS. Zero, a part and full."
    >
      <Column>
        <Progress className={classes.progress} value={0} aria-label="Empty">
          <Progress.Indicator className={classes.progressIndicator} />
        </Progress>
        <Progress className={classes.progress} value={40} aria-label="Part">
          <Progress.Indicator className={classes.progressIndicator} />
        </Progress>
        <Progress className={classes.progress} value={100} aria-label="Full">
          <Progress.Indicator className={classes.progressIndicator} />
        </Progress>
      </Column>
    </Case>
  );
};

/* ───── UnstyledLive ───── */

const UnstyledLive = () => {
  const [value, setValue] = useState(30);

  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, live" description="The value from a slider: the indicator follows it.">
      <Column>
        <Progress className={classes.progress} value={value} aria-label="Live">
          <Progress.Indicator className={classes.progressIndicator} />
        </Progress>
        <Slider
          className={classes.slider}
          value={value}
          onChange={(event) => setValue(event.target.valueAsNumber)}
          aria-label="Value"
        />
      </Column>
    </Case>
  );
};

/* ───── UnstyledIndeterminate ───── */

const UnstyledIndeterminate = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, indeterminate"
      description="With no value it carries data-progress-indeterminate and the indicator is empty: the animation is the design system's."
    >
      <Column>
        <Progress className={classes.progress} aria-label="Loading">
          <Progress.Indicator className={classes.progressIndicator} />
        </Progress>
      </Column>
    </Case>
  );
};
