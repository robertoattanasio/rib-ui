import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type InputProps = ComponentProps<"div"> & RibProps;
export type InputControlProps = ComponentProps<"input"> & RibProps;
export type InputIconProps = ComponentProps<"span"> & RibProps;
