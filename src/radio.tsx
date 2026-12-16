"use client";

import { baseProps } from "./base.js";
import { renderElement } from "./render.helper.js";

import type { RadioControlProps, RadioIndicatorProps, RadioProps } from "./radio.type.js";

export const Radio = ({ render, clickable, ...rest }: RadioProps) =>
  renderElement({ render, fallback: <label />, props: { "data-radio": "", ...baseProps({ clickable }), ...rest } });

Radio.Control = ({ render, clickable, ...rest }: RadioControlProps) =>
  renderElement({
    render,
    fallback: <input type="radio" />,
    props: { "data-radio-control": "", ...baseProps({ clickable }), ...rest },
  });

Radio.Indicator = ({ render, clickable, ...rest }: RadioIndicatorProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-radio-indicator": "", ...baseProps({ clickable }), ...rest },
  });
