# Disclosure

A native `<details>` that opens and closes with an animation you time.

```ts
Disclosure(props: DisclosureProps): ReactElement
Disclosure.Trigger(props: DisclosureTriggerProps): ReactElement
Disclosure.Icon(props: DisclosureIconProps): ReactElement
Disclosure.Label(props: DisclosureLabelProps): ReactElement
Disclosure.Content(props: DisclosureContentProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                       |
| ----------- | -------------- | -------- | ------- | --------------------------------------------------------------------- |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<details>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` blocks clicks and Enter and Space anywhere inside the element |

`open`, `onToggle`, `name` and every other prop of `<details>` are the native ones. Types: `DisclosureProps`, `DisclosureTriggerProps`, `DisclosureIconProps`, `DisclosureLabelProps`, `DisclosureContentProps`.

## Parts

### Disclosure.Trigger

The `<summary>`, with `data-disclosure-trigger`.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<summary>`                  |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Disclosure.Icon

A `<span>` with `aria-hidden` and `data-disclosure-icon`.

| Prop        | Type           | Required | Default       |                                                                    |
| ----------- | -------------- | -------- | ------------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |               | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`        | `false` makes it non-interactive and takes it out of the tab order |
| `children`  | `ReactNode`    |          | `<Chevron />` | the icon                                                           |

### Disclosure.Label

A `<span>` with `data-disclosure-label`, for the text of the trigger.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<span>`                     |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

### Disclosure.Content

A `<div>` with `data-disclosure-content`, for what opens.

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

## Behavior

- The root carries `data-disclosure`. Import `rib-ui/disclosure.css`. The open state is the browser's: style it on `[open]`.
- The root has a `1px` border in `currentColor`.
- The trigger is a flex row with a `0.5em` gap and a `0.5em 1em` padding, as a button, without the native marker and with no text selection, and a `1px` ring on `:focus-visible`. Icon and label sit in the JSX order.
- `Disclosure.Icon` shows the library's [Chevron](./chevron.md) unless given children. It is `1cap` square, its `svg` filling it, and turns by `180deg` while open.
- `Disclosure.Label` is trimmed to the cap height and ends with an ellipsis like `Button.Label`, with the same rules: no `overflow: hidden` on it, and it stays a block, or the trim is dropped. It takes the free space of the trigger (`flex: 1`), so the icon always sits at one side.
- `Disclosure.Content` must be a direct child of the root. It is the item of a grid on `::details-content` that goes from `0fr` to `1fr` rows, and it clips what overflows: give it no padding, put the padding on a child.
- The open and close transition is wired on `::details-content` with `allow-discrete` and a duration of `0s`: set `transition-duration` on `::details-content` to animate it. Where `::details-content` isn't supported, it opens and closes at once.
- `clickable={false}` on the root adds `data-clickable="false"`, turns off the pointer events of the whole element and blocks clicks, pointer down, mouse down, Enter and Space everywhere inside, the content included. The trigger stays in the tab order: to take it out, set `clickable={false}` on `Disclosure.Trigger`.

## Example

```tsx
import { Disclosure } from "rib-ui";
import "rib-ui/disclosure.css";

<Disclosure className="disclosure">
  <Disclosure.Trigger>
    <Disclosure.Label>Shipping</Disclosure.Label>
    <Disclosure.Icon />
  </Disclosure.Trigger>
  <Disclosure.Content>
    <p className="disclosure-body">Free over 50 euros.</p>
  </Disclosure.Content>
</Disclosure>;
```
