import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Components",
  description:
    "Browse all animated, accessible, copy-and-paste React and Tailwind CSS components in Intense UI.",
  alternates: {
    canonical: "/docs/components",
  },
};

export default function ComponentsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
