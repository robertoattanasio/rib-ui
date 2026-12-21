import { css } from "@linaria/core";

export const STYLE_MOTION = css`
  :global() {
    html.animated
      :is(
        [data-button],
        [data-disclosure] > summary,
        [data-checkbox-indicator],
        [data-radio-indicator],
        [data-toggle-track],
        [data-input],
        [data-text-area],
        [data-select]
      ) {
      transition-property: background-color, border-color, color, box-shadow, outline-color, translate;
      transition-duration: 150ms;
      transition-timing-function: ease-out;
    }

    html.animated [data-toggle-thumb] {
      transition-duration: 200ms;
      transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
    }

    html.animated [data-disclosure-icon] {
      transition: rotate 200ms cubic-bezier(0.2, 0, 0, 1);
    }

    html.animated [data-disclosure]::details-content {
      transition-duration: 250ms;
      transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
    }

    html.animated [data-progress-indicator] {
      transition: inline-size 250ms cubic-bezier(0.2, 0, 0, 1);
    }

    html.animated [data-popover] {
      transition-duration: 150ms;
      transition-timing-function: ease-out;
    }

    html.animated [data-popover]:not([data-popover-open]) {
      opacity: 0;
      scale: 0.97;
    }

    html.animated [data-layer] {
      transition-duration: 200ms;
      transition-timing-function: ease-out;
    }

    html.animated [data-layer]:not([data-layer-open]) {
      opacity: 0;
    }

    html.animated [data-tooltip-content] {
      transition-property: opacity;
      transition-duration: 150ms;
      transition-timing-function: ease-out;
    }
  }
`;
