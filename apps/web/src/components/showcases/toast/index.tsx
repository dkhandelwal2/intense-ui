import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import { ToastPreview } from "./toast-preview";
import {
  DEFAULT_TOAST_PROPS,
  ToastPlaygroundStudio,
  generateToastCode,
  type ToastCustomProps,
} from "./toast-playground-studio";

export const toastShowcaseDefinition: ShowcaseDefinition<ToastCustomProps> = {
  slug: "toast",
  defaultProps: DEFAULT_TOAST_PROPS,
  renderPreview: () => <ToastPreview />,
  renderPlayground: ({ customProps, onChange, hidePreview = true, onViewCode }) => (
    <ToastPlaygroundStudio
      customProps={customProps}
      onChange={onChange}
      hidePreview={hidePreview}
      className="w-full h-full flex-1 min-h-0 flex flex-col"
      onViewCode={onViewCode}
    />
  ),
  generateCode: ({ customProps }) => generateToastCode(customProps),
  getMeta: (props) => ({
    activeScale: props.variant.toUpperCase(),
    activeColor: "",
  }),
};

export { ToastPreview, ToastPlaygroundStudio, DEFAULT_TOAST_PROPS };
export type { ToastCustomProps };
