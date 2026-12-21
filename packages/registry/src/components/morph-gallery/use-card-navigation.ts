"use client";

import { useCallback, useRef } from "react";
import { clampIndex } from "./layouts";

interface UseCardNavigationOptions {
  itemCount: number;
  isOpen: boolean;
  onSelectIndex: (index: number) => void;
  onCloseOpen: () => void;
}

export function useCardNavigation({
  itemCount,
  isOpen,
  onSelectIndex,
  onCloseOpen,
}: UseCardNavigationOptions) {
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const registerCardRef = useCallback(
    (index: number, node: HTMLButtonElement | null) => {
      cardRefs.current[index] = node;
    },
    []
  );

  const handleCardKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (event.key === "Escape") {
        if (isOpen) {
          event.preventDefault();
          onCloseOpen();
        }
        return;
      }

      const lastIndex = Math.max(0, itemCount - 1);
      let nextIndex: number;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = clampIndex(index + 1, itemCount);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = clampIndex(index - 1, itemCount);
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = lastIndex;
      } else {
        return;
      }

      event.preventDefault();
      onSelectIndex(nextIndex);
      cardRefs.current[nextIndex]?.focus();
    },
    [isOpen, itemCount, onCloseOpen, onSelectIndex]
  );

  return { registerCardRef, handleCardKeyDown };
}
