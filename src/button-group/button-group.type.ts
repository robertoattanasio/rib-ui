import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";
import type { ButtonProps } from "../button/button.type.js";

export type ButtonGroupProps = ComponentProps<"div"> & RibProps;
export type ButtonGroupItemProps = ButtonProps & { pressed?: boolean };
