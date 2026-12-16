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
- The CSS makes the root an `inline-flex` row, centred, with a `0.5em` gap, `white-space: nowrap`, and no text selection. A disabled or non-clickable button gets `pointer-events: none`.
- Icon and label sit in the JSX order, with the button's `gap` between them. The library sets no margin on the icon: the padding and the optical balance of an icon are yours.
- `Button.Label` is trimmed to the cap height and the baseline (`text-box: trim-both cap alphabetic`), so the text sits centred in the padding. It has no `overflow`: with the trim, a clip on the label cuts the descenders at the baseline. An ellipsis or a text animation that clips goes on a wrapper around the label.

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
