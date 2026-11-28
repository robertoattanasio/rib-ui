# Slider

- An `<input type="range">`: `value`, `defaultValue`, `min`, `max`, `step`, `onChange` are the native ones.
- The one output of the library: `--rib-slider-value`, the value as a percentage of the range, written on the element at render and on every input. CSS cannot read `value`, so this is what draws a filled track: `background: linear-gradient(to right, fill var(--rib-slider-value), track 0)`.
