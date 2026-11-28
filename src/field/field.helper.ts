import type { MouseEvent } from "react";

export const focusFieldControl = (event: MouseEvent<HTMLElement>) => {
  const target = event.target;

  if (!(target instanceof Element)) return;
  if (target.closest("[data-control], button, a, label")) return;

  const control = event.currentTarget.querySelector("[data-control]");

  if (control instanceof HTMLElement && !control.matches(":disabled")) control.focus();
};
