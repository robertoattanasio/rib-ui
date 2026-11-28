"use client";

import { baseProps } from "../base/base.js";
import { focusFieldControl } from "../field/field.helper.js";
import { renderElement } from "../render/render.helper.js";

import type { TextAreaControlProps, TextAreaProps } from "./text-area.type.js";

export const TextArea = ({ render, ...rest }: TextAreaProps) =>
  renderElement({ render, fallback: <div />, props: { "data-rib": "text-area", onClick: focusFieldControl, ...rest } });

TextArea.Control = ({ render, clickable, ...rest }: TextAreaControlProps) =>
  renderElement({ render, fallback: <textarea />, props: { "data-control": "", ...baseProps({ clickable }), ...rest } });
