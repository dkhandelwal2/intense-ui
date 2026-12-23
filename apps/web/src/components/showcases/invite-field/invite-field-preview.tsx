"use client";

import React from "react";
import { InviteField } from "@/components/ui/invite-field";
import { OVERFLOW_DEMO_MEMBERS } from "./constants";
import type { InviteFieldCustomProps } from "./types";

interface InviteFieldPreviewProps {
  customProps: InviteFieldCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
}

export function InviteFieldPreview({
  customProps,
  activeTocId,
  isCustomizing = false,
}: InviteFieldPreviewProps) {
  if (!isCustomizing && activeTocId) {
    if (activeTocId === "overflow-stack") {
      return (
        <div className="flex w-full items-center justify-center">
          <InviteField members={OVERFLOW_DEMO_MEMBERS} maxVisible={3} />
        </div>
      );
    }
    if (activeTocId === "admin-only") {
      return (
        <div className="flex w-full items-center justify-center">
          <InviteField isAdmin={false} defaultRole="Member" />
        </div>
      );
    }
  }

  return (
    <div className="flex w-full items-center justify-center">
      <InviteField
        maxVisible={customProps.maxVisible}
        maxMembers={customProps.maxMembers}
        defaultRole={customProps.defaultRole}
        isAdmin={customProps.isAdmin}
        allowRemove={customProps.allowRemove}
        accentColor={customProps.accentColor}
        labels={{
          trigger: customProps.triggerLabel,
          send: customProps.sendLabel,
        }}
        disabled={customProps.disabled}
      />
    </div>
  );
}
