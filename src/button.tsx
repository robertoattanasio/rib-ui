"use client";

import { baseProps } from "./base.js";
import { renderElement } from "./render.helper.js";
import { buttonKindOf, buttonPropsFor, buttonRenderFor } from "./button.helper.js";

import type { ButtonIconProps, ButtonLabelProps, ButtonProps } from "./button.type.js";

export const Button = ({ render, clickable, disabled = false, type = "button", ...rest }: ButtonProps) => {
  const kind = buttonKindOf(render);

  return renderElement({
    render: buttonRenderFor({ render, kind, disabled }),
    fallback: <button />,
    props: {
      "data-button": "",
      ...buttonPropsFor({ kind, type, disabled }),
      ...baseProps({ clickable }),
      ...rest,
    },
  });
};

Button.Icon = ({ render, clickable, ...rest }: ButtonIconProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-button-icon": "", ...baseProps({ clickable }), ...rest },
  });

Button.Label = ({ render, clickable, ...rest }: ButtonLabelProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "data-button-label": "", ...baseProps({ clickable }), ...rest },
  });
