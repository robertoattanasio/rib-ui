import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type ToggleProps = ComponentProps<"label"> & RibProps;
export type ToggleControlProps = ComponentProps<"input"> & RibProps;
export type ToggleTrackProps = ComponentProps<"span"> & RibProps;
export type ToggleThumbProps = ComponentProps<"span"> & RibProps;
