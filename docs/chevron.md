# Chevron

The one icon the library ships: a down chevron as an inline SVG.

```ts
Chevron(props: ChevronProps): ReactElement
```

Every prop of `<svg>` is passed on and wins over the defaults below. Type: `ChevronProps`.

## Behavior

- An `<svg>` of `1em` by `1em`, stroked with `currentColor`, with `aria-hidden="true"` and `data-chevron`. It has no `data-rib` and no CSS file.
- It is the default content of `Disclosure.Icon` and `Select.Icon`.
- It points down: turn it with a rotation of your own to point it elsewhere.

## Example

```tsx
import { Chevron } from "rib-ui";

<Chevron style={{ rotate: "-90deg" }} />;
```
