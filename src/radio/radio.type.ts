import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type RadioProps = ComponentProps<"label"> & RibProps;
export type RadioControlProps = ComponentProps<"input"> & RibProps;
export type RadioIndicatorProps = ComponentProps<"span"> & RibProps;
