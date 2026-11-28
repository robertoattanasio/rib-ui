import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type ButtonProps = ComponentProps<"button"> & RibProps;
export type ButtonIconProps = ComponentProps<"span"> & RibProps;
export type ButtonLabelProps = ComponentProps<"span"> & RibProps;
