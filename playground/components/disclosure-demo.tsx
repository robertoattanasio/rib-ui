import { css, cx } from "@linaria/core";

import { Disclosure } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Column } from "./column.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

/* ───── DisclosureDemo ───── */

export const DisclosureDemo = () => {
  return (
    <Section title="Disclosure" description="A native details and summary. The open state is the browser's.">
      <Unstyled />
      <UnstyledIcon />
      <UnstyledAccordion />
      <UnstyledNotClickable />
      <UnstyledLongText />
    </Section>
  );
};

const CSS_BODY = css`
  padding: 0.5em 1em;
  border-block-start: 1px solid currentColor;
`;

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled"
      description="As rib-ui ships it: no class, no style, only its own CSS. It takes the width of its container: open or closed, it never resizes."
    >
      <Column>
        <Disclosure className={classes.disclosure}>
          <Disclosure.Trigger className={classes.disclosureTrigger}>
            <Disclosure.Label>closed</Disclosure.Label>
            <Disclosure.Icon />
          </Disclosure.Trigger>
          <Disclosure.Content className={classes.disclosureContent}>
            <p className={cx(CSS_BODY, classes.disclosureBody)}>The content.</p>
          </Disclosure.Content>
        </Disclosure>
        <Disclosure className={classes.disclosure} open>
          <Disclosure.Trigger className={classes.disclosureTrigger}>
            <Disclosure.Label>open</Disclosure.Label>
            <Disclosure.Icon />
          </Disclosure.Trigger>
          <Disclosure.Content className={classes.disclosureContent}>
            <p className={cx(CSS_BODY, classes.disclosureBody)}>The content.</p>
          </Disclosure.Content>
        </Disclosure>
      </Column>
    </Case>
  );
};

/* ───── UnstyledIcon ───── */

const UnstyledIcon = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, icon"
      description="The icon in the order it is written: first, last, or an icon of its own in place of the Chevron."
    >
      <Column>
        <Disclosure className={classes.disclosure}>
          <Disclosure.Trigger className={classes.disclosureTrigger}>
            <Disclosure.Icon />
            <Disclosure.Label>icon first</Disclosure.Label>
          </Disclosure.Trigger>
          <Disclosure.Content className={classes.disclosureContent}>
            <p className={cx(CSS_BODY, classes.disclosureBody)}>The content.</p>
          </Disclosure.Content>
        </Disclosure>
        <Disclosure className={classes.disclosure}>
          <Disclosure.Trigger className={classes.disclosureTrigger}>
            <Disclosure.Label>OWN ICON</Disclosure.Label>
            <Disclosure.Icon>
              <Square />
            </Disclosure.Icon>
          </Disclosure.Trigger>
          <Disclosure.Content className={classes.disclosureContent}>
            <p className={cx(CSS_BODY, classes.disclosureBody)}>The content.</p>
          </Disclosure.Content>
        </Disclosure>
      </Column>
    </Case>
  );
};

/* ───── UnstyledAccordion ───── */

const UnstyledAccordion = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, accordion" description="Same name: the browser keeps one open at a time.">
      <Column>
        <div>
          <Disclosure className={classes.disclosure} name="faq" open>
            <Disclosure.Trigger className={classes.disclosureTrigger}>
              <Disclosure.Label>Shipping</Disclosure.Label>
              <Disclosure.Icon />
            </Disclosure.Trigger>
            <Disclosure.Content className={classes.disclosureContent}>
              <p className={cx(CSS_BODY, classes.disclosureBody)}>Free over 50 euros, in three working days.</p>
            </Disclosure.Content>
          </Disclosure>
          <Disclosure className={classes.disclosure} name="faq">
            <Disclosure.Trigger className={classes.disclosureTrigger}>
              <Disclosure.Label>Returns</Disclosure.Label>
              <Disclosure.Icon />
            </Disclosure.Trigger>
            <Disclosure.Content className={classes.disclosureContent}>
              <p className={cx(CSS_BODY, classes.disclosureBody)}>
                Thirty days to send it back, in its box, with the receipt.
              </p>
            </Disclosure.Content>
          </Disclosure>
          <Disclosure className={classes.disclosure} name="faq">
            <Disclosure.Trigger className={classes.disclosureTrigger}>
              <Disclosure.Label>Payments</Disclosure.Label>
              <Disclosure.Icon />
            </Disclosure.Trigger>
            <Disclosure.Content className={classes.disclosureContent}>
              <p className={cx(CSS_BODY, classes.disclosureBody)}>
                Cards and bank transfer. The order ships when the payment arrives.
              </p>
            </Disclosure.Content>
          </Disclosure>
        </div>
      </Column>
    </Case>
  );
};

/* ───── UnstyledNotClickable ───── */

const UnstyledNotClickable = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case
      title="Unstyled, not clickable"
      description="On the trigger: it looks the same and the content stays as it is."
    >
      <Column>
        <Disclosure className={classes.disclosure}>
          <Disclosure.Trigger className={classes.disclosureTrigger} clickable={false}>
            <Disclosure.Label>locked</Disclosure.Label>
            <Disclosure.Icon />
          </Disclosure.Trigger>
          <Disclosure.Content className={classes.disclosureContent}>
            <p className={cx(CSS_BODY, classes.disclosureBody)}>Never shown.</p>
          </Disclosure.Content>
        </Disclosure>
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
      description="The label stays on one line and ends with an ellipsis; the content wraps inside the container."
    >
      <Narrow>
        <Disclosure className={classes.disclosure} open>
          <Disclosure.Trigger className={classes.disclosureTrigger}>
            <Disclosure.Label>a long label with descenders gyp jq</Disclosure.Label>
            <Disclosure.Icon />
          </Disclosure.Trigger>
          <Disclosure.Content className={classes.disclosureContent}>
            <p className={cx(CSS_BODY, classes.disclosureBody)}>
              A content longer than the box that holds it, so it wraps on more lines.
            </p>
          </Disclosure.Content>
        </Disclosure>
      </Narrow>
    </Case>
  );
};
