"use client";

import { baseProps } from "./base.js";
import { Chevron } from "./chevron.js";
import { renderElement } from "./render.helper.js";

import type {
  DisclosureContentProps,
  DisclosureIconProps,
  DisclosureLabelProps,
  DisclosureProps,
  DisclosureTriggerProps,
} from "./disclosure.type.js";

export const Disclosure = ({ render, clickable, ...rest }: DisclosureProps) =>
  renderElement({
    render,
    fallback: <details />,
    props: { "data-disclosure": "", ...baseProps({ clickable }), ...rest },
  });

Disclosure.Trigger = ({ render, clickable, ...rest }: DisclosureTriggerProps) =>
  renderElement({
    render,
    fallback: <summary />,
    props: { "data-disclosure-trigger": "", ...baseProps({ clickable }), ...rest },
  });

Disclosure.Icon = ({ render, clickable, children = <Chevron />, ...rest }: DisclosureIconProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-disclosure-icon": "", children, ...baseProps({ clickable }), ...rest },
  });

Disclosure.Label = ({ render, clickable, ...rest }: DisclosureLabelProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "data-disclosure-label": "", ...baseProps({ clickable }), ...rest },
  });

Disclosure.Content = ({ render, clickable, ...rest }: DisclosureContentProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-disclosure-content": "", ...baseProps({ clickable }), ...rest },
  });
