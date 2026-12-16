"use client";

import { baseProps } from "./base.js";
import { focusFieldControl } from "./field.helper.js";
import { renderElement } from "./render.helper.js";

import type { InputControlProps, InputIconProps, InputProps } from "./input.type.js";

export const Input = ({ render, clickable, ...rest }: InputProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-input": "", onClick: focusFieldControl, ...baseProps({ clickable }), ...rest },
  });

Input.Control = ({ render, clickable, ...rest }: InputControlProps) =>
  renderElement({
    render,
    fallback: <input />,
    props: { "data-input-control": "", ...baseProps({ clickable }), ...rest },
  });

Input.Icon = ({ render, clickable, ...rest }: InputIconProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-input-icon": "", ...baseProps({ clickable }), ...rest },
  });
