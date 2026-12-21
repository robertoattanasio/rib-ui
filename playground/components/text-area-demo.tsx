import { TextArea } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Column } from "./column.js";
import { Section } from "./section.js";

/* ───── TextAreaDemo ───── */

export const TextAreaDemo = () => {
  return (
    <Section
      title="TextArea"
      description="A box around a native textarea that grows with its content, through field-sizing where the browser has it."
    >
      <Unstyled />
      <UnstyledStates />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled"
      description="As rib-ui ships it: no class, no style, only its own CSS. Type a few lines: the box follows the text."
    >
      <Column>
        <TextArea className={classes.textArea}>
          <TextArea.Control placeholder="your message" aria-label="Message" />
        </TextArea>
        <TextArea className={classes.textArea}>
          <TextArea.Control
            defaultValue={"A value on more lines.\nThe second line.\nThe third, with descenders gyp jq."}
            aria-label="Value"
          />
        </TextArea>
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
        <TextArea className={classes.textArea}>
          <TextArea.Control placeholder="disabled" aria-label="Disabled" disabled />
        </TextArea>
        <TextArea className={classes.textArea}>
          <TextArea.Control placeholder="not clickable" aria-label="Not clickable" clickable={false} />
        </TextArea>
      </Column>
    </Case>
  );
};
