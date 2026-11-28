import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type SelectProps = ComponentProps<"div"> & RibProps;
export type SelectControlProps = ComponentProps<"select"> & RibProps;
export type SelectIconProps = ComponentProps<"span"> & RibProps;
