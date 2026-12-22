import * as React from "react";
import type { BreadcrumbContextValue } from "./types";

export type { BreadcrumbContextValue } from "./types";

export const BreadcrumbContext = React.createContext<BreadcrumbContextValue>({});

export const useBreadcrumbContext = () => React.useContext(BreadcrumbContext);
