"use client";

import { mergeProps, renderElement } from "../render/render.helper.js";
import { progressPercent } from "./progress.helper.js";

import type { CSSProperties } from "react";
import type { RenderProps } from "../render/render.type.js";
import type { ProgressIndicatorProps, ProgressProps } from "./progress.type.js";

export const Progress = ({ render, value, max = 100, ...rest }: ProgressProps) => {
  const isIndeterminate = value === undefined;

  const own: RenderProps = {
    role: "progressbar",
    "data-rib": "progress",
    "data-indeterminate": isIndeterminate || undefined,
    "aria-valuemin": 0,
    "aria-valuemax": max,
    "aria-valuenow": isIndeterminate ? undefined : value,
    style: { "--rib-progress-value": isIndeterminate ? "0%" : progressPercent({ value, max }) } as CSSProperties,
  };

  return renderElement({ render, fallback: <div />, props: mergeProps(own, rest as RenderProps) });
};

Progress.Indicator = ({ render, ...rest }: ProgressIndicatorProps) =>
  renderElement({ render, fallback: <div />, props: { "data-indicator": "", ...rest } });
