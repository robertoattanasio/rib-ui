import { useEffect, useRef, useState } from "react";

import { waitForExit } from "./base.helper.js";
import { isLayerSupported, showLayer } from "./layer.helper.js";

import type { ReactNode } from "react";

export const useLayerPresence = ({ open, children }: { open: boolean; children: ReactNode }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const childrenRef = useRef(children);
  const [isMounted, setIsMounted] = useState(open);
  const [isShown, setIsShown] = useState(false);

  if (open) childrenRef.current = children;
  if (open && !isMounted) setIsMounted(true);
  if (!open && isShown) setIsShown(false);

  useEffect(() => {
    const layer = ref.current;

    if (!layer) return;

    if (!isLayerSupported()) {
      setIsMounted(open);
      setIsShown(open);

      return;
    }

    if (open && !layer.open) layer.showModal();
    if (open) return showLayer({ layer, onShown: () => setIsShown(true) });
    if (!layer.open) return;

    return waitForExit({
      element: layer,
      name: "layer",
      onDone: () => {
        layer.close();
        setIsMounted(false);
      },
    });
  }, [open]);

  return { ref, isShown: open && isShown, content: isMounted ? childrenRef.current : null };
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
