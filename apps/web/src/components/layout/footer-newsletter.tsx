"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Loader2, X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { API_ROUTES, APP_ROUTES } from "@/config/routes";

type SubmitStatus = "idle" | "submitting" | "subscribed";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);
  const shouldReduceMotion = useReducedMotion();
  const isEmailValid = EMAIL_REGEX.test(email.trim());
  const isButtonDisabled = !isEmailValid || status === "submitting";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmed = email.trim();
    if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!agreed) {
      setErrorMessage("Please agree to the privacy policy to subscribe.");
      return;
    }

    setErrorMessage(null);
    setStatus("submitting");
    try {
      const res = await fetch(API_ROUTES.NEWSLETTER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "footer" }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        duplicate?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        const msg =
          data.error ??
          (res.status === 409 || data.duplicate
            ? "This email is already subscribed."
            : "Subscription failed. Please try again.");
        if (res.status === 409 || data.duplicate) {
          setEmail("");
        }
        setErrorMessage(msg);
        setStatus("idle");
        return;
      }

      setErrorMessage(null);
      setStatus("subscribed");
      setEmail("");
      toast.success("Subscribed! You are on the Intense UI list.");
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        setStatus("idle");
        resetTimerRef.current = null;
      }, 3000);
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <div className="space-y-4 max-w-[400px]">
      <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold tracking-[-0.04em] leading-[1.12] text-zinc-900 dark:text-white">
        Subscribe to our newsletter.
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div
          className={`flex items-center rounded-full bg-white dark:bg-zinc-900 border p-1 pl-4 shadow-xs transition-colors overflow-hidden ${
            errorMessage
              ? "border-red-500/80 focus-within:border-red-500"
              : "border-zinc-200/90 dark:border-white/10 focus-within:border-[var(--theme-primary)]/60"
          }`}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            onBlur={() => {
              if (email.trim().length > 0 && !EMAIL_REGEX.test(email.trim())) {
                setErrorMessage("Please enter a valid email address.");
              }
            }}
            placeholder="Email"
            aria-label="Email address for newsletter"
            aria-invalid={Boolean(errorMessage)}
            className="flex-1 min-w-0 pr-2.5 bg-transparent text-sm font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />

          <AnimatePresence initial={false} mode="popLayout">
            {email.length > 0 && status !== "submitting" && (
              <motion.button
                key="clear-email"
                type="button"
                onClick={() => {
                  setEmail("");
                  setErrorMessage(null);
                }}
                aria-label="Clear email"
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, x: 18, scale: 0.85 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: 0, x: 18, scale: 0.85 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center gap-2 h-9 sm:h-10 px-4 pr-[25px] -mr-[20px] rounded-s-lg bg-black/50 text-white text-xs sm:text-sm font-semibold tracking-[-0.02em] shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </motion.button>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isButtonDisabled}
            className={`relative z-10 inline-flex items-center justify-center gap-2 h-9 sm:h-10 px-4 rounded-full bg-[var(--theme-primary)] text-white text-xs sm:text-sm font-semibold tracking-[-0.02em] shrink-0 transition-all duration-300 ${
              isButtonDisabled
                ? "opacity-50 cursor-not-allowed"
                : "group/sub cursor-pointer active:scale-95"
            }`}
          >
            {status === "submitting" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : status === "subscribed" ? (
              <>
                <span>Subscribed</span>
                <Check className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span className="relative overflow-hidden leading-tight">
                  <span className="block group-hover/sub:-translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    Subscribe
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full group-hover/sub:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    Subscribe
                  </span>
                </span>
                <span className="h-2 w-2 rounded-full bg-white group-hover/sub:scale-75 transition-transform duration-300" />
              </>
            )}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {errorMessage && (
            <motion.p
              key={errorMessage}
              role="alert"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="text-xs font-medium text-red-600 dark:text-red-400 pl-2"
            >
              {errorMessage}
            </motion.p>
          )}
        </AnimatePresence>

        <label className="flex items-center gap-2.5 text-xs font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (errorMessage) setErrorMessage(null);
            }}
            className="h-3.5 w-3.5 rounded-full accent-[var(--theme-primary)] cursor-pointer"
          />
          <span>
            By subscribing, you agree to our{" "}
            <Link
              href={`${APP_ROUTES.PRIVACY}#information-we-collect`}
              className="text-zinc-900 dark:text-zinc-200 underline decoration-[var(--theme-primary)] decoration-2 underline-offset-2 hover:no-underline"
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
      </form>
    </div>
  );
}
