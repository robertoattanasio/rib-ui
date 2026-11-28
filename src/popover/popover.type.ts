import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";
import type { ButtonProps } from "../button/button.type.js";

export type PopoverProps = ComponentProps<"div"> &
  RibProps & {
    open?: boolean;
    onClose?: () => void;
    dismissible?: boolean;
    placement?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
  };
export type PopoverAnchorProps = ComponentProps<"div"> & RibProps;
export type PopoverTriggerProps = ButtonProps & { expanded?: boolean };
export type PopoverContentProps = ComponentProps<"div"> & RibProps;
