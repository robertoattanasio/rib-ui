export const isInsideAnchor = ({ element, target }: { element: HTMLElement; target: EventTarget | null }) => {
  if (!(target instanceof Node)) return false;

  const anchor = element.closest("[data-popover-anchor]");

  return element.contains(target) || Boolean(anchor?.contains(target));
};
