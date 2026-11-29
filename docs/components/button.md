# Button

- `Button.Icon` is `aria-hidden`; `Button.Label` never wraps.
- `Button.Label` is trimmed to the cap height and the baseline (`text-box: trim-both cap alphabetic`), so the text sits optically centred in the padding. It has no `overflow`: with the trim, any clipping on the label cuts the descenders at the baseline, so an ellipsis or a text animation that clips must happen on a wrapper around the label, not on it.
- Padding stays the consumer's, and so does the optical balance of an icon: the library sets no margin on it. Icon and label sit in the JSX order, with the button's `gap` between them.
