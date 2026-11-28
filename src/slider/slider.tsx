"use client";

import { baseProps } from "../base/base.js";
import { mergeProps, renderElement } from "../render/render.helper.js";
import { sliderCurrentValue, sliderPercent, writeSliderPercent } from "./slider.helper.js";

import type { CSSProperties } from "react";
import type { RenderProps } from "../render/render.type.js";
import type { SliderProps } from "./slider.type.js";

export const Slider = ({ render, clickable, min = 0, max = 100, ...rest }: SliderProps) => {
  const current = sliderCurrentValue({
    value: rest.value,
    defaultValue: rest.defaultValue,
    min: Number(min),
    max: Number(max),
  });
  const percent = sliderPercent({ value: current, min: Number(min), max: Number(max) });

  const own: RenderProps = {
    "data-rib": "slider",
    min,
    max,
    style: { "--rib-slider-value": percent } as CSSProperties,
    onInput: writeSliderPercent,
    ...baseProps({ clickable }),
  };

  return renderElement({ render, fallback: <input type="range" />, props: mergeProps(own, rest as RenderProps) });
};
