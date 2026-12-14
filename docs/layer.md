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

- The root carries `data-rib="layer"`. Import `rib-ui/layer.css`.
- `open` opens it with `showModal()`: the page behind is inert and the focus moves inside. `open` and `onClose` are yours: the layer never closes itself.
- While `dismissible`, Escape and a click on the layer outside its children call `onClose`. Not `dismissible`, Escape does nothing.
- Open, it carries `data-open`: style the open state, `::backdrop` included, on `[data-open]`, not on `[open]`.
- Closing removes `data-open` first, waits for every animation inside the layer to finish, then calls `close()` and unmounts the children. The dialog stays modal and in the top layer while it animates out, so nothing jumps and `::backdrop` fades out in every browser.
- The transitions of the dialog (`opacity`, `translate`, `scale`) and of `::backdrop` (`opacity`) are wired with duration `0s`: set the duration, `@starting-style` and the closed look yourself.
- The CSS makes it fixed over the full viewport (`100dvw` by `100dvh`, `z-index: 100`), a grid that centres its children, with no margin, padding, border, background or outline. The look of the backdrop and of the children is yours.
- That `display: grid` replaces the browser's `display: none` on a closed dialog: closed, the element stays on the page, empty and with no pointer events. Give it its closed look on `:not([data-open])`, such as `opacity: 0`. Never hide it with `visibility: hidden`: `showModal()` then can't move the focus inside.
- Where `<dialog>` and `showModal()` aren't supported, the children mount and unmount with `open`, with no modal behaviour.

## Example

```tsx
import { Layer } from "rib-ui";
import "rib-ui/layer.css";

<Layer open={isOpen} onClose={() => setIsOpen(false)} className="layer" aria-label="Settings">
  <SettingsPanel />
</Layer>;
```
