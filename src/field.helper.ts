import type { MouseEvent } from "react";

export const focusFieldControl = (event: MouseEvent<HTMLElement>) => {
  const target = event.target;

  if (!(target instanceof Element)) return;
  if (target.closest("[data-input-control], [data-text-area-control], button, a, label")) return;

  const control = event.currentTarget.querySelector("[data-input-control], [data-text-area-control]");

  if (control instanceof HTMLElement && !control.matches(":disabled")) control.focus();
};
