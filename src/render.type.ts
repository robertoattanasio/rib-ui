import type { Ref } from "react";

export type RenderProps = Record<string, unknown> & { ref?: Ref<HTMLElement> };
