"use client";

import { baseProps } from "../base/base.js";
import { Chevron } from "../chevron/chevron.js";
import { renderElement } from "../render/render.helper.js";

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
    props: { "data-rib": "disclosure", ...baseProps({ clickable }), ...rest },
  });

Disclosure.Trigger = ({ render, clickable, ...rest }: DisclosureTriggerProps) =>
  renderElement({
    render,
    fallback: <summary />,
    props: { "data-trigger": "", ...baseProps({ clickable }), ...rest },
  });

Disclosure.Icon = ({ render, children = <Chevron />, ...rest }: DisclosureIconProps) =>
  renderElement({ render, fallback: <span />, props: { "aria-hidden": true, "data-icon": "", children, ...rest } });

Disclosure.Label = ({ render, ...rest }: DisclosureLabelProps) =>
  renderElement({ render, fallback: <span />, props: { "data-label": "", ...rest } });

Disclosure.Content = ({ render, ...rest }: DisclosureContentProps) =>
  renderElement({ render, fallback: <div />, props: { "data-content": "", ...rest } });
