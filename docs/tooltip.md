# Tooltip

A bubble shown next to its trigger on hover and on keyboard focus, with CSS only.

```ts
Tooltip(props: TooltipProps): ReactElement
Tooltip.Content(props: TooltipContentProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<span>` is passed on. Types: `TooltipProps`, `TooltipContentProps`.

## Parts

### Tooltip.Content

A `<span>` with `role="tooltip"`, `data-tooltip-content` and `data-tooltip-placement`: the bubble.

| Prop        | Type                                     | Required | Default |                                                                    |
| ----------- | ---------------------------------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement`                           |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`                                |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"top"` | the side of the trigger it shows on                                |

## Behavior

- The root carries `data-tooltip` and wraps the trigger and the content. Import `rib-ui/tooltip.css`.
- `Tooltip.Content` must be a direct child of the root. It is positioned absolutely (`z-index: 1`), as wide as its text, `0.25em` from the trigger, centred on it with `inset` and `translate`, on one line (`white-space: nowrap`), and it lets the pointer through. A margin you set moves it off centre: set the distance by overriding `inset`.
- It shows on hover, where the device has hover, after 400ms, and at once while something inside the root has a visible focus (`:focus-visible`: the keyboard, not a click). There is no state and no JavaScript.
- Hidden, it has `opacity: 0`: fade it with a transition on `opacity`. The 400ms come from `transition-delay` and go away on leave, so it hides without a delay.
- The bare look draws it as the inverse of the page: a `CanvasText` background, `Canvas` text, a `0.25em 0.5em` padding and the text trimmed to the cap height. The trim holds while the content is a block, as its absolute position makes it: `display: flex` or `grid` on it drops the trim.
- It doesn't flip or move to stay on screen.
- Give `Tooltip.Content` an `id` and the trigger `aria-describedby` with it, so a screen reader reads the tooltip with the trigger.

## Example

```tsx
import { Button, Tooltip } from "rib-ui";
import "rib-ui/button.css";
import "rib-ui/tooltip.css";

<Tooltip>
  <Button aria-describedby="save-tip" onClick={save}>
    <Button.Label>Save</Button.Label>
  </Button>
  <Tooltip.Content id="save-tip" placement="bottom" className="tooltip">
    Saves a draft
  </Tooltip.Content>
</Tooltip>;
```
