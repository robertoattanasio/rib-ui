import { Button, Tooltip } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

/* ───── TooltipDemo ───── */

export const TooltipDemo = () => {
  return (
    <Section title="Tooltip" description="CSS only: shown on hover after 400ms and on keyboard focus at once.">
      <Case
        title="Unstyled"
        description="As rib-ui ships it: no class, no style, only its own CSS. Top, right, bottom and left. Tab to a button to see it at once."
      >
        <Item placement="top" />
        <Item placement="right" />
        <Item placement="bottom" />
        <Item placement="left" />
      </Case>
    </Section>
  );
};

/* ───── Item ───── */

const Item = ({ placement }: { placement: "top" | "right" | "bottom" | "left" }) => {
  const { classes } = StyleGraft.use();

  return (
    <Tooltip>
      <Button className={classes.button} aria-describedby={`tip-${placement}`}>
        <Button.Label>{placement}</Button.Label>
      </Button>
      <Tooltip.Content className={classes.tooltipContent} id={`tip-${placement}`} placement={placement}>
        a hint on the {placement}
      </Tooltip.Content>
    </Tooltip>
  );
};
