import { useState } from "react";

import { Button, Popover } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

/* ───── PopoverDemo ───── */

export const PopoverDemo = () => {
  return (
    <Section
      title="Popover"
      description="Content placed around an anchor. Open is the consumer's; the library dismisses it and unmounts it when closed."
    >
      <Case
        title="Unstyled, placement"
        description="As rib-ui ships it: no class, no style, only its own CSS. Top, right, bottom and left, centered on the trigger."
      >
        <Item label="top" placement="top" align="center" dismissible />
        <Item label="right" placement="right" align="center" dismissible />
        <Item label="bottom" placement="bottom" align="center" dismissible />
        <Item label="left" placement="left" align="center" dismissible />
      </Case>
      <Case title="Unstyled, align" description="Below the trigger, on its start, its center and its end.">
        <Item label="start" placement="bottom" align="start" dismissible />
        <Item label="center" placement="bottom" align="center" dismissible />
        <Item label="end" placement="bottom" align="end" dismissible />
      </Case>
      <Case
        title="Unstyled, not dismissible"
        description="Escape and a click outside do nothing: only the trigger closes it."
      >
        <Item label="locked" placement="bottom" align="start" dismissible={false} />
      </Case>
    </Section>
  );
};

/* ───── Item ───── */

const Item = ({
  label,
  placement,
  align,
  dismissible,
}: {
  label: string;
  placement: "top" | "right" | "bottom" | "left";
  align: "start" | "center" | "end";
  dismissible: boolean;
}) => {
  const [open, setOpen] = useState(false);

  const { classes } = StyleGraft.use();

  return (
    <Popover.Anchor>
      <Popover.Trigger className={classes.button} expanded={open} onClick={() => setOpen(!open)}>
        <Button.Label>{label}</Button.Label>
      </Popover.Trigger>
      <Popover
        className={classes.popover}
        open={open}
        onClose={() => setOpen(false)}
        placement={placement}
        align={align}
        dismissible={dismissible}
      >
        <Popover.Content className={classes.popoverContent}>
          <p>
            Placed {placement}, aligned {align}.
          </p>
        </Popover.Content>
      </Popover>
    </Popover.Anchor>
  );
};
