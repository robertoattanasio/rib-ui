# mergeProps

Merges two sets of props the way `render` does: handlers chained, classes joined, styles merged.

```ts
mergeProps(own: RenderProps, element: RenderProps): RenderProps
```

| Option    | Type          | Required | Default |                                                               |
| --------- | ------------- | -------- | ------- | ------------------------------------------------------------- |
| `own`     | `RenderProps` | yes      |         | the props of the component                                    |
| `element` | `RenderProps` | yes      |         | the props that win, such as the props of the rendered element |

## Returns

A new props object, without `ref`.

## Behavior

- A prop set on both sides takes the value of `element`.
- A handler, a prop named `on` and a capital letter, that is a function on both sides becomes one function that calls `own`'s first, then `element`'s.
- `className` is the two joined with a space, or `undefined` when both are empty.
- `style` is the two objects merged, `element`'s keys winning, or `undefined` when both are missing.
- `ref` is dropped from the result: [renderElement](./render-element.md) combines the refs itself.

## Example

```tsx
import { mergeProps } from "rib-ui";

const props = mergeProps(
  { className: "base", onClick: track, style: { color: "red" } },
  { className: "large", onClick: open, style: { margin: 0 } },
);
```

`props` is `{ className: "base large", onClick, style: { color: "red", margin: 0 } }`, where `onClick` calls `track`, then `open`.
