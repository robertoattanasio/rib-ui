import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type CheckboxProps = ComponentProps<"label"> & RibProps;
export type CheckboxControlProps = ComponentProps<"input"> & RibProps & { indeterminate?: boolean };
export type CheckboxIndicatorProps = ComponentProps<"span"> & RibProps;
