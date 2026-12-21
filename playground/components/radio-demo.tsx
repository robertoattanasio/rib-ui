import { Radio } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Circle } from "./circle.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

/* ───── RadioDemo ───── */

export const RadioDemo = () => {
  return (
    <Section
      title="Radio"
      description="A label around a hidden native radio. The group is the browser's: same name, arrow keys between them."
    >
      <Unstyled />
      <UnstyledStates />
      <UnstyledAlone />
      <UnstyledLongText />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled"
      description="As rib-ui ships it: no class, no style, only its own CSS. Three radios sharing a name."
    >
      <Radio className={classes.radio}>
        <Radio.Control name="size" value="small" defaultChecked />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
        small
      </Radio>
      <Radio className={classes.radio}>
        <Radio.Control name="size" value="medium" />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
        medium
      </Radio>
      <Radio className={classes.radio}>
        <Radio.Control name="size" value="large" />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
        large
      </Radio>
    </Case>
  );
};

/* ───── UnstyledStates ───── */

const UnstyledStates = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, disabled and not clickable"
      description="Disabled is native and dimmed by rib-ui. Not clickable goes on the control: it looks the same and ignores everything."
    >
      <Radio className={classes.radio}>
        <Radio.Control name="locked" value="disabled" disabled />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
        disabled
      </Radio>
      <Radio className={classes.radio}>
        <Radio.Control name="locked-checked" value="disabled" disabled defaultChecked />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
        disabled checked
      </Radio>
      <Radio className={classes.radio}>
        <Radio.Control name="locked" value="frozen" clickable={false} />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
        not clickable
      </Radio>
    </Case>
  );
};

/* ───── UnstyledAlone ───── */

const UnstyledAlone = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, indicator only" description="No text: the control carries aria-label.">
      <Radio className={classes.radio}>
        <Radio.Control name="alone" value="first" aria-label="First" defaultChecked />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
      </Radio>
      <Radio className={classes.radio}>
        <Radio.Control name="alone" value="second" aria-label="Second" />
        <Radio.Indicator className={classes.radioIndicator}>
          <Circle />
        </Radio.Indicator>
      </Radio>
    </Case>
  );
};

/* ───── UnstyledLongText ───── */

const UnstyledLongText = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, long text" description="A text longer than its container, next to the indicator.">
      <Narrow>
        <Radio className={classes.radio}>
          <Radio.Control name="long" value="long" />
          <Radio.Indicator className={classes.radioIndicator}>
            <Circle />
          </Radio.Indicator>
          a long text that does not fit in the box that holds it
        </Radio>
      </Narrow>
    </Case>
  );
};
