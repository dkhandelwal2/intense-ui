"use client";

import React, { useCallback, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Transition } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AccordionChatProps } from "./types";

const ANSWER_ENTER: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 26,
  mass: 0.9,
};
const ANSWER_EXIT: Transition = {
  duration: 0.16,
  ease: [0.4, 0, 1, 1],
};
const SIBLING_SHIFT: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
};
const INSTANT: Transition = { duration: 0 };

const DEFAULT_AVATAR = <Sparkles className="size-4" strokeWidth={2} />;

export function AccordionChat({
  items,
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  accentColor = "var(--theme-primary, #ec4899)",
  answerTextColor,
  avatar = DEFAULT_AVATAR,
  avatarBgColor,
  avatarColor,
  className,
  style,
  onKeyDown,
  ...props
}: AccordionChatProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [uncontrolledValue, setUncontrolledValue] = useState<string | null>(defaultValue);

  const isControlled = controlledValue !== undefined;
  const openId = isControlled ? controlledValue : uncontrolledValue;

  const setOpenId = useCallback(
    (next: string | null) => {
      if (!isControlled) setUncontrolledValue(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );

  const handleToggle = useCallback(
    (id: string) => {
      setOpenId(openId === id ? null : id);
    },
    [openId, setOpenId]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;

      const target = e.target as HTMLElement | null;
      if (!target || target.getAttribute("data-slot") !== "accordion-chat-question") return;

      const buttons = Array.from(
        e.currentTarget.querySelectorAll<HTMLButtonElement>('[data-slot="accordion-chat-question"]')
      );
      const currentIndex = buttons.indexOf(target as HTMLButtonElement);
      if (currentIndex === -1 || buttons.length === 0) return;

      e.preventDefault();
      const nextIndex =
        e.key === "ArrowDown"
          ? (currentIndex + 1) % buttons.length
          : e.key === "ArrowUp"
            ? (currentIndex - 1 + buttons.length) % buttons.length
            : e.key === "Home"
              ? 0
              : buttons.length - 1;

      buttons[nextIndex]?.focus();
    },
    [onKeyDown]
  );

  const shiftTransition = shouldReduceMotion ? INSTANT : SIBLING_SHIFT;
  const enterTransition = shouldReduceMotion ? INSTANT : ANSWER_ENTER;
  const exitTransition = shouldReduceMotion ? INSTANT : ANSWER_EXIT;

  return (
    <div
      data-slot="accordion-chat"
      onKeyDown={handleKeyDown}
      style={{ "--chat-accent": accentColor, ...style } as React.CSSProperties}
      className={cn("relative flex w-full max-w-xl mx-auto flex-col gap-3", className)}
      {...props}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const questionId = `${uid}-q-${item.id}`;
        const answerId = `${uid}-a-${item.id}`;
        const resolvedAccent = item.accentColor ?? accentColor;
        const resolvedTextColor = item.answerTextColor ?? answerTextColor;
        const resolvedAvatar = item.avatar !== undefined ? item.avatar : avatar;

        return (
          <React.Fragment key={item.id}>
            <motion.button
              id={questionId}
              type="button"
              data-slot="accordion-chat-question"
              aria-expanded={isOpen}
              aria-controls={answerId}
              layout="position"
              layoutDependency={openId}
              transition={shiftTransition}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={() => handleToggle(item.id)}
              className={cn(
                "self-start max-w-[85%] text-left cursor-pointer rounded-[18px] rounded-bl-[6px] px-4 py-2.5 text-[15px] leading-[1.4] tracking-[-0.01em] transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/50",
                isOpen
                  ? "bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-[#333333] dark:text-white dark:shadow-none"
                  : "bg-[#F4F4F9] text-zinc-950 hover:bg-[#ECECF4] dark:bg-[#262626] dark:text-white dark:hover:bg-[#2E2E2E]"
              )}
            >
              {item.question}
            </motion.button>

            <AnimatePresence mode="popLayout" initial={false}>
              {isOpen && (
                <motion.div
                  key={`${item.id}-answer`}
                  data-slot="accordion-chat-answer"
                  layout="position"
                  layoutDependency={openId}
                  style={{ originX: 1, originY: 1 }}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, transition: exitTransition }
                  }
                  transition={enterTransition}
                  className="flex items-end justify-end gap-2"
                >
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    style={{
                      backgroundColor: resolvedAccent,
                      color: resolvedTextColor,
                    }}
                    className={cn(
                      "max-w-[85%] rounded-[18px] rounded-br-[6px] px-4 py-2.5 text-[15px] leading-[1.45] tracking-[-0.01em]",
                      !resolvedTextColor && "text-white"
                    )}
                  >
                    {item.answer}
                  </div>
                  {resolvedAvatar !== null && (
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: avatarBgColor,
                        color: avatarColor ?? resolvedAccent,
                      }}
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-[0_12px_32px_-12px_rgba(0,0,0,0.15)] backdrop-blur-2xl backdrop-saturate-150 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] [&>img]:size-full [&>img]:object-cover",
                        !avatarBgColor && "bg-white/70 dark:bg-white/[0.08]"
                      )}
                    >
                      {resolvedAvatar}
                    </span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </React.Fragment>
        );
      })}
    </div>
  );
}
