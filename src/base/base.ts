import { blockProps } from "./base.helper.js";

import type { RibProps } from "./base.type.js";

export const baseProps = ({ clickable = true }: RibProps) => {
  if (clickable) return {};

  return {
    "data-clickable": "false",
    tabIndex: -1,
    ...blockProps(),
  };
};
