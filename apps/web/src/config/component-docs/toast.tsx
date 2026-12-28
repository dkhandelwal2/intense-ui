import type { ComponentDocData } from "./types";

export const TOAST_USAGE = `import { Toaster, toast } from "@/components/ui/toast";

// 1. Mount <Toaster /> once inside your root layout
// 2. Trigger notifications from anywhere:
export default function ToastDemo() {
  return (
    <button
      onClick={() =>
        toast.success("Copied to clipboard!", {
          description: "Ready to paste in your project.",
        })
      }
    >
      Show Toast
    </button>
  );
}`;

export const toastDoc: ComponentDocData = {
  usageCode: TOAST_USAGE,
  codeContent: TOAST_USAGE,
  codes: {
    default: TOAST_USAGE,
  },
  tocItems: [
    {
      id: "default",
      label: "Interactive Demo",
    },
  ],
  dependencies: [
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Toaster Props",
      props: [
        {
          prop: "position",
          type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"',
          defaultValue: '"bottom-right"',
          description: "Screen corner or edge where notifications stack.",
        },
        {
          prop: "stacked",
          type: "boolean",
          defaultValue: "true",
          description: "Layer multiple toasts as a depth deck that fans out on hover.",
        },
        {
          prop: "showTimer",
          type: "boolean",
          defaultValue: "true",
          description: "Display a live countdown progress bar along the bottom edge.",
        },
        {
          prop: "showIcon",
          type: "boolean",
          defaultValue: "true",
          description: "Show or hide the leading animated variant icon.",
        },
        {
          prop: "showCloseButton",
          type: "boolean",
          defaultValue: "true",
          description: "Show or hide the × dismiss button.",
        },
        {
          prop: "rounded",
          type: "boolean",
          defaultValue: "false",
          description: "Render notifications as fully rounded pills.",
        },
        {
          prop: "colored",
          type: "boolean",
          defaultValue: "false",
          description: "Apply a tinted variant-colored surface background.",
        },
        {
          prop: "maxVisible",
          type: "number",
          defaultValue: "4",
          description: "Maximum number of visible stacked notifications.",
        },
        {
          prop: "icons",
          type: "Partial<Record<ToastVariant, ReactNode>>",
          defaultValue: "-",
          description: "Override default icons globally per variant.",
        },
        {
          prop: "backdropBlurOnHover",
          type: "boolean",
          defaultValue: "true",
          description: "Show a subtle focus blur scrim behind hovered toasts.",
        },
        {
          prop: "className",
          type: "string",
          defaultValue: "-",
          description: "Optional container class overrides.",
        },
      ],
    },
    {
      title: "toast() Options",
      props: [
        {
          prop: "description",
          type: "string",
          defaultValue: "-",
          description: "Optional secondary message below the title.",
        },
        {
          prop: "variant",
          type: '"default" | "success" | "error" | "warning" | "info" | "loading"',
          defaultValue: '"default"',
          description: "Visual accent and icon style for the notification.",
        },
        {
          prop: "duration",
          type: "number",
          defaultValue: "2800",
          description: "Auto-dismiss delay in milliseconds (0 disables auto-dismiss).",
        },
      ],
    },
  ],
};
