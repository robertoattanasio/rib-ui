"use client";

import { baseProps } from "./base.js";
import { Button } from "./button.js";
import { mergeRef, renderElement } from "./render.helper.js";
import { usePopoverDismiss, usePopoverPresence } from "./popover.hook.js";

import type { Ref } from "react";
import type { PopoverAnchorProps, PopoverContentProps, PopoverProps, PopoverTriggerProps } from "./popover.type.js";

export const Popover = ({
  render,
  clickable,
  open = false,
  onClose,
  dismissible = true,
  placement = "bottom",
  align = "center",
  children,
  ref,
  ...rest
}: PopoverProps) => {
  const { ref: popoverRef, content } = usePopoverPresence({ open, children });

  usePopoverDismiss({ ref: popoverRef, open, dismissible, onClose });

  return renderElement({
    render,
    fallback: <div />,
    props: {
      ref: mergeRef([popoverRef, ref as Ref<HTMLElement>]),
      "data-popover": "",
      "data-popover-open": open || undefined,
      "data-popover-exit": "",
      "data-popover-placement": placement,
      "data-popover-align": align,
      children: content,
      ...baseProps({ clickable }),
      ...rest,
    },
  });
};

Popover.Anchor = ({ render, clickable, ...rest }: PopoverAnchorProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-popover-anchor": "", ...baseProps({ clickable }), ...rest },
  });

Popover.Trigger = ({ expanded = false, ...rest }: PopoverTriggerProps) => (
  <Button data-popover-trigger="" aria-expanded={expanded} aria-haspopup="dialog" {...rest} />
);

Popover.Content = ({ render, clickable, ...rest }: PopoverContentProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-popover-content": "", ...baseProps({ clickable }), ...rest },
  });
