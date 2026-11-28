"use client";

import { baseProps } from "../base/base.js";
import { renderElement } from "../render/render.helper.js";

import type { ToggleControlProps, ToggleProps, ToggleThumbProps, ToggleTrackProps } from "./toggle.type.js";

export const Toggle = ({ render, ...rest }: ToggleProps) =>
  renderElement({ render, fallback: <label />, props: { "data-rib": "toggle", ...rest } });

Toggle.Control = ({ render, clickable, ...rest }: ToggleControlProps) =>
  renderElement({
    render,
    fallback: <input type="checkbox" role="switch" />,
    props: {
      "data-control": "",
      ...baseProps({ clickable }),
      ...rest,
    },
  });

Toggle.Track = ({ render, ...rest }: ToggleTrackProps) =>
  renderElement({ render, fallback: <span />, props: { "aria-hidden": true, "data-track": "", ...rest } });

Toggle.Thumb = ({ render, ...rest }: ToggleThumbProps) =>
  renderElement({ render, fallback: <span />, props: { "data-thumb": "", ...rest } });
