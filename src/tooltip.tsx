"use client";

import { baseProps } from "./base.js";
import { renderElement } from "./render.helper.js";

import type { TooltipContentProps, TooltipProps } from "./tooltip.type.js";

export const Tooltip = ({ render, clickable, ...rest }: TooltipProps) =>
  renderElement({ render, fallback: <span />, props: { "data-tooltip": "", ...baseProps({ clickable }), ...rest } });

Tooltip.Content = ({ render, clickable, placement = "top", ...rest }: TooltipContentProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: {
      role: "tooltip",
      "data-tooltip-content": "",
      "data-tooltip-placement": placement,
      ...baseProps({ clickable }),
      ...rest,
    },
  });
