import { Button } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

/* ───── ButtonDemo ───── */

export const ButtonDemo = () => {
  return (
    <Section title="Button" description="A native button with parts for an icon and a label.">
      <Unstyled />
      <UnstyledUppercase />
      <UnstyledLongText />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled" description="As rib-ui ships it: no class, no style, only its own CSS.">
      <Button className={classes.button}>
        <Button.Icon>
          <Square />
        </Button.Icon>
        <Button.Label>button</Button.Label>
      </Button>
      <Button className={classes.button} render={<a href="#" />}>
        <Button.Label>link</Button.Label>
      </Button>
      <Button className={classes.button} disabled>
        <Button.Label>disabled</Button.Label>
      </Button>
    </Case>
  );
};

/* ───── UnstyledUppercase ───── */

const UnstyledUppercase = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, uppercase"
      description="The label is trimmed to its cap height: uppercase sits on the center, lowercase hangs its descenders below."
    >
      <Button className={classes.button}>
        <Button.Label>BUTTON</Button.Label>
      </Button>
      <Button className={classes.button}>
        <Button.Icon>
          <Square />
        </Button.Icon>
        <Button.Label>ICON FIRST</Button.Label>
      </Button>
      <Button className={classes.button} render={<a href="#" />}>
        <Button.Label>LINK</Button.Label>
      </Button>
      <Button className={classes.button}>
        <Button.Label>gyp jq</Button.Label>
      </Button>
      <Button className={classes.button}>
        <Button.Label>GYP JQ</Button.Label>
      </Button>
    </Case>
  );
};

/* ───── UnstyledLongText ───── */

const UnstyledLongText = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, long text"
      description="One line, an ellipsis when there is no room, the descenders never cut: for buttons and links."
    >
      <Narrow>
        <Button className={classes.button}>
          <Button.Label>a long text with descenders gyp jq</Button.Label>
        </Button>
      </Narrow>
      <Narrow>
        <Button className={classes.button} render={<a href="#" />}>
          <Button.Icon>
            <Square />
          </Button.Icon>
          <Button.Label>A LONG UPPERCASE LINK</Button.Label>
        </Button>
      </Narrow>
    </Case>
  );
};
