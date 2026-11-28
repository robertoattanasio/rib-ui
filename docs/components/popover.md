# Popover

- The model of margo-ui: `open` and `onClose` belong to the consumer, the popover never opens itself. `onClose` is asked on Escape and on a pointer down outside the popover and its anchor, unless `dismissible={false}`.
- `Popover.Anchor` wraps the trigger and the popover and is the positioning box; `Popover.Trigger` is a `Button` with `expanded`, which sets `aria-expanded`; `Popover.Content` holds the content.
- Positioned with CSS only, `position: absolute` inside the anchor, by `placement` (`bottom`) and `align` (`center`), `0.25em` away. It doesn't flip or shift to stay on screen.
- Closed, it is `visibility: hidden` with no pointer events; `data-open` marks it open. The transition of `opacity`, `translate`, `scale` and `visibility` is wired with duration `0s`: the DS sets the duration and the closed look.
- The children are kept mounted while the close animation runs, then unmounted: the content renders only while open.
