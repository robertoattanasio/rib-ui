"use client";

import { baseProps } from "./base.js";
import { Chevron } from "./chevron.js";
import { renderElement } from "./render.helper.js";

import type { SelectControlProps, SelectIconProps, SelectProps } from "./select.type.js";

export const Select = ({ render, clickable, ...rest }: SelectProps) =>
  renderElement({ render, fallback: <div />, props: { "data-select": "", ...baseProps({ clickable }), ...rest } });

Select.Control = ({ render, clickable, ...rest }: SelectControlProps) =>
  renderElement({
    render,
    fallback: <select />,
    props: { "data-select-control": "", ...baseProps({ clickable }), ...rest },
  });

Select.Icon = ({ render, clickable, children = <Chevron />, ...rest }: SelectIconProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-select-icon": "", children, ...baseProps({ clickable }), ...rest },
  });
