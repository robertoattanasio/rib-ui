import { Select } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Column } from "./column.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

/* ───── SelectDemo ───── */

export const SelectDemo = () => {
  return (
    <Section
      title="Select"
      description="A native select in a box, with an icon on top of the control in place of the native arrow."
    >
      <Unstyled />
      <UnstyledStates />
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
      description="As rib-ui ships it: no class, no style, only its own CSS. The Chevron last, or an icon first."
    >
      <Column>
        <Select className={classes.select}>
          <Select.Control aria-label="Chevron" defaultValue="medium">
            <option value="small">small</option>
            <option value="medium">medium</option>
            <option value="large">large</option>
          </Select.Control>
          <Select.Icon />
        </Select>
        <Select className={classes.select}>
          <Select.Icon>
            <Square />
          </Select.Icon>
          <Select.Control aria-label="Icon first" defaultValue="medium">
            <option value="small">icon first</option>
            <option value="medium">medium</option>
          </Select.Control>
        </Select>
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
        <Select className={classes.select}>
          <Select.Control aria-label="Disabled" disabled>
            <option>disabled</option>
          </Select.Control>
          <Select.Icon />
        </Select>
        <Select className={classes.select}>
          <Select.Control aria-label="Not clickable" clickable={false}>
            <option>not clickable</option>
          </Select.Control>
          <Select.Icon />
        </Select>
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
      description="An option longer than the box ends with an ellipsis before the icon."
    >
      <Narrow>
        <Select className={classes.select}>
          <Select.Control aria-label="Long">
            <option>an option much longer than the box gyp jq</option>
          </Select.Control>
          <Select.Icon />
        </Select>
      </Narrow>
    </Case>
  );
};
