import { css } from "@linaria/core";

import { ButtonDemo } from "../components/button-demo.js";
import { ButtonGroupDemo } from "../components/button-group-demo.js";
import { CheckboxDemo } from "../components/checkbox-demo.js";
import { DisclosureDemo } from "../components/disclosure-demo.js";
import { InputDemo } from "../components/input-demo.js";
import { LayerDemo } from "../components/layer-demo.js";
import { PopoverDemo } from "../components/popover-demo.js";
import { ProgressDemo } from "../components/progress-demo.js";
import { RadioDemo } from "../components/radio-demo.js";
import { SelectDemo } from "../components/select-demo.js";
import { SliderDemo } from "../components/slider-demo.js";
import { TextAreaDemo } from "../components/text-area-demo.js";
import { ToggleDemo } from "../components/toggle-demo.js";
import { TooltipDemo } from "../components/tooltip-demo.js";
import { Top } from "../components/top.js";
import { StyleGraft } from "../style/style.graft.js";

/* ───── Playground ───── */

export const Playground = () => {
  return (
    <main className={CSS_PLAYGROUND}>
      <StyleGraft.Provider>
        <Top />
        <ButtonDemo />
        <ButtonGroupDemo />
        <CheckboxDemo />
        <DisclosureDemo />
        <InputDemo />
        <LayerDemo />
        <PopoverDemo />
        <ProgressDemo />
        <RadioDemo />
        <SelectDemo />
        <SliderDemo />
        <TextAreaDemo />
        <ToggleDemo />
        <TooltipDemo />
      </StyleGraft.Provider>
    </main>
  );
};

const CSS_PLAYGROUND = css`
  min-height: 100vh;
  padding-inline: 2rem;
`;
