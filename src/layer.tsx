"use client";

import { mergeRef, renderElement } from "./render.helper.js";
import { useLayerEscapeGuard, useLayerPresence } from "./layer.hook.js";

import type { MouseEvent, Ref, SyntheticEvent } from "react";
import type { LayerProps } from "./layer.type.js";

export const Layer = ({
  render,
  open = false,
  onClose,
  dismissible = true,
  children,
  ref,
  onClick,
  onCancel,
  ...rest
}: LayerProps) => {
  const { ref: layerRef, isShown, content } = useLayerPresence({ open, children });

  useLayerEscapeGuard({ open, dismissible });

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (dismissible && event.target === event.currentTarget) onClose?.();
    onClick?.(event);
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (dismissible) onClose?.();
    onCancel?.(event);
  };

  return renderElement({
    render,
    fallback: <dialog />,
    props: {
      ref: mergeRef([layerRef, ref as Ref<HTMLElement>]),
      "data-layer": "",
      "data-layer-open": isShown || undefined,
      "data-layer-exit": "",
      onClick: handleClick,
      onCancel: handleCancel,
      children: content,
      ...rest,
    },
  });
};
