"use client";

import { Button } from "../button/button.js";
import { renderElement } from "../render/render.helper.js";
import { usePopoverDismiss, usePopoverPresence } from "./popover.hook.js";

import type { PopoverAnchorProps, PopoverContentProps, PopoverProps, PopoverTriggerProps } from "./popover.type.js";

export const Popover = ({
  render,
  open = false,
  onClose,
  dismissible = true,
  placement = "bottom",
  align = "center",
  children,
  ...rest
}: PopoverProps) => {
  const { ref, content } = usePopoverPresence({ open, children });

  usePopoverDismiss({ ref, open, dismissible, onClose });

  return renderElement({
    render,
    fallback: <div />,
    props: {
      ref,
      "data-rib": "popover",
      "data-open": open || undefined,
      "data-placement": placement,
      "data-align": align,
      children: content,
      ...rest,
    },
  });
};

Popover.Anchor = ({ render, ...rest }: PopoverAnchorProps) =>
  renderElement({ render, fallback: <div />, props: { "data-anchor": "", ...rest } });

Popover.Trigger = ({ expanded = false, ...rest }: PopoverTriggerProps) => (
  <Button data-trigger="" aria-expanded={expanded} aria-haspopup="dialog" {...rest} />
);

Popover.Content = ({ render, ...rest }: PopoverContentProps) =>
  renderElement({ render, fallback: <div />, props: { "data-content": "", ...rest } });
