"use client";

import { baseProps } from "../base/base.js";
import { renderElement } from "../render/render.helper.js";
import { indeterminateRef } from "./checkbox.helper.js";

import type { CheckboxControlProps, CheckboxIndicatorProps, CheckboxProps } from "./checkbox.type.js";

export const Checkbox = ({ render, ...rest }: CheckboxProps) =>
  renderElement({ render, fallback: <label />, props: { "data-rib": "checkbox", ...rest } });

Checkbox.Control = ({ render, clickable, indeterminate = false, ...rest }: CheckboxControlProps) =>
  renderElement({
    render,
    fallback: <input type="checkbox" />,
    props: {
      "data-control": "",
      ref: indeterminateRef(indeterminate),
      ...baseProps({ clickable }),
      ...rest,
    },
  });

Checkbox.Indicator = ({ render, ...rest }: CheckboxIndicatorProps) =>
  renderElement({ render, fallback: <span />, props: { "aria-hidden": true, "data-indicator": "", ...rest } });
