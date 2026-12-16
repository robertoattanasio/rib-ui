"use client";

import { baseProps } from "./base.js";
import { focusFieldControl } from "./field.helper.js";
import { renderElement } from "./render.helper.js";

import type { TextAreaControlProps, TextAreaProps } from "./text-area.type.js";

export const TextArea = ({ render, clickable, ...rest }: TextAreaProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-text-area": "", onClick: focusFieldControl, ...baseProps({ clickable }), ...rest },
  });

TextArea.Control = ({ render, clickable, ...rest }: TextAreaControlProps) =>
  renderElement({
    render,
    fallback: <textarea />,
    props: { "data-text-area-control": "", ...baseProps({ clickable }), ...rest },
  });
