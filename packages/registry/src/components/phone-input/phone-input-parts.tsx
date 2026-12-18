"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHONE_INPUT_SIZE_STYLES } from "./constants";
import type { PhoneInputSize } from "./types";

export function PhoneValueOverlay({
  displayValue,
  dialLength,
  placeholder,
  shouldReduceMotion,
  size = "md",
}: {
  readonly displayValue: string;
  readonly dialLength: number;
  readonly placeholder: string;
  readonly shouldReduceMotion: boolean;
  readonly size?: PhoneInputSize;
}) {
  const sizeStyles = PHONE_INPUT_SIZE_STYLES[size];
  return (
    <>
      <AnimatePresence>
        {!displayValue && (
          <motion.span
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: "blur(4px)" }
            }
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "pointer-events-none absolute inset-y-0 left-0 flex items-center font-normal text-[#B0B0B6] dark:text-zinc-500 select-none",
              sizeStyles.text
            )}
          >
            {placeholder}
          </motion.span>
        )}
      </AnimatePresence>

      {displayValue && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre font-medium tabular-nums tracking-normal select-none",
            sizeStyles.text
          )}
        >
          {displayValue.split("").map((ch, i) => {
            const isDial = dialLength > 0 && i < dialLength;
            const isPlus = i === 0 && ch === "+";
            return (
              <motion.span
                key={`c-${i}-${ch}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : isPlus
                      ? { opacity: 0, scale: 0.65, x: -4, filter: "blur(4px)" }
                      : { opacity: 0, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, scale: 1, x: 0, filter: "blur(0px)" }}
                transition={{
                  duration: isPlus ? 0.22 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "inline-block transition-colors duration-150",
                  isDial
                    ? "text-[#7A7A82] dark:text-zinc-400"
                    : "text-[#111111] dark:text-zinc-100"
                )}
              >
                {ch}
              </motion.span>
            );
          })}
        </div>
      )}
    </>
  );
}

export function PhoneStatusIcon({
  hasInvalidCode,
  showValidation,
  isValid,
  shouldReduceMotion,
  size = "md",
}: {
  readonly hasInvalidCode: boolean;
  readonly showValidation: boolean;
  readonly isValid: boolean;
  readonly shouldReduceMotion: boolean;
  readonly size?: PhoneInputSize;
}) {
  const sizeStyles = PHONE_INPUT_SIZE_STYLES[size];
  return (
    <div
      className={cn(
        "flex items-center justify-center shrink-0",
        sizeStyles.statusBox
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {hasInvalidCode ? (
          <motion.span
            key="invalid-code"
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.6, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.6, filter: "blur(4px)" }
            }
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 24,
              filter: { duration: 0.18, ease: "easeOut" },
            }}
            className="inline-flex items-center justify-center text-rose-500 dark:text-rose-400"
          >
            <AlertCircle className={cn("stroke-[2.2]", sizeStyles.alertIcon)} />
          </motion.span>
        ) : (
          showValidation &&
          isValid && (
            <motion.span
              key="valid-phone"
              aria-label="Valid phone number"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.6, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.6, filter: "blur(4px)" }
              }
              transition={{
              type: "spring",
              stiffness: 420,
              damping: 24,
              filter: { duration: 0.18, ease: "easeOut" },
            }}
              className="inline-flex items-center justify-center text-[#10B981]"
            >
              <Check className={cn("stroke-[2.5]", sizeStyles.checkIcon)} />
            </motion.span>
          )
        )}
      </AnimatePresence>
    </div>
  );
}

export function PhoneFeedbackLine({
  hasInvalidCode,
  invalidCodeMessage,
  helperText,
  errorId,
  helperId,
  shouldReduceMotion,
  size = "md",
}: {
  readonly hasInvalidCode: boolean;
  readonly invalidCodeMessage: string;
  readonly helperText: string | false;
  readonly errorId: string;
  readonly helperId: string;
  readonly shouldReduceMotion: boolean;
  readonly size?: PhoneInputSize;
}) {
  if (!hasInvalidCode && !helperText) return null;
  const sizeStyles = PHONE_INPUT_SIZE_STYLES[size];

  return (
    <div className={cn("relative", sizeStyles.feedbackWrap)}>
      <AnimatePresence initial={false}>
        {hasInvalidCode ? (
          <motion.p
            key="error"
            id={errorId}
            role="alert"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -3, filter: "blur(3px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -3, filter: "blur(3px)" }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-0 inline-flex items-center gap-1.5 leading-relaxed text-rose-500 dark:text-rose-400 whitespace-nowrap overflow-hidden",
              sizeStyles.feedbackText
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 dark:bg-rose-400 animate-pulse shrink-0" />
            <span className="truncate">{invalidCodeMessage}</span>
          </motion.p>
        ) : (
          helperText && (
            <motion.p
              key="helper"
              id={helperId}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 3, filter: "blur(3px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 3, filter: "blur(3px)" }
              }
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "absolute top-0 leading-relaxed text-zinc-500 dark:text-zinc-400",
                sizeStyles.feedbackText
              )}
            >
              {helperText}
            </motion.p>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
