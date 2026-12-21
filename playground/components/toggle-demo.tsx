import { Toggle } from "../../index.js";
import { StyleGraft } from "../style/style.graft.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

/* ───── ToggleDemo ───── */

export const ToggleDemo = () => {
  return (
    <Section
      title="Toggle"
      description="A switch on a hidden native checkbox. The thumb moves to the end of the track by itself."
    >
      <Unstyled />
      <UnstyledStates />
      <UnstyledAlone />
      <UnstyledRtl />
    </Section>
  );
};

/* ───── Unstyled ───── */

const Unstyled = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled" description="As rib-ui ships it: no class, no style, only its own CSS. Off and on.">
      <Toggle>
        <Toggle.Control />
        <Toggle.Track className={classes.toggleTrack}>
          <Toggle.Thumb className={classes.toggleThumb} />
        </Toggle.Track>
        off
      </Toggle>
      <Toggle>
        <Toggle.Control defaultChecked />
        <Toggle.Track className={classes.toggleTrack}>
          <Toggle.Thumb className={classes.toggleThumb} />
        </Toggle.Track>
        on
      </Toggle>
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
      <Toggle>
        <Toggle.Control disabled />
        <Toggle.Track className={classes.toggleTrack}>
          <Toggle.Thumb className={classes.toggleThumb} />
        </Toggle.Track>
        disabled
      </Toggle>
      <Toggle>
        <Toggle.Control disabled defaultChecked />
        <Toggle.Track className={classes.toggleTrack}>
          <Toggle.Thumb className={classes.toggleThumb} />
        </Toggle.Track>
        disabled on
      </Toggle>
      <Toggle>
        <Toggle.Control clickable={false} />
        <Toggle.Track className={classes.toggleTrack}>
          <Toggle.Thumb className={classes.toggleThumb} />
        </Toggle.Track>
        not clickable
      </Toggle>
    </Case>
  );
};

/* ───── UnstyledAlone ───── */

const UnstyledAlone = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, track only" description="No text: the control carries aria-label.">
      <Toggle>
        <Toggle.Control aria-label="Alone" />
        <Toggle.Track className={classes.toggleTrack}>
          <Toggle.Thumb className={classes.toggleThumb} />
        </Toggle.Track>
      </Toggle>
    </Case>
  );
};

/* ───── UnstyledRtl ───── */

const UnstyledRtl = () => {
  const { classes } = StyleGraft.use();

  return (
    <Case title="Unstyled, right to left" description="In an rtl container the thumb travels the other way.">
      <div dir="rtl">
        <Toggle>
          <Toggle.Control />
          <Toggle.Track className={classes.toggleTrack}>
            <Toggle.Thumb className={classes.toggleThumb} />
          </Toggle.Track>
          rtl
        </Toggle>
      </div>
    </Case>
  );
};
