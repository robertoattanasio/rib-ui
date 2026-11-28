import type { FormEvent } from "react";

export const sliderPercent = ({ value, min, max }: { value: number; min: number; max: number }) => {
  if (!(max > min) || Number.isNaN(value)) return "0%";

  const clamped = Math.min(max, Math.max(min, value));

  return `${((clamped - min) / (max - min)) * 100}%`;
};

export const sliderCurrentValue = ({
  value,
  defaultValue,
  min,
  max,
}: {
  value?: string | number | readonly string[];
  defaultValue?: string | number | readonly string[];
  min: number;
  max: number;
}) => {
  const raw = value ?? defaultValue;

  if (raw === undefined || raw === "") return (min + max) / 2;

  return Number(raw);
};

export const writeSliderPercent = (event: FormEvent<HTMLInputElement>) => {
  const input = event.currentTarget;

  input.style.setProperty(
    "--rib-slider-value",
    sliderPercent({ value: input.valueAsNumber, min: Number(input.min || 0), max: Number(input.max || 100) }),
  );
};
