import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type TooltipProps = ComponentProps<"span"> & RibProps;
export type TooltipContentProps = ComponentProps<"span"> &
  RibProps & { placement?: "top" | "right" | "bottom" | "left" };
