import { Checkbox } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Check } from "./check.js";
import { Dash } from "./dash.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

/* ───── CheckboxDemo ───── */

export const CheckboxDemo = () => {
  return (
    <Section
      title="Checkbox"
      description="A label around a hidden native checkbox, with an indicator whose children show only when checked."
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
    <Case title="Unstyled" description="As rib-ui ships it: no class, no style, only its own CSS.">
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
        unchecked
      </Checkbox>
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control defaultChecked />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
        checked
      </Checkbox>
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control indeterminate />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Dash />
        </Checkbox.Indicator>
        indeterminate
      </Checkbox>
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
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control disabled />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
        disabled
      </Checkbox>
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control disabled defaultChecked />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
        disabled checked
      </Checkbox>
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control clickable={false} />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
        not clickable
      </Checkbox>
    </Case>
  );
};

/* ───── UnstyledAlone ───── */

const UnstyledAlone = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, indicator only" description="No text: the control carries aria-label.">
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control aria-label="First" />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
      </Checkbox>
      <Checkbox className={classes.checkbox}>
        <Checkbox.Control aria-label="Second" defaultChecked />
        <Checkbox.Indicator className={classes.checkboxIndicator}>
          <Check />
        </Checkbox.Indicator>
      </Checkbox>
    </Case>
  );
};

/* ───── UnstyledLongText ───── */

const UnstyledLongText = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, long text" description="A text longer than its container, next to the indicator.">
      <Narrow>
        <Checkbox className={classes.checkbox}>
          <Checkbox.Control />
          <Checkbox.Indicator className={classes.checkboxIndicator}>
            <Check />
          </Checkbox.Indicator>
          a long text that does not fit in the box that holds it
        </Checkbox>
      </Narrow>
    </Case>
  );
};
