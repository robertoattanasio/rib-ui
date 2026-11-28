import { cloneElement } from "react";

import { PRESS_KEY } from "../base/base.constant.js";
import { disabledProps } from "../base/base.helper.js";

import type { KeyboardEvent, ReactElement } from "react";

export const buttonKindOf = (render?: ReactElement) => {
  if (!render || render.type === "button") return "button";
  if (typeof render.type !== "string") return "component";

  const props = render.props as { href?: string };

  if (render.type === "a" && props.href) return "link";

  return "generic";
};

export const buttonRenderFor = ({
  render,
  kind,
  disabled,
}: {
  render?: ReactElement;
  kind: string;
  disabled: boolean;
}) => {
  if (!render || kind !== "link" || !disabled) return render;

  return cloneElement(render, { href: undefined } as object);
};

export const buttonPropsFor = ({ kind, type, disabled }: { kind: string; type: string; disabled: boolean }) => {
  if (kind === "button") return { type, disabled: disabled || undefined };

  const roleProps = kind === "generic" ? { role: "button", tabIndex: 0 } : {};
  const keyboardProps = kind === "generic" ? { onKeyDown: handleKeyDown, onKeyUp: handleKeyUp } : {};

  if (!disabled) return { ...roleProps, ...keyboardProps };

  return { ...roleProps, ...disabledProps() };
};

const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key === PRESS_KEY.space) return event.preventDefault();
  if (event.key === PRESS_KEY.enter) event.currentTarget.click();
};

const handleKeyUp = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key === PRESS_KEY.space) event.currentTarget.click();
};
