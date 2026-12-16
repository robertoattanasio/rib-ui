"use client";

import { baseProps } from "./base.js";
import { Button } from "./button.js";
import { renderElement } from "./render.helper.js";

import type { ButtonGroupItemProps, ButtonGroupProps } from "./button-group.type.js";

export const ButtonGroup = ({ render, clickable, ...rest }: ButtonGroupProps) =>
  renderElement({
    render,
    fallback: <div />,
    props: { "data-button-group": "", role: "group", ...baseProps({ clickable }), ...rest },
  });

ButtonGroup.Item = ({ pressed, ...rest }: ButtonGroupItemProps) => (
  <Button data-button-group-item="" aria-pressed={pressed} {...rest} />
);
