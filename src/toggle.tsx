"use client";

import { baseProps } from "./base.js";
import { renderElement } from "./render.helper.js";

import type { ToggleControlProps, ToggleProps, ToggleThumbProps, ToggleTrackProps } from "./toggle.type.js";

export const Toggle = ({ render, clickable, ...rest }: ToggleProps) =>
  renderElement({ render, fallback: <label />, props: { "data-toggle": "", ...baseProps({ clickable }), ...rest } });

Toggle.Control = ({ render, clickable, ...rest }: ToggleControlProps) =>
  renderElement({
    render,
    fallback: <input type="checkbox" role="switch" />,
    props: {
      "data-toggle-control": "",
      ...baseProps({ clickable }),
      ...rest,
    },
  });

Toggle.Track = ({ render, clickable, ...rest }: ToggleTrackProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "aria-hidden": true, "data-toggle-track": "", ...baseProps({ clickable }), ...rest },
  });

Toggle.Thumb = ({ render, clickable, ...rest }: ToggleThumbProps) =>
  renderElement({
    render,
    fallback: <span />,
    props: { "data-toggle-thumb": "", ...baseProps({ clickable }), ...rest },
  });
