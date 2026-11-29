# Input, TextArea, Select

- The same shape: a root box (`Input`, `TextArea`, `Select`), the native control inside it (`.Control`), and for Input and Select an `.Icon`, `aria-hidden`, placed in the JSX order with the box's `gap`. Anything else, such as a clear button, goes in the box as a child.
- Inside the box the control is bare: no border, background, padding or outline, and it inherits the font. The box is the field: give it the border, the padding and the focus ring through `:has([data-control]:focus-visible)`.
- A click on the box focuses its control, the one piece of JavaScript.
- `Select.Icon` shows the library's `Chevron` unless given children, sits over the end of the control, or over the start when it comes first in the JSX, and switches the native arrow off (`appearance: none`): pad that side of the control to make room. Without `Select.Icon` the native arrow stays.
- `TextArea.Control` grows with its content (`field-sizing: content`): set a `min-height` for the starting size, `rows` doesn't apply; `resize` is the DS's.
- Style a disabled field through `:has([data-control]:disabled)`.
