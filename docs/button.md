# Button

A `<button>` with an icon and a label as parts, or any element made to act as one.

```ts
Button(props: ButtonProps): ReactElement
Button.Icon(props: ButtonIconProps): ReactElement
Button.Label(props: ButtonLabelProps): ReactElement
```

| Prop        | Type                              | Required | Default    |                                                                            |
| ----------- | --------------------------------- | -------- | ---------- | -------------------------------------------------------------------------- |
| `render`    | `ReactElement`                    |          |            | the element to render in place of the `<button>`                           |
| `clickable` | `boolean`                         |          | `true`     | `false` makes it non-interactive and takes it out of the tab order         |
| `disabled`  | `boolean`                         |          | `false`    | native on a `<button>`, emulated on any other element                      |
| `type`      | `"button" \| "submit" \| "reset"` |          | `"button"` | the `type` of a `<button>`; not passed on when `render` is another element |

Every other prop of `<button>` is passed on. Types: `ButtonProps`, `ButtonIconProps`, `ButtonLabelProps`.

## Parts

### Button.Icon

A `<span>` with `aria-hidden` and `data-button-icon`, for an icon.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Button.Label

A `<span>` with `data-button-label`, for the text.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Both take every other prop of `<span>`.

## Behavior

- The root carries `data-button`. Import `rib-ui/button.css`.
- With no `render`, or a `<button>`, it is a native button: `type="button"` unless you set another, and `disabled` is the native attribute.
- `render={<a href="…" />}` keeps the link. `disabled` removes its `href` and adds `aria-disabled="true"` and `tabindex="-1"`, with click, pointer down, mouse down, Enter and Space blocked.
- Any other HTML element, such as a `<div>` or an `<a>` without `href`, gets `role="button"` and `tabindex="0"`. Enter clicks it on key down and Space on key up, as a native button does. `disabled` gives it `aria-disabled="true"`, `tabindex="-1"` and the same blocked events.
- A component passed to `render`, such as a router's `Link`, gets no role and no keyboard handling: it is expected to render a link or a button itself. `disabled` gives it `aria-disabled="true"`, `tabindex="-1"` and the blocked events, and keeps its `href`.
- `clickable={false}` adds `data-clickable="false"` and `tabindex="-1"` and blocks the same events, with no ARIA and no visual change.
- The CSS makes the root an `inline-flex` row, centred, with a `0.5em` gap, `white-space: nowrap` and no text selection, never wider than its container (`max-width: 100%`, `min-width: 0`). A disabled or non-clickable button gets `pointer-events: none`.
- The bare look, all in `currentColor`: a `1px` border, a `0.5em 1em` padding, no background, the inherited colour and font, no underline on a link, a `1px` ring on `:focus-visible` with a `1px` offset, and `opacity: 0.5` when disabled. A class of yours replaces any of it.
- Icon and label sit in the JSX order, with the button's `gap` between them. `Button.Icon` is `1cap` square and its `svg` fills it, so an icon never makes the button taller than its text. The library sets no margin on the icon: its optical balance is yours.
- `Button.Label` is trimmed to the cap height and the baseline (`text-box: trim-both cap alphabetic`), so the text sits centred in the padding. It stays on one line and ends with an ellipsis when there is no room: `overflow-x: clip` clips only its sides, so the descenders stay whole, and a `0.125em` padding on its sides keeps the glyphs that overhang. Don't give it `overflow: hidden`: with the trim, it cuts the ascenders, the capitals and the descenders.
- The trim applies only to a block container or an inline box. The library makes the label a block: keep it so. With `display: flex` or `grid` on the label the trim is dropped, with no warning.

## Example

```tsx
import { Button } from "rib-ui";
import "rib-ui/button.css";

<Button className="btn" onClick={save}>
  <Button.Icon>
    <SaveIcon />
  </Button.Icon>
  <Button.Label>Save</Button.Label>
</Button>;
```
