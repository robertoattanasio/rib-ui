"use client";

import type { Ref } from "react";

import { baseProps } from "./base.js";
import { indeterminateRef } from "./checkbox.helper.js";
import type { CheckboxControlProps, CheckboxIndicatorProps, CheckboxProps } from "./checkbox.type.js";
import { mergeRef, renderElement } from "./render.helper.js";

export const Checkbox = ({ render, clickable, ...rest }: CheckboxProps) =>
  renderElement({ render, fallback: <label />, props: { "data-checkbox": "", ...baseProps({ clickable }), ...rest } });

Checkbox.Control = ({ render, clickable, indeterminate = false, ref, ...rest }: CheckboxControlProps) =>
  renderElement({
    render,
    fallback: <input type="checkbox" />,
    props: {
      "data-checkbox-control": "",
      ref: mergeRef([indeterminateRef(indeterminate), ref as Ref<HTMLElement>]),
      ...baseProps({ clickable }),
      ...rest,
    },
  });

Checkbox.Indicator = ({ render, clickable, ...rest }: CheckboxIndicatorProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-checkbox-indicator": "", ...baseProps({ clickable }), ...rest },
  });
