import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type DisclosureProps = ComponentProps<"details"> & RibProps;
export type DisclosureTriggerProps = ComponentProps<"summary"> & RibProps;
export type DisclosureIconProps = ComponentProps<"span"> & RibProps;
export type DisclosureLabelProps = ComponentProps<"span"> & RibProps;
export type DisclosureContentProps = ComponentProps<"div"> & RibProps;
