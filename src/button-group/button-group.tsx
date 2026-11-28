"use client";

import { Button } from "../button/button.js";
import { renderElement } from "../render/render.helper.js";

import type { ButtonGroupItemProps, ButtonGroupProps } from "./button-group.type.js";

export const ButtonGroup = ({ render, ...rest }: ButtonGroupProps) =>
  renderElement({ render, fallback: <div />, props: { "data-rib": "button-group", role: "group", ...rest } });

ButtonGroup.Item = ({ pressed, ...rest }: ButtonGroupItemProps) => (
  <Button data-item="" aria-pressed={pressed} {...rest} />
);
