import type { ComponentProps } from "react";
import type { RibProps } from "../base/base.type.js";

export type LayerProps = Omit<ComponentProps<"dialog">, "open" | "onClose"> &
  Omit<RibProps, "clickable"> & {
    open?: boolean;
    onClose?: () => void;
    dismissible?: boolean;
  };
