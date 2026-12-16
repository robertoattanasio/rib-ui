# Layer

A modal `<dialog>` over the whole page, opened and closed by you.

```ts
Layer(props: LayerProps): ReactElement
```

| Prop          | Type           | Required | Default |                                                                       |
| ------------- | -------------- | -------- | ------- | --------------------------------------------------------------------- |
| `render`      | `ReactElement` |          |         | the element to render in place of the `<dialog>`                      |
| `open`        | `boolean`      |          | `false` | whether it's open                                                     |
| `onClose`     | `() => void`   |          |         | asked to close it                                                     |
| `dismissible` | `boolean`      |          | `true`  | `false` stops Escape and a click on the backdrop from asking to close |

Every other prop of `<dialog>` is passed on, except the native `open` and `onClose`, which these replace. It takes no `clickable`. Type: `LayerProps`.

## Behavior

- The root carries `data-layer` and `data-layer-exit`. Import `rib-ui/layer.css`.
- `open` opens it with `showModal()`: the page behind is inert and the focus moves inside. `open` and `onClose` are yours: the layer never closes itself.
- While `dismissible`, Escape and a click on the layer outside its children call `onClose`. Not `dismissible`, Escape does nothing.
- Open, it carries `data-layer-open`: style the open state, `::backdrop` included, on `[data-layer-open]`, not on `[open]`. Without it, on the way in and on the way out, the layer takes no pointer events.
- Closing removes `data-layer-open` first, waits for the way out, then calls `close()` and unmounts the children. The dialog stays modal and in the top layer meanwhile.
- The way out is the animations and transitions of the elements that carry `data-layer-exit`. The layer carries it itself, so its own and those of its `::backdrop` are always waited for; with none, it closes at once. What animates inside is not waited for: to hold the close for an element of yours, write `data-layer-exit` on it. Only the marked element's own animations count, not those of its children, and one that never ends is not waited for.
- `ref`, `onClick` and `onCancel` are yours too: they are added to the layer's own, which run first.
- The transitions of the dialog (`opacity`, `translate`, `scale`) and of `::backdrop` (`opacity`) are wired with duration `0s`: set the duration and the closed look yourself.
- The CSS makes it fixed over the full viewport (`100dvw` by `100dvh`, `z-index: 100`), a grid that centres its children and clips what overflows (`overflow: clip`), with no margin, padding, border, background or outline. Its `::backdrop` has no background either: the browser's dim is gone, so nothing is drawn behind the children until you draw it. The look of the backdrop and of the children is yours.
- Closed, the dialog stays in the DOM, empty, and the browser doesn't draw it: `display: none`, out of the accessibility tree. The `display: grid` applies only while it is `[open]`, the way out included. A style you give the layer never shows while it is closed.
- Opening goes in two steps: `showModal()` puts the dialog on screen with its closed look, then the layer adds `data-layer-open`. So the way in is a plain transition from the look on `:not([data-layer-open])` to the look on `[data-layer-open]`, for the dialog, its `::backdrop` and its children: no `@starting-style` is needed. Never hide the layer with `visibility: hidden`: `showModal()` then can't move the focus inside.
- Where `<dialog>` and `showModal()` aren't supported, the children mount and unmount with `open`, with no modal behaviour.

## Example

```tsx
import { Layer } from "rib-ui";
import "rib-ui/layer.css";

<Layer open={isOpen} onClose={() => setIsOpen(false)} className="layer" aria-label="Settings">
  <SettingsPanel />
</Layer>;
```
