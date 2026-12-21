# ButtonGroup

A row of buttons, each of which can be pressed.

```ts
ButtonGroup(props: ButtonGroupProps): ReactElement
ButtonGroup.Item(props: ButtonGroupItemProps): ReactElement
```

| Prop        | Type           | Required | Default |                                                                    |
| ----------- | -------------- | -------- | ------- | ------------------------------------------------------------------ |
| `render`    | `ReactElement` |          |         | the element to render in place of the `<div>`                      |
| `clickable` | `boolean`      |          | `true`  | `false` makes it non-interactive and takes it out of the tab order |

Every other prop of `<div>` is passed on. Types: `ButtonGroupProps`, `ButtonGroupItemProps`.

## Parts

### ButtonGroup.Item

A [Button](./button.md) with `data-button-group-item`, and every prop of a `Button`.

| Prop      | Type      | Required | Default |                     |
| --------- | --------- | -------- | ------- | ------------------- |
| `pressed` | `boolean` |          |         | sets `aria-pressed` |

## Behavior

- The root is a `<div>` with `role="group"` and `data-button-group`: give it an `aria-label`. Import `rib-ui/button-group.css` and `rib-ui/button.css`.
- An item renders `aria-pressed` only when `pressed` is given: style the current one through `[aria-pressed="true"]`.
- An item's content is `Button.Icon` and `Button.Label`.
- Every item is in the tab order, as the browser does with buttons.
- The CSS makes the root an `inline-flex` row no wider than its container, with items stretched to the same height and allowed to shrink. Each item is a [Button](./button.md) with its bare look, but without the button's `max-width`: a negative margin that joins the borders of two items is not undone. Joining, equal widths and radii are yours.

## Example

```tsx
import { Button, ButtonGroup } from "rib-ui";
import "rib-ui/button-group.css";
import "rib-ui/button.css";

<ButtonGroup aria-label="View">
  <ButtonGroup.Item pressed={view === "list"} onClick={() => setView("list")}>
    <Button.Label>List</Button.Label>
  </ButtonGroup.Item>
  <ButtonGroup.Item pressed={view === "grid"} onClick={() => setView("grid")}>
    <Button.Label>Grid</Button.Label>
  </ButtonGroup.Item>
</ButtonGroup>;
```
