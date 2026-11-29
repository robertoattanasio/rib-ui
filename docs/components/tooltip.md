# Tooltip

- `Tooltip` wraps the trigger; `Tooltip.Content` is the bubble, `role="tooltip"`, positioned by `placement` (`top` by default) on the four sides of the trigger.
- It shows on hover, where hover exists, after 400ms, and while the trigger has a visible focus (`:focus-visible`, so the keyboard, not a click), at once: CSS only, no state. Hidden with `opacity: 0`, so the DS fades it with a transition on `opacity`; the delay comes from `transition-delay` and goes away on leave.
- The bubble is centred on the trigger with `inset` and `translate`, `0.25em` away: a margin set by the DS would move it off centre, so set the distance by overriding `inset`.
- Give `Tooltip.Content` an `id` and the trigger `aria-describedby` with it: the browser reads the tooltip with the trigger.
