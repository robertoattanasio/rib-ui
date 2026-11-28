"use client";

import { baseProps } from "../base/base.js";
import { renderElement } from "../render/render.helper.js";

import type { RadioControlProps, RadioIndicatorProps, RadioProps } from "./radio.type.js";

export const Radio = ({ render, ...rest }: RadioProps) =>
  renderElement({ render, fallback: <label />, props: { "data-rib": "radio", ...rest } });

Radio.Control = ({ render, clickable, ...rest }: RadioControlProps) =>
  renderElement({
    render,
    fallback: <input type="radio" />,
    props: { "data-control": "", ...baseProps({ clickable }), ...rest },
  });

Radio.Indicator = ({ render, ...rest }: RadioIndicatorProps) =>
  renderElement({ render, fallback: <span />, props: { "aria-hidden": true, "data-indicator": "", ...rest } });
