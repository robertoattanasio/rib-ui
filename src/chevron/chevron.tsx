import type { ChevronProps } from "./chevron.type.js";

export const Chevron = (props: ChevronProps) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    data-chevron=""
    {...props}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);
