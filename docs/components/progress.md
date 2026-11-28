# Progress

- A `div` with `role="progressbar"`, `aria-valuemin`, `aria-valuemax` (`max`, `100` by default) and `aria-valuenow` from `value`; give it an `aria-label`. Without `value` it is indeterminate: no `aria-valuenow`, and `data-indeterminate` for the DS to animate.
- Not the native `<progress>`: its parts can only be styled through engine-specific pseudo-elements.
- The second output of the library: `--rib-progress-value`, the value as a percentage of `max`, written on the element at render. `Progress.Indicator` is as wide as that, inside the clipped root; the DS gives both their look.
