import { useEffect, useRef, useState } from "react";

import { waitForAnimations } from "../base/base.helper.js";
import { isInsideAnchor } from "./popover.helper.js";

import type { ReactNode } from "react";

export const usePopoverPresence = ({ open, children }: { open: boolean; children: ReactNode }) => {
  const ref = useRef<HTMLElement>(null);
  const childrenRef = useRef(children);
  const [isMounted, setIsMounted] = useState(open);

  if (open) childrenRef.current = children;
  if (open && !isMounted) setIsMounted(true);

  useEffect(() => {
    const element = ref.current;

    if (!element || open || !isMounted) return;

    return waitForAnimations({ element, onDone: () => setIsMounted(false) });
  }, [isMounted, open]);

  return { ref, content: isMounted ? childrenRef.current : null };
};

export const usePopoverDismiss = ({
  ref,
  open,
  dismissible,
  onClose,
}: {
  ref: { current: HTMLElement | null };
  open: boolean;
  dismissible: boolean;
  onClose?: () => void;
}) => {
  useEffect(() => {
    const element = ref.current;

    if (!element || !open || !dismissible) return;

    const controller = new AbortController();

    const handlePointerDown = (event: PointerEvent) => {
      if (!isInsideAnchor({ element, target: event.target })) onClose?.();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
    };

    document.addEventListener("pointerdown", handlePointerDown, { signal: controller.signal });
    document.addEventListener("keydown", handleKeyDown, { signal: controller.signal });

    return () => controller.abort();
  }, [dismissible, onClose, open, ref]);
};
