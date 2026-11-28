"use client";

import { baseProps } from "../base/base.js";
import { focusFieldControl } from "../field/field.helper.js";
import { renderElement } from "../render/render.helper.js";

import type { InputControlProps, InputIconProps, InputProps } from "./input.type.js";

export const Input = ({ render, ...rest }: InputProps) =>
  renderElement({ render, fallback: <div />, props: { "data-rib": "input", onClick: focusFieldControl, ...rest } });

Input.Control = ({ render, clickable, ...rest }: InputControlProps) =>
  renderElement({ render, fallback: <input />, props: { "data-control": "", ...baseProps({ clickable }), ...rest } });

Input.Icon = ({ render, ...rest }: InputIconProps) =>
  renderElement({ render, fallback: <span />, props: { "aria-hidden": true, "data-icon": "", ...rest } });
