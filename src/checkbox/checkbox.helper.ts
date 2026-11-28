export const indeterminateRef = (indeterminate: boolean) => (node: HTMLElement | null) => {
  if (node instanceof HTMLInputElement) node.indeterminate = indeterminate;
};
