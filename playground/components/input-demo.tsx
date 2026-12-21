import { Input } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Column } from "./column.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

/* ───── InputDemo ───── */

export const InputDemo = () => {
  return (
    <Section title="Input" description="A box around a native input. A click anywhere in the box focuses the control.">
      <Unstyled />
      <UnstyledStates />
      <UnstyledTypes />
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
      description="As rib-ui ships it: no class, no style, only its own CSS. It takes the width of its container."
    >
      <Column>
        <Input className={classes.input}>
          <Input.Control placeholder="plain" aria-label="Plain" />
        </Input>
        <Input className={classes.input}>
          <Input.Icon>
            <Square />
          </Input.Icon>
          <Input.Control placeholder="icon first" aria-label="Icon first" />
        </Input>
        <Input className={classes.input}>
          <Input.Control placeholder="icon last" aria-label="Icon last" />
          <Input.Icon>
            <Square />
          </Input.Icon>
        </Input>
        <Input className={classes.input}>
          <Input.Control defaultValue="a value" aria-label="Value" />
        </Input>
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
      description="Disabled is native and dimmed by rib-ui. Not clickable goes on the control: it looks the same and takes no focus."
    >
      <Column>
        <Input className={classes.input}>
          <Input.Control placeholder="disabled" aria-label="Disabled" disabled />
        </Input>
        <Input className={classes.input}>
          <Input.Control defaultValue="disabled with a value" aria-label="Disabled with a value" disabled />
        </Input>
        <Input className={classes.input}>
          <Input.Control placeholder="not clickable" aria-label="Not clickable" clickable={false} />
        </Input>
      </Column>
    </Case>
  );
};

/* ───── UnstyledTypes ───── */

const UnstyledTypes = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, types" description="The native types: search, password, number, email.">
      <Column>
        <Input className={classes.input}>
          <Input.Control type="search" placeholder="search" aria-label="Search" />
        </Input>
        <Input className={classes.input}>
          <Input.Control type="password" defaultValue="password" aria-label="Password" />
        </Input>
        <Input className={classes.input}>
          <Input.Control type="number" defaultValue={42} aria-label="Number" />
        </Input>
        <Input className={classes.input}>
          <Input.Control type="email" placeholder="name@example.com" aria-label="Email" />
        </Input>
      </Column>
    </Case>
  );
};

/* ───── UnstyledLongText ───── */

const UnstyledLongText = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, long text"
      description="A value longer than the box ends with an ellipsis until the control takes the focus."
    >
      <Narrow>
        <Input className={classes.input}>
          <Input.Icon>
            <Square />
          </Input.Icon>
          <Input.Control defaultValue="a value much longer than the box gyp jq" aria-label="Long" />
        </Input>
      </Narrow>
    </Case>
  );
};
