import { PRESS_KEY } from "./base.constant.js";

import type { KeyboardEvent, SyntheticEvent } from "react";

export const stopEvent = (event: SyntheticEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

export const stopPressKey = (event: KeyboardEvent<HTMLElement>) => {
  if (isPressKey(event.key)) stopEvent(event);
};

export const isPressKey = (key: string) => key === PRESS_KEY.enter || key === PRESS_KEY.space;

export const blockProps = () => ({
  onClickCapture: stopEvent,
  onPointerDownCapture: stopEvent,
  onMouseDownCapture: stopEvent,
  onKeyDownCapture: stopPressKey,
});

export const disabledProps = () => ({
  "aria-disabled": true,
  tabIndex: -1,
  ...blockProps(),
});

export const waitForAnimations = ({ element, onDone }: { element: HTMLElement; onDone: () => void }) => {
  const controller = new AbortController();

  const frame = requestAnimationFrame(() => {
    const finished = element.getAnimations({ subtree: true }).map((animation) => animation.finished);

    void Promise.allSettled(finished).then(() => {
      if (!controller.signal.aborted) onDone();
    });
  });

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
  };
};
