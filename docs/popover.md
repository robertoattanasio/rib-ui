# Popover

A panel shown next to its trigger, opened and closed by you, dismissed on Escape and on a click outside.

```ts
Popover(props: PopoverProps): ReactElement
Popover.Anchor(props: PopoverAnchorProps): ReactElement
Popover.Trigger(props: PopoverTriggerProps): ReactElement
Popover.Content(props: PopoverContentProps): ReactElement
```

| Prop          | Type                                     | Required | Default    |                                                                    |
| ------------- | ---------------------------------------- | -------- | ---------- | ------------------------------------------------------------------ |
| `render`      | `ReactElement`                           |          |            | the element to render in place of the `<div>`                      |
| `clickable`   | `boolean`                                |          | `true`     | `false` makes it non-interactive and takes it out of the tab order |
| `open`        | `boolean`                                |          | `false`    | whether it's open                                                  |
| `onClose`     | `() => void`                             |          |            | asked to close it                                                  |
| `dismissible` | `boolean`                                |          | `true`     | `false` stops Escape and a click outside from asking to close      |
| `placement`   | `"top" \| "right" \| "bottom" \| "left"` |          | `"bottom"` | the side of the anchor it shows on                                 |
| `align`       | `"start" \| "center" \| "end"`           |          | `"center"` | where it sits along that side                                      |

Every other prop of `<div>` is passed on. Types: `PopoverProps`, `PopoverAnchorProps`, `PopoverTriggerProps`, `PopoverContentProps`.

## Parts

### Popover.Anchor

A `<div>` with `data-popover-anchor` that wraps the trigger and the popover: the box the popover is positioned in.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Popover.Trigger

A [Button](./button.md) with `data-popover-trigger` and `aria-haspopup="dialog"`, and every prop of a `Button`.

| Prop       | Type      | Required | Default |                      |
| ---------- | --------- | -------- | ------- | -------------------- |
| `expanded` | `boolean` |          | `false` | sets `aria-expanded` |

### Popover.Content

A `<div>` with `data-popover-content`, for what the popover holds.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The popover carries `data-popover`, `data-popover-exit`, `data-popover-placement` and `data-popover-align`. Import `rib-ui/popover.css`, and `rib-ui/button.css` for the trigger.
- `ref` is yours too: it is merged with the popover's own.
- `open` and `onClose` are yours: the popover never opens or closes itself. While open and `dismissible`, it calls `onClose` on Escape and on a pointer down outside the popover and its anchor. A pointer down on the trigger isn't outside: toggle `open` in the trigger's `onClick`.
- The popover must be a direct child of `Popover.Anchor`, which then becomes an `inline-block`, `position: relative`, as wide as its content.
- It is positioned with CSS only, `position: absolute` in the anchor, `0.25em` away from it, by `placement` and `align`, as wide as its content (`width: max-content`), never wider than the viewport minus `2em`, with `z-index: 20` and no margin. `align="center"` centres it with `translate`. It doesn't flip or move to stay on screen.
- The bare look gives it a `1px` border in `currentColor` and the `Canvas` background, so it covers what is behind it, and `Popover.Content` a `0.5em 1em` padding.
- Open, it carries `data-popover-open`: style the open state on `[data-popover-open]`. Closed, it is `visibility: hidden` with no pointer events.
- The transition of `opacity`, `translate`, `scale` and `visibility` is wired with duration `0s`: set the duration and the closed look yourself.
- Its children render only while it is open. On close they stay mounted until the way out has finished: the animations and transitions of the elements that carry `data-popover-exit`. The popover carries it itself, so its own are always waited for; with none, the children unmount at once. What animates inside is not waited for: to hold the close for an element of yours, write `data-popover-exit` on it. Only the marked element's own animations count, not those of its children, and one that never ends is not waited for. The empty popover element stays on the page.

## Example

```tsx
import { Button, Popover } from "rib-ui";
import "rib-ui/button.css";
import "rib-ui/popover.css";

<Popover.Anchor>
  <Popover.Trigger expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
    <Button.Label>Share</Button.Label>
  </Popover.Trigger>
  <Popover open={isOpen} onClose={() => setIsOpen(false)} placement="bottom" align="start" className="popover">
    <Popover.Content>
      <ShareLinks />
    </Popover.Content>
  </Popover>
</Popover.Anchor>;
```
