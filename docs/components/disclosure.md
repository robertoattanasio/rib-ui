# Disclosure

- A `<details>`: `open` and `onToggle` are the native ones.
- `Disclosure.Trigger` is the `<summary>`, a flex row: `Disclosure.Icon` is `aria-hidden` and shows the library's `Chevron` unless given children, `Disclosure.Label` is trimmed to the cap height like `Button.Label`.
- `Disclosure.Content` is the animated grid item: no padding on it, the padding goes on a child.
- The open and close transition is wired, with a duration of `0s`: set `transition-duration` on `::details-content` to animate it.
