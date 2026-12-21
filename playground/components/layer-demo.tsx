import { useState } from "react";

import { Button, Layer } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

/* ───── LayerDemo ───── */

export const LayerDemo = () => {
  return (
    <Section title="Layer" description="A modal dialog on showModal(). The dim is drawn on the layer itself.">
      <Unstyled />
      <UnstyledLocked />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const [open, setOpen] = useState(false);

  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled"
      description="As rib-ui ships it: no class, no style, only its own CSS. Escape or a click on the dim closes it."
    >
      <Button className={classes.button} onClick={() => setOpen(true)}>
        <Button.Label>open</Button.Label>
      </Button>
      <Layer className={classes.layer} open={open} onClose={() => setOpen(false)} aria-label="Unstyled">
        <p>Escape or the dim closes it.</p>
      </Layer>
    </Case>
  );
};

/* ───── UnstyledLocked ───── */

const UnstyledLocked = () => {
  const [open, setOpen] = useState(false);

  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, not dismissible"
      description="Escape and the dim do nothing: only the button inside closes it."
    >
      <Button className={classes.button} onClick={() => setOpen(true)}>
        <Button.Label>open</Button.Label>
      </Button>
      <Layer
        className={classes.layer}
        open={open}
        onClose={() => setOpen(false)}
        dismissible={false}
        aria-label="Not dismissible"
      >
        <Button className={classes.button} onClick={() => setOpen(false)}>
          <Button.Label>close</Button.Label>
        </Button>
      </Layer>
    </Case>
  );
};
