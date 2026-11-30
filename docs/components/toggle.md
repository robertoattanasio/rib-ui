# Toggle

- `Toggle` is a `<label>`; `Toggle.Control` an `<input type="checkbox" role="switch">`; `Toggle.Track` holds `Toggle.Thumb`, which moves to the end when checked.
- The same rules as Checkbox: hidden control inside the root, visible alone, styles through `:has()`.
- The thumb moves with `translate`, by the inner width of the track minus its own: the track is a size container (`container-type: inline-size`) and the checked thumb is at `calc(100cqi - 100%)`, mirrored in right-to-left. Give the track a width: as a container, it takes none from its content.
- The move is wired as a transition of `translate` with duration `0s`: set `transition-duration` on `Toggle.Thumb` to animate it.
