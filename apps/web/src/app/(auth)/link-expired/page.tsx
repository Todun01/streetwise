import type { Metadata } from "next";
import { Suspense } from "react";
import { LinkExpiredView } from "@/features/auth/components/link-expired-view";

export const metadata: Metadata = { title: "Link expired" };

export default function LinkExpiredPage() {
  return (
    <Suspense>
      <LinkExpiredView />
    </Suspense>
  );
}