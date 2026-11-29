# Layer

- The model of margo-ui: a modal `<dialog>` opened with `showModal()`, so the page behind is inert and focus moves inside. `open` and `onClose` belong to the consumer: Escape and a click on the backdrop ask to close, unless `dismissible={false}`.
- Fixed, full viewport, children centred, no padding, border or background: the DS styles the backdrop and the children. Closed, it is `display: none` as the browser does: never hide it with `visibility`, or `showModal()` cannot move the focus inside.
- `data-open` marks it open: style the open state, `::backdrop` included, on `[data-open]`, not on `[open]`. Closing removes `data-open` first, waits for every animation in the layer, then calls `close()` and unmounts the children: the dialog stays modal and in the top layer while it animates out, so nothing jumps and `::backdrop` fades out in every browser.
- The transitions of the dialog (`opacity`, `translate`, `scale`) and of `::backdrop` (`opacity`) are wired with duration `0s`: the DS sets the duration, `@starting-style` and the closed look.
- The children stay mounted while the close animation runs, then unmount. Without `showModal` support they mount and unmount with `open`.
