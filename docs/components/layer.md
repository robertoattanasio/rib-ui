# Layer

- The model of margo-ui: a modal `<dialog>` opened with `showModal()`, so the page behind is inert and focus moves inside. `open` and `onClose` belong to the consumer: Escape and a click on the backdrop ask to close, unless `dismissible={false}`.
- Fixed, full viewport, children centred, no padding, border or background: the DS styles the backdrop and the children. Closed, it is `display: none` as the browser does: never hide it with `visibility`, or `showModal()` cannot move the focus inside.
- The transitions of the dialog (`opacity`, `translate`, `scale`, `overlay`, `display`) and of `::backdrop` are wired with duration `0s`: set the same duration on the Layer and its children, or the children's exit animation gets cut.
- Draw the dim on the Layer itself, not on `::backdrop`: only Chromium transitions `overlay`, so in Firefox and Safari a closing dialog leaves the top layer at once and its `::backdrop` vanishes without fading. The Layer stays displayed through the `display` transition, so a background on it fades out everywhere.
- The children stay mounted while the close animation runs, then unmount. Without `showModal` support they mount and unmount with `open`.
