# Checkbox

- `Checkbox` is a `<label>`; `Checkbox.Control` the native `<input type="checkbox">`, with `checked` and `onChange`; `Checkbox.Indicator` the drawn box, whose children show only when checked or indeterminate.
- Inside the label the control is visually hidden but focusable: style the indicator through `:has()` on the root (`:has([data-control]:checked)`, `:has([data-control]:focus-visible)`).
- `Checkbox.Control` alone is a plain visible input, for a DS that draws the mark on the input itself.
- `indeterminate` is the one thing HTML has no attribute for: the control writes the property on the element.
