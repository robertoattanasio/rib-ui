import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type ProgressProps = ComponentProps<"div"> & RibProps & { value?: number; max?: number };
export type ProgressIndicatorProps = ComponentProps<"div"> & RibProps;
