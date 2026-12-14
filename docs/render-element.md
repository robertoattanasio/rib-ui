# renderElement

Renders a default element, or the one passed in `render`, with props merged into it: what every component of the library uses for its `render` prop.

```ts
renderElement(options: { render?: ReactElement; fallback: ReactElement; props: RenderProps }): ReactElement
```

| Option     | Type           | Required | Default |                                                       |
| ---------- | -------------- | -------- | ------- | ----------------------------------------------------- |
| `render`   | `ReactElement` |          |         | the element to render, when given                     |
| `fallback` | `ReactElement` | yes      |         | the element to render otherwise, such as `<button />` |
| `props`    | `RenderProps`  | yes      |         | the props to merge into it, `ref` included            |

## Returns

A clone of `render`, or of `fallback`, with the props merged by [mergeProps](./merge-props.md) and a ref that sets both refs.

## Behavior

- The element's own props win over `props`, except handlers, `className` and `style`, which are merged: see [mergeProps](./merge-props.md).
- The ref in `props` and the ref of the element are both set, as callbacks or as ref objects.
- `RenderProps` is `Record<string, unknown> & { ref?: Ref<HTMLElement> }`. `RibProps`, the `render` and `clickable` props the components take, is exported too.

## Example

```tsx
import { renderElement } from "rib-ui";

import type { ComponentProps, ReactElement } from "react";

export const Badge = ({ render, ...rest }: ComponentProps<"span"> & { render?: ReactElement }) => {
  return renderElement({ render, fallback: <span />, props: { "data-badge": "", ...rest } });
};
```
