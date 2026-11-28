"use client";

import { baseProps } from "../base/base.js";
import { Chevron } from "../chevron/chevron.js";
import { renderElement } from "../render/render.helper.js";

import type { SelectControlProps, SelectIconProps, SelectProps } from "./select.type.js";

export const Select = ({ render, ...rest }: SelectProps) =>
  renderElement({ render, fallback: <div />, props: { "data-rib": "select", ...rest } });

Select.Control = ({ render, clickable, ...rest }: SelectControlProps) =>
  renderElement({ render, fallback: <select />, props: { "data-control": "", ...baseProps({ clickable }), ...rest } });

Select.Icon = ({ render, children = <Chevron />, ...rest }: SelectIconProps) =>
  renderElement({ render, fallback: <span />, props: { "aria-hidden": true, "data-icon": "", children, ...rest } });
