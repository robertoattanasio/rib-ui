import { useEffect, useRef, useState } from "react";

import { waitForAnimations } from "../base/base.helper.js";
import { isLayerSupported } from "./layer.helper.js";

import type { ReactNode } from "react";

export const useLayerPresence = ({ open, children }: { open: boolean; children: ReactNode }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const childrenRef = useRef(children);
  const [isMounted, setIsMounted] = useState(open);

  if (open) childrenRef.current = children;
  if (open && !isMounted) setIsMounted(true);

  useEffect(() => {
    const layer = ref.current;

    if (!layer) return;

    if (!isLayerSupported()) {
      setIsMounted(open);

      return;
    }

    if (open && !layer.open) layer.showModal();
    if (open || !layer.open) return;

    return waitForAnimations({
      element: layer,
      onDone: () => {
        layer.close();
        setIsMounted(false);
      },
    });
  }, [open]);

  return { ref, content: isMounted ? childrenRef.current : null };
};

export const useLayerEscapeGuard = ({ open, dismissible }: { open: boolean; dismissible: boolean }) => {
  useEffect(() => {
    if (!open || dismissible) return;

    const controller = new AbortController();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") event.preventDefault();
    };

    document.addEventListener("keydown", handleKeyDown, { capture: true, signal: controller.signal });

    return () => controller.abort();
  }, [dismissible, open]);
};
