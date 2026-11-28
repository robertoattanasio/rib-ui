"use client";

import { renderElement } from "../render/render.helper.js";

import type { TooltipContentProps, TooltipProps } from "./tooltip.type.js";

export const Tooltip = ({ render, ...rest }: TooltipProps) =>
  renderElement({ render, fallback: <span />, props: { "data-rib": "tooltip", ...rest } });

Tooltip.Content = ({ render, placement = "top", ...rest }: TooltipContentProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { role: "tooltip", "data-content": "", "data-placement": placement, ...rest },
  });
