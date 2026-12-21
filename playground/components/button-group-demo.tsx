import { Button, ButtonGroup } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Circle } from "./circle.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";
import { Triangle } from "./triangle.js";

/* ───── ButtonGroupDemo ───── */

export const ButtonGroupDemo = () => {
  return (
    <Section
      title="ButtonGroup"
      description="A row of buttons in a group. Pressed is aria-pressed, held by the consumer."
    >
      <Unstyled />
      <UnstyledItems />
      <UnstyledIcons />
      <UnstyledNarrow />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled" description="As rib-ui ships it: no class, no style, only its own CSS.">
      <ButtonGroup className={classes.buttonGroup} aria-label="Unstyled">
        <ButtonGroup.Item className={classes.button} pressed>
          <Button.Label>one</Button.Label>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button}>
          <Button.Label>two</Button.Label>
        </ButtonGroup.Item>
      </ButtonGroup>
    </Case>
  );
};

/* ───── UnstyledItems ───── */

const UnstyledItems = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, more items" description="Five items, the third disabled.">
      <ButtonGroup className={classes.buttonGroup} aria-label="Items">
        <ButtonGroup.Item className={classes.button} pressed>
          <Button.Label>one</Button.Label>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button}>
          <Button.Label>two</Button.Label>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button} disabled>
          <Button.Label>three</Button.Label>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button}>
          <Button.Label>four</Button.Label>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button}>
          <Button.Label>five</Button.Label>
        </ButtonGroup.Item>
      </ButtonGroup>
    </Case>
  );
};

/* ───── UnstyledIcons ───── */

const UnstyledIcons = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, icons only" description="Every item holds an icon and no label, so each carries aria-label.">
      <ButtonGroup className={classes.buttonGroup} aria-label="Icons">
        <ButtonGroup.Item className={classes.button} aria-label="First" pressed>
          <Button.Icon>
            <Square />
          </Button.Icon>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button} aria-label="Second">
          <Button.Icon>
            <Circle />
          </Button.Icon>
        </ButtonGroup.Item>
        <ButtonGroup.Item className={classes.button} aria-label="Third">
          <Button.Icon>
            <Triangle />
          </Button.Icon>
        </ButtonGroup.Item>
      </ButtonGroup>
    </Case>
  );
};

/* ───── UnstyledNarrow ───── */

const UnstyledNarrow = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, narrow"
      description="The items shrink inside a container smaller than the group, each label ending with an ellipsis."
    >
      <Narrow>
        <ButtonGroup className={classes.buttonGroup} aria-label="Narrow">
          <ButtonGroup.Item className={classes.button}>
            <Button.Label>first option</Button.Label>
          </ButtonGroup.Item>
          <ButtonGroup.Item className={classes.button}>
            <Button.Label>second option</Button.Label>
          </ButtonGroup.Item>
          <ButtonGroup.Item className={classes.button}>
            <Button.Label>third option</Button.Label>
          </ButtonGroup.Item>
        </ButtonGroup>
      </Narrow>
    </Case>
  );
};
