import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Install Intense UI components in your React or Next.js project using the CLI or manual copy-paste setup.",
  alternates: {
    canonical: "/docs/installation",
  },
};

export default function InstallationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
