"use client";

import type { CSSProperties } from "react";

import { baseProps } from "./base.js";
import { progressPercent } from "./progress.helper.js";
import type { ProgressIndicatorProps, ProgressProps } from "./progress.type.js";
import { mergeProps, renderElement } from "./render.helper.js";
import type { RenderProps } from "./render.type.js";

export const Progress = ({ render, clickable, value, max = 100, ...rest }: ProgressProps) => {
  const isIndeterminate = value === undefined;

  const own: RenderProps = {
    role: "progressbar",
    "data-progress": "",
    ...baseProps({ clickable }),
    "data-progress-indeterminate": isIndeterminate || undefined,
    "aria-valuemin": 0,
    "aria-valuemax": max,
    "aria-valuenow": isIndeterminate ? undefined : value,
    style: { "--rib-progress-value": isIndeterminate ? "0%" : progressPercent({ value, max }) } as CSSProperties,
  };

  return renderElement({ render, fallback: <div />, props: mergeProps(own, rest as RenderProps) });
};

Progress.Indicator = ({ render, clickable, ...rest }: ProgressIndicatorProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-progress-indicator": "", ...baseProps({ clickable }), ...rest },
  });
