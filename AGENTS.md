# rib-ui

Unstyled React building blocks on the native elements, for a design system to dress: `render`, compound parts, native state, and a CSS file per component: its behaviour rules and a bare look in `currentColor`. Public package on npm.

## Shared rules

What every package shares is written once, in `node_modules/@robertoattanasio/tools/docs/`: [code.md](./node_modules/@robertoattanasio/tools/docs/code.md), [package.md](./node_modules/@robertoattanasio/tools/docs/package.md), [release.md](./node_modules/@robertoattanasio/tools/docs/release.md). Read them first. Below, only what is true in this package.

## Docs

- [README.md](./README.md): what it is, install, the contract, the list of components, links to the docs.
- [docs/](./docs/): one file per component, flat and in kebab-case (`docs/button-group.md`).

Read the component's doc before changing it. When a prop, a part, an attribute or a CSS rule changes, update its doc in the same change.

## Structure

```
index.ts                    the only barrel
src/
  base.ts                   baseProps: what clickable does
  base.helper.ts            the event guards, disabledProps, waitForExit
  base.constant.ts          the press keys
  base.type.ts              RibProps: render and clickable
  render.helper.ts          renderElement, mergeProps, mergeRef
  render.type.ts            RenderProps
  chevron.tsx               the one icon the library ships
  field.helper.ts           what Input and TextArea share
  <name>.tsx                the component and its parts
  <name>.type.ts            its prop types
  <name>.css                its behaviour rules and bare look, exported as "rib-ui/<name>.css"
  <name>.helper.ts          pure functions, when it has any
  <name>.hook.ts            hooks, when it has any
docs/<name>.md
playground/                 every component bare and in three sample styles, run with npm run playground; never published
```

The playground runs on Vite and Linaria: its packages are the only dev dependencies besides `@robertoattanasio/tools`.

## Naming

| What           | Convention                        | Example                                           |
| -------------- | --------------------------------- | ------------------------------------------------- |
| file           | kebab-case, then the role         | `button-group.type.ts`                            |
| component      | PascalCase                        | `ButtonGroup`                                     |
| part           | `Component.Part`                  | `Button.Label`                                    |
| props type     | `<Component>Props`, in `.type.ts` | `ButtonProps`                                     |
| part props     | `<Component><Part>Props`          | `ButtonLabelProps`                                |
| root attribute | `data-<name>`                     | `data-button-group`                               |
| part attribute | `data-<name>-<part>`              | `data-button-label`                               |
| state, variant | `data-<name>-<thing>`             | `data-layer-open`, `data-popover-placement="top"` |
| exit marker    | `data-<name>-exit`                | `data-layer-exit`                                 |
| output         | `--rib-<component>-<thing>`       | `--rib-slider-value`                              |

## The contract

- `render` replaces the default element. `renderElement` clones it and merges props: handlers are chained, `className` joined, `style` merged, refs combined. The element's own props win.
- `clickable={false}` is `baseProps`: `data-clickable="false"`, `tabindex="-1"`, and click, pointer, mouse down and the press keys stopped in the capture phase. No ARIA, no style: it is "not interactive", not "disabled". It is a foundation of the library: every component and every part takes it and behaves the same, and each CSS file gives `pointer-events: none` to its root and its parts when they carry `data-clickable="false"`, so nothing reaches the element and its look never changes. It acts on the element it is written on, not on a subtree: in a field it goes on the control, and a container that carries it stops only the pointer for what is inside. It is not `inert`, which the consumer writes when it wants it.
- `disabled` is native. The library emulates it only where the element has none: `disabledProps` is `aria-disabled="true"`, `tabindex="-1"` and the same guards. A link rendered as a disabled button also loses its `href`.
- The library never holds state. State is the browser's, through the native element (`<details open>`, `<input checked>`), or the consumer's, through the native prop and event (`open` and `onToggle`, `checked` and `onChange`). Popover and Layer take `open` and `onClose` from the consumer and never open themselves; the only internal state is "keep the children mounted until the close animation ends" and, in Layer, "the dialog is on screen", which adds `data-layer-open` one step after `showModal()` so the way in is a plain transition.
- No attribute carries the name of the library: a design system sits on top, and its users should not read another library in their markup. Every attribute carries the name of its component, `data-<name>` on the root and `data-<name>-<thing>` on everything else, so a part of a component nested in another is never taken for the outer one's. The one exception is `data-clickable`, which every component shares.
- Closing a Layer or a Popover waits only for the elements marked `data-layer-exit` or `data-popover-exit`, and only for their own animations, not their children's. The library writes the marker on the root, so the root's animations are always waited for, and with none it closes at once. A consumer writes the same attribute on an element of its own to hold the close for it. An animation that never ends is not waited for. Whoever wants to hold the close for something else writes it on top.
- JavaScript only where the platform has a gap: a `div` behaving as a button, `indeterminate`, the slider's value as a CSS output, Popover's dismiss, Layer's `showModal()`, focusing a field from its box. Everything else is HTML and CSS.
- Parts are static members, never exported alone. Each part reads nothing: props flow from the consumer.
- No icon library: `Chevron` is the one icon, the default of `Disclosure.Icon` and `Select.Icon`.
- Everything is SSR-safe: no DOM access outside effects and event handlers, and what must be right before hydration (`--rib-slider-value`, `--rib-progress-value`) is written as inline style at render.

