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

export const waitForExit = ({ element, name, onDone }: { element: HTMLElement; name: string; onDone: () => void }) => {
  const controller = new AbortController();

  const frame = requestAnimationFrame(() => {
    const finished = element
      .getAnimations({ subtree: true })
      .filter((animation) => isExitAnimation({ animation, element, name }))
      .map((animation) => animation.finished);

    void Promise.allSettled(finished).then(() => {
      if (!controller.signal.aborted) onDone();
    });
  });

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
  };
};

const isExitAnimation = ({
  animation,
  element,
  name,
}: {
  animation: Animation;
  element: HTMLElement;
  name: string;
}) => {
  const effect = animation.effect;

  if (!(effect instanceof KeyframeEffect) || !effect.target) return false;
  if (!effect.target.matches(`[data-${name}-exit]`)) return false;
  if (effect.target.closest(`[data-${name}]`) !== element) return false;

  return effect.getComputedTiming().endTime !== Infinity;
};
