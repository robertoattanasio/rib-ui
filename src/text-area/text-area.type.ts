import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type TextAreaProps = ComponentProps<"div"> & RibProps;
export type TextAreaControlProps = ComponentProps<"textarea"> & RibProps;
