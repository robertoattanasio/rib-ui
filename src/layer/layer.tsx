"use client";

import { renderElement } from "../render/render.helper.js";
import { useLayerEscapeGuard, useLayerPresence } from "./layer.hook.js";

import type { MouseEvent, SyntheticEvent } from "react";
import type { LayerProps } from "./layer.type.js";

export const Layer = ({ render, open = false, onClose, dismissible = true, children, ...rest }: LayerProps) => {
  const { ref, content } = useLayerPresence({ open, children });

  useLayerEscapeGuard({ open, dismissible });

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (dismissible && event.target === event.currentTarget) onClose?.();
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (dismissible) onClose?.();
  };

  return renderElement({
    render,
    fallback: <dialog />,
    props: {
      ref,
      "data-rib": "layer",
      "data-open": open || undefined,
      onClick: handleClick,
      onCancel: handleCancel,
      children: content,
      ...rest,
    },
  });
};
