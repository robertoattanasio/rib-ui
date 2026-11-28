# ButtonGroup

- `ButtonGroup` is a `div` with `role="group"`: give it an `aria-label`.
- `ButtonGroup.Item` is a `Button` with `pressed`, which sets `aria-pressed`: style the current one through `[aria-pressed="true"]`. Its content is `Button.Icon` and `Button.Label`.
- Every item is in the tab order, as the browser does with buttons. Joining, equal widths and radii are the DS's.
