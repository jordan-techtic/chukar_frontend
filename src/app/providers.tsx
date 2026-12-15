"use client";

import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { restoreAuthFromStorage } from "@/lib/auth";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    restoreAuthFromStorage();
  }, []);

  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
