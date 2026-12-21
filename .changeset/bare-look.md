---
"rib-ui": minor
---

Every component now ships a bare look that shows what it is, all in `currentColor` and at specificity zero: a `1px` border, `em` padding, `1cap` icons, a `1px` ring on `:focus-visible` and `opacity: 0.5` when disabled. Labels end with an ellipsis without cutting the descenders, fields take the width of their container, the slider and the progress bar draw their track, the popover and the tooltip use the system colours. Inside a ButtonGroup the button drops its `max-width`, so a design system can join the borders. The layer stays transparent. The docs write down when the `text-box` trim holds: the label stays a block, an ellipsis needs `overflow-x: clip`, a native field is never trimmed.