## CSS

- One file per component, every rule in `@layer components.rib` and inside `:where()`: specificity zero. The sub-layer lets a design system put its own rules in a later sub-layer (`components.margo`), so the order of the imports never decides between rib-ui and the DS; a consumer's rules in `components` itself still win over both. Pseudo-elements go after the `:where()`.
- Behaviour first: layout that the component needs to work (`inline-flex` on a button, the grid of a disclosure's content, the hidden control inside a checkbox's label), `cursor`, `user-select`, `touch-action`, `pointer-events: none` on the disabled and the non-clickable, and the transitions wired with duration `0s` for the DS to set.
- Then the bare look, the least that shows what a component is, the same in every file: a `1px` border, padding in `em` (`0.5em 1em`, as the button), icons `1cap` square, a `1px` ring with a `1px` offset on `:focus-visible`, `opacity: 0.5` when disabled, all in `currentColor`. The surfaces that must cover the page use the system colours: `Canvas` for the popover, `CanvasText` and `Canvas` for the tooltip. Radii only where the shape is the component (radio, toggle). No colours of its own, no durations, no animations, and nothing on a layer or its `::backdrop`: the dim is the DS's. No optical tuning: an icon gets no margin, the DS balances it where it wants.
- No custom properties as inputs. The two outputs, `--rib-slider-value` and `--rib-progress-value`, are percentages the library writes and the DS reads.
- `Button.Label`, `Disclosure.Label` and `Tooltip.Content` are trimmed with `text-box: trim-both cap alphabetic`. The two labels end with an ellipsis through `overflow-x: clip`, which clips only the sides. Never `overflow: hidden` on a trimmed label: it cuts the ascenders, the capitals and the descenders (GPU raster, every engine). The trim applies only to a block container or an inline box: the labels are `display: block`, the tooltip content is a block through its absolute position, and `display: flex` or `grid` drops the trim with no warning. Never trim a native field (`input`, `select`, `textarea`): it clips the glyphs the trim pushes out.
- A button inside a ButtonGroup drops the button's `max-width: 100%`, so a DS can join the borders with a negative margin. The rule sits in `button.css`, after the root's, so the order of the imports doesn't matter.
- `Disclosure.Content` gets no padding and no border: it is the item that the `::details-content` grid shrinks to zero, and its padding would not shrink. Padding goes on a child.
- Where the platform is uneven, the base takes the Baseline feature and the rest degrades: `::details-content` with `allow-discrete` for the disclosure animation (not `interpolate-size`, Chrome-only), `field-sizing: content` for the text area, `display` and `overlay` transitions for the layer. Draw a layer's dim on the layer itself, not on `::backdrop`: only Chromium transitions `overlay`.

## Decisions taken

- Native `disabled` over "focusable while disabled": a tooltip on a disabled button is not worth losing the browser's handling of forms, radio groups and typing.
- Popover and Layer follow margo-ui's model, not the `popover` attribute and `commandfor`: positioning by `placement` and `align` inside an anchor, dismiss from the library, children unmounted after the close animation. The native popover gives no way to keep the content unmounted while closed.
- Tooltip is CSS only, shown on hover after 400ms and on focus at once, positioned absolutely: it doesn't flip or avoid the viewport edges.
- A closed Layer stays in the DOM but is not drawn: its `display: grid` applies only on `[open]`, so the browser's `display: none` holds while it is closed, and it is out of the accessibility tree.
- Never hide a closed `<dialog>` with `visibility: hidden`: `showModal()` then cannot move the focus inside (Chromium, Firefox).
- Left out on purpose: anything that is only a look (Callout, Card, Chip, Table), and the widgets that would need a state engine (Menu, Listbox, Combobox). Tabs, Field and Label are on hold until a project needs them.

## Conventions

- Every component file starts with `"use client"`: they attach handlers and refs. A server/client split, as margo-ui has, is open.
- React is a peer dependency. No dependencies.
- Props are typed in `<name>.type.ts` and exported from the barrel.

## Adding a component

1. `src/<name>.tsx`, `<name>.type.ts`, `<name>.css`, and the helpers and hooks it needs.
2. Export it, and its types, from `index.ts`; add its CSS to `exports` in `package.json`.
3. `docs/<name>.md`, same layout as the others (see `docs/library-doc.md` in dev.robertoattanasio.com); link it in `README.md`.
4. `npm run ts:check`.
