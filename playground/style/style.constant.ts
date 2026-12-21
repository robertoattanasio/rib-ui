import { css } from "@linaria/core";

import { TOKEN } from "../config/token.config.js";
import type { StyleClasses } from "./style.type.js";

const STYLE_BASE: StyleClasses = {
  button: "",
  buttonGroup: "",
  checkbox: "",
  checkboxIndicator: "",
  radio: "",
  radioIndicator: "",
  toggleTrack: "",
  toggleThumb: "",
  disclosure: "",
  disclosureTrigger: "",
  disclosureContent: "",
  disclosureBody: "",
  input: "",
  textArea: "",
  select: "",
  slider: "",
  progress: "",
  progressIndicator: "",
  popover: "",
  popoverContent: "",
  layer: "",
  tooltipContent: "",
};

const STYLE_SOFT: StyleClasses = {
  button: css`
    padding: 0.625rem 1rem;
    border: 1px solid ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.md};
    background-color: ${TOKEN.color.surface};
    box-shadow: 0 1px 2px ${TOKEN.color.shadow};
    font-weight: 500;

    &:hover {
      border-color: ${TOKEN.color.muted};
    }

    &:focus-visible {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: 2px;
    }

    &[aria-pressed="true"],
    &[aria-expanded="true"] {
      border-color: ${TOKEN.color.primary};
      background-color: ${TOKEN.color.primary};
      color: ${TOKEN.color.onPrimary};
    }
  `,
  buttonGroup: css`
    gap: 0.25rem;
    padding: 0.25rem;
    border-radius: ${TOKEN.radius.lg};
    background-color: ${TOKEN.color.border};
  `,
  checkbox: css`
    gap: 0.625rem;
  `,
  checkboxIndicator: css`
    width: 1.25rem;
    height: 1.25rem;
    padding: 0.1875rem;
    border-color: ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.sm};
    background-color: ${TOKEN.color.surface};
    color: ${TOKEN.color.onPrimary};

    [data-checkbox]:has([data-checkbox-control]:is(:checked, :indeterminate)) > & {
      border-color: ${TOKEN.color.primary};
      background-color: ${TOKEN.color.primary};
    }

    [data-checkbox]:has([data-checkbox-control]:focus-visible) > & {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  radio: css`
    gap: 0.625rem;
  `,
  radioIndicator: css`
    width: 1.25rem;
    height: 1.25rem;
    padding: 0.3125rem;
    border-color: ${TOKEN.color.border};
    background-color: ${TOKEN.color.surface};
    color: ${TOKEN.color.primary};

    [data-radio]:has([data-radio-control]:checked) > & {
      border-color: ${TOKEN.color.primary};
    }

    [data-radio]:has([data-radio-control]:focus-visible) > & {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  toggleTrack: css`
    width: 2.5rem;
    height: 1.5rem;
    padding: 0.1875rem;
    border: 0;
    background-color: ${TOKEN.color.border};

    [data-toggle]:has([data-toggle-control]:checked) > & {
      background-color: ${TOKEN.color.primary};
    }

    [data-toggle]:has([data-toggle-control]:focus-visible) > & {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  toggleThumb: css`
    background-color: ${TOKEN.color.surface};
    box-shadow: 0 1px 2px ${TOKEN.color.shadow};
  `,
  disclosure: css`
    overflow: clip;
    border-color: ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.md};
    background-color: ${TOKEN.color.surface};
  `,
  disclosureTrigger: css`
    padding: 0.875rem 1rem;
    font-weight: 500;

    &:focus-visible {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: -2px;
    }
  `,
  disclosureContent: css`
    color: ${TOKEN.color.muted};
  `,
  disclosureBody: css`
    padding: 0.875rem 1rem;
    border-color: ${TOKEN.color.border};
  `,
  input: css`
    padding: 0.625rem 1rem;
    border-color: ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.md};
    background-color: ${TOKEN.color.surface};

    &:focus-within {
      border-color: ${TOKEN.color.primary};
      outline: 3px solid color-mix(in srgb, ${TOKEN.color.primary} 25%, transparent);
      outline-offset: 0;
    }
  `,
  textArea: css`
    border-color: ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.md};
    background-color: ${TOKEN.color.surface};

    &:focus-within {
      border-color: ${TOKEN.color.primary};
      outline: 3px solid color-mix(in srgb, ${TOKEN.color.primary} 25%, transparent);
      outline-offset: 0;
    }
  `,
  select: css`
    border-color: ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.md};
    background-color: ${TOKEN.color.surface};

    &:focus-within {
      border-color: ${TOKEN.color.primary};
      outline: 3px solid color-mix(in srgb, ${TOKEN.color.primary} 25%, transparent);
      outline-offset: 0;
    }
  `,
  slider: css`
    color: ${TOKEN.color.primary};
  `,
  progress: css`
    block-size: 0.375rem;
    border-radius: ${TOKEN.radius.full};
    color: ${TOKEN.color.primary};
  `,
  progressIndicator: css`
    border-radius: ${TOKEN.radius.full};
  `,
  popover: css`
    border-color: ${TOKEN.color.border};
    border-radius: ${TOKEN.radius.md};
    background-color: ${TOKEN.color.surface};
    box-shadow: 0 8px 24px ${TOKEN.color.shadow};
  `,
  popoverContent: css`
    padding: 0.75rem 1rem;
    font-size: ${TOKEN.text.sm};
  `,
  layer: css`
    background-color: ${TOKEN.color.backdrop};
    backdrop-filter: blur(4px);
  `,
  tooltipContent: css`
    padding: 0.375rem 0.625rem;
    border-radius: ${TOKEN.radius.sm};
    background-color: ${TOKEN.color.onMain};
    color: ${TOKEN.color.main};
    font-size: ${TOKEN.text.xs};
  `,
};

const STYLE_SHARP: StyleClasses = {
  button: css`
    justify-content: space-between;
    min-block-size: 3rem;
    padding: 0.875rem 4rem 0.875rem 1rem;
    border: 1px solid transparent;
    background-color: ${TOKEN.color.primary};
    color: ${TOKEN.color.onPrimary};
    font-size: ${TOKEN.text.sm};
    letter-spacing: 0.01em;

    &:hover {
      background-color: color-mix(in srgb, ${TOKEN.color.primary} 85%, ${TOKEN.color.onMain});
    }

    &:active,
    &[aria-expanded="true"] {
      background-color: color-mix(in srgb, ${TOKEN.color.primary} 70%, ${TOKEN.color.onMain});
    }

    &:focus-visible {
      border-color: ${TOKEN.color.primary};
      box-shadow:
        inset 0 0 0 1px ${TOKEN.color.primary},
        inset 0 0 0 2px ${TOKEN.color.main};
      outline: none;
    }

    &:is(:disabled, [aria-disabled="true"]) {
      background-color: ${TOKEN.color.border};
      color: ${TOKEN.color.muted};
      opacity: 1;
    }

    [data-button-group] > & {
      justify-content: center;
      min-block-size: 2.5rem;
      padding: 0.6875rem 1rem;
      border-color: ${TOKEN.color.onMain};
      border-inline-start-width: 0;
      background-color: transparent;
      color: ${TOKEN.color.muted};
    }

    [data-button-group] > &:first-child {
      border-inline-start-width: 1px;
    }

    [data-button-group] > &:hover {
      background-color: ${TOKEN.color.border};
      color: ${TOKEN.color.onMain};
    }

    [data-button-group] > &[aria-pressed="true"] {
      background-color: ${TOKEN.color.onMain};
      color: ${TOKEN.color.main};
    }

    [data-button-group] > &:is(:disabled, [aria-disabled="true"]) {
      border-color: ${TOKEN.color.border};
      background-color: transparent;
      color: ${TOKEN.color.muted};
    }
  `,
  buttonGroup: "",
  checkbox: css`
    gap: 0.5rem;
    font-size: ${TOKEN.text.sm};
  `,
  checkboxIndicator: css`
    width: 1rem;
    height: 1rem;
    padding: 0.0625rem;
    border-color: ${TOKEN.color.onMain};
    border-radius: 2px;
    color: ${TOKEN.color.main};

    [data-checkbox]:has([data-checkbox-control]:is(:checked, :indeterminate)) > & {
      background-color: ${TOKEN.color.onMain};
    }

    [data-checkbox]:has([data-checkbox-control]:focus-visible) > & {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: 1px;
    }
  `,
  radio: css`
    gap: 0.5rem;
    font-size: ${TOKEN.text.sm};
  `,
  radioIndicator: css`
    width: 1.125rem;
    height: 1.125rem;
    padding: 0.25rem;
    border-color: ${TOKEN.color.onMain};
    color: ${TOKEN.color.onMain};

    [data-radio]:has([data-radio-control]:focus-visible) > & {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: 1px;
    }
  `,
  toggleTrack: css`
    width: 3rem;
    height: 1.5rem;
    padding: 0.1875rem;
    border: 0;
    background-color: ${TOKEN.color.muted};

    [data-toggle]:has([data-toggle-control]:checked) > & {
      background-color: ${TOKEN.color.primary};
    }

    [data-toggle]:has([data-toggle-control]:focus-visible) > & {
      box-shadow:
        0 0 0 1px ${TOKEN.color.main},
        0 0 0 3px ${TOKEN.color.primary};
      outline: none;
    }
  `,
  toggleThumb: css`
    background-color: ${TOKEN.color.surface};
  `,
  disclosure: css`
    border: 0;
    border-block: 1px solid ${TOKEN.color.border};
    font-size: ${TOKEN.text.sm};

    & + & {
      border-block-start: 0;
    }
  `,
  disclosureTrigger: css`
    min-block-size: 2.5rem;
    padding: 0.625rem 1rem;

    &:hover {
      background-color: ${TOKEN.color.border};
    }

    &:focus-visible {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: -2px;
    }
  `,
  disclosureContent: "",
  disclosureBody: css`
    padding: 0.5rem 25% 1.5rem 1rem;
    border: 0;
  `,
  input: css`
    padding: 0.6875rem 1rem;
    border: 0;
    border-block-end: 1px solid ${TOKEN.color.muted};
    background-color: ${TOKEN.color.surface};
    font-size: ${TOKEN.text.sm};

    &:hover {
      background-color: ${TOKEN.color.border};
    }

    &:focus-within {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: -2px;
    }
  `,
  textArea: css`
    border: 0;
    border-block-end: 1px solid ${TOKEN.color.muted};
    background-color: ${TOKEN.color.surface};
    font-size: ${TOKEN.text.sm};

    &:hover {
      background-color: ${TOKEN.color.border};
    }

    &:focus-within {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: -2px;
    }
  `,
  select: css`
    border: 0;
    border-block-end: 1px solid ${TOKEN.color.muted};
    background-color: ${TOKEN.color.surface};
    font-size: ${TOKEN.text.sm};

    &:hover {
      background-color: ${TOKEN.color.border};
    }

    &:focus-within {
      outline: 2px solid ${TOKEN.color.primary};
      outline-offset: -2px;
    }
  `,
  slider: css`
    height: 1.5rem;
    color: ${TOKEN.color.onMain};

    &::-webkit-slider-runnable-track {
      block-size: 0.125rem;
    }

    &::-moz-range-track {
      block-size: 0.125rem;
    }

    &::-webkit-slider-thumb {
      inline-size: 0.875rem;
      block-size: 0.875rem;
      margin-block-start: -0.375rem;
    }

    &::-moz-range-thumb {
      inline-size: 0.875rem;
      block-size: 0.875rem;
    }
  `,
  progress: css`
    block-size: 0.5rem;
    background-color: ${TOKEN.color.border};
    color: ${TOKEN.color.primary};
  `,
  progressIndicator: "",
  popover: css`
    border: 0;
    border-radius: 2px;
    background-color: ${TOKEN.color.surface};
    box-shadow: 0 2px 6px ${TOKEN.color.shadow};
  `,
  popoverContent: css`
    padding: 1rem;
    font-size: ${TOKEN.text.sm};
  `,
  layer: css`
    background-color: ${TOKEN.color.backdrop};
  `,
  tooltipContent: css`
    padding: 0.125rem 1rem;
    border-radius: 2px;
    background-color: ${TOKEN.color.onMain};
    color: ${TOKEN.color.main};
    font-size: ${TOKEN.text.xs};
    line-height: 1.5;
  `,
};

const STYLE_LINE: StyleClasses = {
  button: css`
    padding: 0.625rem 1rem;
    border-radius: ${TOKEN.radius.full};
    font-size: ${TOKEN.text.xs};
    letter-spacing: 0.04em;
    text-transform: uppercase;

    &:hover {
      background-color: ${TOKEN.color.onMain};
      color: ${TOKEN.color.main};
    }

    &[aria-pressed="true"],
    &[aria-expanded="true"] {
      border-color: ${TOKEN.color.primary};
      background-color: ${TOKEN.color.primary};
      color: ${TOKEN.color.onPrimary};
    }

    &:focus-visible {
      outline-color: ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  buttonGroup: css`
    gap: 0.375rem;
  `,
  checkbox: css`
    gap: 0.625rem;
    font-size: ${TOKEN.text.xs};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  `,
  checkboxIndicator: css`
    width: 1rem;
    height: 1rem;
    border-color: ${TOKEN.color.onMain};
    color: ${TOKEN.color.onPrimary};

    [data-checkbox]:has([data-checkbox-control]:is(:checked, :indeterminate)) > & {
      border-color: ${TOKEN.color.primary};
      background-color: ${TOKEN.color.primary};
    }

    [data-checkbox]:has([data-checkbox-control]:focus-visible) > & {
      outline-color: ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  radio: css`
    gap: 0.625rem;
    font-size: ${TOKEN.text.xs};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  `,
  radioIndicator: css`
    width: 1rem;
    height: 1rem;
    padding: 0.1875rem;
    border-color: ${TOKEN.color.onMain};
    color: ${TOKEN.color.primary};

    [data-radio]:has([data-radio-control]:checked) > & {
      border-color: ${TOKEN.color.primary};
    }

    [data-radio]:has([data-radio-control]:focus-visible) > & {
      outline-color: ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  toggleTrack: css`
    width: 2.5rem;
    height: 1.25rem;
    padding: 0.1875rem;

    [data-toggle]:has([data-toggle-control]:checked) > & {
      border-color: ${TOKEN.color.primary};
      background-color: ${TOKEN.color.primary};
      color: ${TOKEN.color.onPrimary};
    }

    [data-toggle]:has([data-toggle-control]:focus-visible) > & {
      outline-color: ${TOKEN.color.primary};
      outline-offset: 2px;
    }
  `,
  toggleThumb: "",
  disclosure: css`
    border: 0;
    border-block: 1px solid currentColor;

    & + & {
      border-block-start: 0;
    }
  `,
  disclosureTrigger: css`
    padding: 0.875rem 0;
    font-size: ${TOKEN.text.xs};
    letter-spacing: 0.04em;
    text-transform: uppercase;

    &:hover,
    [data-disclosure][open] > & {
      color: ${TOKEN.color.primary};
    }

    &:focus-visible {
      outline-color: ${TOKEN.color.primary};
    }
  `,
  disclosureContent: css`
    font-size: ${TOKEN.text.sm};
  `,
  disclosureBody: css`
    padding: 0 0 1rem;
    border: 0;
  `,
  input: css`
    padding: 0.625rem 0.75rem;
    font-size: ${TOKEN.text.sm};

    &:focus-within {
      border-color: ${TOKEN.color.primary};
      outline: none;
    }
  `,
  textArea: css`
    font-size: ${TOKEN.text.sm};

    &:focus-within {
      border-color: ${TOKEN.color.primary};
      outline: none;
    }
  `,
  select: css`
    font-size: ${TOKEN.text.sm};

    &:focus-within {
      border-color: ${TOKEN.color.primary};
      outline: none;
    }
  `,
  slider: css`
    height: 1.25rem;

    &::-webkit-slider-runnable-track {
      block-size: 1px;
    }

    &::-moz-range-track {
      block-size: 1px;
    }

    &::-webkit-slider-thumb {
      margin-block-start: calc(0.5px - 0.5em);
      background-color: ${TOKEN.color.primary};
    }

    &::-moz-range-thumb {
      background-color: ${TOKEN.color.primary};
    }
  `,
  progress: css`
    block-size: 0.875rem;
    padding: 0.125rem;
    border: 1px solid currentColor;
    background-color: transparent;
  `,
  progressIndicator: css`
    background: repeating-linear-gradient(90deg, ${TOKEN.color.primary} 0 0.25rem, transparent 0.25rem 0.375rem);
  `,
  popover: css`
    background-color: ${TOKEN.color.main};
  `,
  popoverContent: css`
    padding: 0.75rem 1rem;
    font-size: ${TOKEN.text.xs};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  `,
  layer: css`
    background-color: color-mix(in srgb, ${TOKEN.color.main} 85%, transparent);
  `,
  tooltipContent: css`
    padding: 0.375rem 0.5rem;
    background-color: ${TOKEN.color.primary};
    color: ${TOKEN.color.onPrimary};
    font-size: ${TOKEN.text.xs};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  `,
};

export const STYLE: Record<string, StyleClasses> = {
  base: STYLE_BASE,
  soft: STYLE_SOFT,
  sharp: STYLE_SHARP,
  line: STYLE_LINE,
};
